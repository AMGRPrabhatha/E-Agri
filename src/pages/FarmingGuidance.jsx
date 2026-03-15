import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, BookOpen, Clock, Droplets, Scissors, Hammer, Calendar, Zap } from 'lucide-react';

const FarmingGuidance = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const guidanceItems = [
    {
      icon: Hammer,
      title: "Land Preparation",
      summary: "Proper land preparation is the first step towards a healthy plantation.",
      details: [
        "Select well-drained soil, preferably sandy loam or alluvial.",
        "Clear the land of weeds and previous stumps.",
        "Dig pits of 3ft x 3ft x 3ft size for planting.",
        "Fill pits with a mixture of topsoil and organic manure (compost)."
      ]
    },
    {
      icon: Clock,
      title: "Planting Guidance",
      summary: "Timing and technique are crucial for seedling survival.",
      details: [
        "Best time for planting is the beginning of the rainy season.",
        "Maintain a spacing of 26ft x 26ft for tall varieties.",
        "Place the seed nut in the center of the pit and cover with soil until the husk is just buried.",
        "Firm the soil around the seedling to avoid air pockets."
      ]
    },
    {
      icon: Droplets,
      title: "Watering Practices",
      summary: "Young plants require consistent moisture, especially in dry zones.",
      details: [
        "Water young plants at least twice a week during dry spells.",
        "Drip irrigation is highly recommended for efficient water use.",
        "Mulching around the base with coconut husks helps retain moisture.",
        "Ensure proper drainage to prevent waterlogging, which causes root rot."
      ]
    },
    {
      icon: Scissors,
      title: "Plantation Maintenance",
      summary: "Regular care ensures long-term productivity.",
      details: [
        "Remove weeds within a 2-meter radius of the palm base.",
        "Conduct regular inspections for early signs of pests or disease.",
        "Remove dried fronds and keep the crown clean.",
        "Apply recommended fertilizer dosages twice a year."
      ]
    },
    {
      icon: Calendar,
      title: "Harvesting Tips",
      summary: "Knowing when to harvest maximizes oil and water content.",
      details: [
        "Coconuts mature in about 12 months after flowering.",
        "Harvest only fully brown/mature nuts for copra production.",
        "Avoid dropping nuts from great heights to prevent internal damage.",
        "Maintain a harvesting cycle of 45-60 days."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="relative pt-32 pb-20 px-4 overflow-hidden bg-white border-b border-gray-100">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10 opacity-30">
          <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-100/30 rounded-full blur-[80px]"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tighter flex flex-col md:flex-row items-center gap-4">
              <BookOpen size={60} className="text-primary hidden md:block" /> 
              <span>Farming <span className="text-primary italic">Guidance</span></span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-3xl font-medium leading-relaxed mb-4">
              Step-by-step expert advice on managing your coconut plantation from seedling to harvest.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 mt-12">
        <div className="space-y-4">
          {guidanceItems.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full text-left p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary-light text-primary rounded-xl">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                    <p className="text-gray-500 text-sm">{item.summary}</p>
                  </div>
                </div>
                {openIndex === index ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6 pt-2 ml-14">
                  <div className="border-t border-gray-100 pt-4">
                    <ul className="space-y-3">
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex gap-3 text-gray-700 leading-relaxed">
                          <span className="text-primary font-bold">•</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 p-4 bg-amber-50 rounded-xl border border-amber-100 text-amber-800 text-sm italic">
                      <strong>Expert Tip:</strong> Always consult your local agricultural officer for specific advice tailored to your soil type and climate zone.
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FarmingGuidance;
