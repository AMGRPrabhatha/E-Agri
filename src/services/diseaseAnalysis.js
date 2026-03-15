const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || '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';
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

const SYSTEM_PROMPT = `You are an expert agricultural pathologist specializing in coconut palm diseases common in Sri Lanka and tropical regions.

When given an image of a coconut palm (leaves, trunk, roots, fruits, or crown) along with symptom descriptions, analyze it and provide a diagnosis.

You MUST respond ONLY with a valid JSON object in this exact format — no markdown, no code fences, no explanation outside the JSON:

{
  "disease": "Name of the detected disease",
  "confidence": 85.5,
  "severity": "High" or "Medium" or "Low",
  "symptoms": ["symptom 1", "symptom 2", "symptom 3"],
  "cause": "Detailed explanation of the pathogen or cause",
  "prevention": ["prevention step 1", "prevention step 2", "prevention step 3"],
  "action": "Detailed recommended treatment action",
  "additionalInfo": "Any additional relevant information about the disease"
}

If the image does not appear to show a coconut palm disease or is unrelated to agriculture, respond with:

{
  "disease": "No Disease Detected",
  "confidence": 0,
  "severity": "Low",
  "symptoms": [],
  "cause": "The image does not appear to show a coconut palm disease.",
  "prevention": [],
  "action": "Please upload a clear image of the affected coconut palm part (leaves, trunk, roots, or fruits).",
  "additionalInfo": "Ensure the image clearly shows the affected area for accurate diagnosis."
}

Known coconut diseases to consider:
- Bud Rot (Phytophthora palmivora)
- Leaf Rot (fungal pathogens)
- Stem Bleeding (Thielaviopsis paradoxa)
- Root Wilt (Phytoplasma)
- Grey Leaf Spot (Pestalotiopsis palmarum)
- Leaf Blight (Lasiodiplodia theobromae)
- Ganoderma disease (Ganoderma lucidum)
- Red Palm Weevil damage
- Rhinoceros Beetle damage
- Nutrient deficiency symptoms`;

export async function analyzeDiseaseImage({ imageBase64, description, symptoms, affectedParts, duration }) {
  if (!OPENROUTER_API_KEY) {
    throw new Error('OpenRouter API key is not configured. Please set VITE_OPENROUTER_API_KEY in your .env file.');
  }

  // Build the user message with context
  let userMessage = 'Analyze this coconut palm image for diseases.';

  if (affectedParts && affectedParts.length > 0) {
    userMessage += `\n\nAffected plant parts: ${affectedParts.join(', ')}`;
  }

  if (symptoms && symptoms.length > 0) {
    userMessage += `\n\nObserved symptoms: ${symptoms.join(', ')}`;
  }

  if (duration) {
    userMessage += `\n\nDuration of symptoms: ${duration}`;
  }

  if (description) {
    userMessage += `\n\nAdditional details from farmer: ${description}`;
  }

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    {
      role: 'user',
      content: [
        {
          type: 'image_url',
          image_url: {
            url: imageBase64,
          },
        },
        {
          type: 'text',
          text: userMessage,
        },
      ],
    },
  ];

  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': window.location.origin,
      'X-Title': 'CocoAgri Disease Detection',
    },
    body: JSON.stringify({
      model: 'google/gemini-2.0-flash-001',
      messages,
      max_tokens: 1024,
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || `API request failed with status ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('No response received from the analysis engine.');
  }

  // Parse the JSON response - handle potential markdown code fences
  let jsonStr = content.trim();
  if (jsonStr.startsWith('```')) {
    jsonStr = jsonStr.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
  }

  try {
    const result = JSON.parse(jsonStr);
    // Validate required fields
    if (!result.disease || result.confidence === undefined) {
      throw new Error('Invalid response structure');
    }
    return result;
  } catch (parseError) {
    console.error('Failed to parse analysis response:', content);
    throw new Error('Failed to parse the analysis result. Please try again.');
  }
}
