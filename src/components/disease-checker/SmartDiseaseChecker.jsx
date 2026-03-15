import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  Camera,
  X,
  RefreshCw,
  MessageSquare,
  Loader2,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Bug,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Zap,
  Sparkles,
  Info,
  ImagePlus,
  TreePine,
  Leaf,
  CircleDot,
  ArrowRight,
  Download,
  Share2,
  Stethoscope,
  Microscope,
  Pill,
  ClipboardList,
  AlertTriangle,
  Check,
  CloudSun,
  MapPin,
  Calendar,
  Eye,
} from 'lucide-react';
import { analyzeDiseaseImage } from '../../services/diseaseAnalysis';

const COMMON_SYMPTOMS = [
  { label: 'Yellowing Leaves', icon: Leaf },
  { label: 'Dark Spots on Trunk', icon: TreePine },
  { label: 'Wilting Fronds', icon: Leaf },
  { label: 'Oozing Liquid', icon: CircleDot },
  { label: 'Stunted Growth', icon: TreePine },
  { label: 'Leaf Curling', icon: Leaf },
  { label: 'Root Decay', icon: Bug },
  { label: 'Crown Drooping', icon: TreePine },
  { label: 'Fruit Drop', icon: CircleDot },
  { label: 'Bark Cracking', icon: TreePine },
];

const PLANT_PARTS = [
  { label: 'Leaves', icon: Leaf },
  { label: 'Trunk / Stem', icon: TreePine },
  { label: 'Roots', icon: Bug },
  { label: 'Fruits / Nuts', icon: CircleDot },
  { label: 'Crown / Bud', icon: TreePine },
];

const WEATHER_OPTIONS = [
  'Heavy Rain / Monsoon',
  'Dry & Hot',
  'Humid & Warm',
  'Normal / Moderate',
  'Flooding / Waterlogged',
  'Not sure',
];

const SOIL_OPTIONS = [
  'Sandy',
  'Loamy',
  'Clay',
  'Laterite',
  'Wet / Waterlogged',
  'Not sure',
];

const TREE_AGE_OPTIONS = [
  'Seedling (0-3 yrs)',
  'Young (3-7 yrs)',
  'Mature (7-20 yrs)',
  'Old (20+ yrs)',
  'Not sure',
];

const SmartDiseaseChecker = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [description, setDescription] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [selectedParts, setSelectedParts] = useState([]);
  const [duration, setDuration] = useState('');
  const [recentWeather, setRecentWeather] = useState('');
  const [soilType, setSoilType] = useState('');
  const [treeAge, setTreeAge] = useState('');
  const [nearbyInfected, setNearbyInfected] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleFileUpload = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (JPG, PNG, WEBP).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('Image size must be under 10MB.');
      return;
    }
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    if (file) handleFileUpload(file);
  };

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  }, []);

  const toggleSymptom = (symptom) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const togglePart = (part) => {
    setSelectedParts(prev =>
      prev.includes(part)
        ? prev.filter(p => p !== part)
        : [...prev, part]
    );
  };

  const canProceedStep1 = !!image;

  const goToStep = (step) => {
    if (step > 1 && !image) {
      setError('Please upload an image first.');
      return;
    }
    setError('');
    setCurrentStep(step);
  };

  const buildFullDescription = () => {
    let fullDesc = description || '';
    if (recentWeather) fullDesc += '\nRecent weather: ' + recentWeather;
    if (soilType) fullDesc += '\nSoil type: ' + soilType;
    if (treeAge) fullDesc += '\nTree age: ' + treeAge;
    if (nearbyInfected) fullDesc += '\nNearby infected trees: ' + nearbyInfected;
    return fullDesc.trim();
  };

  const handleAnalyze = async () => {
    if (!image) {
      setError('Please upload an image first.');
      return;
    }

    setIsAnalyzing(true);
    setError('');
    setAnalysisProgress(0);

    const progressInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 85) {
          clearInterval(progressInterval);
          return 85;
        }
        return prev + Math.random() * 12 + 3;
      });
    }, 500);

    try {
      const analysisResult = await analyzeDiseaseImage({
        imageBase64: image,
        description: buildFullDescription(),
        symptoms: selectedSymptoms,
        affectedParts: selectedParts,
        duration,
      });

      clearInterval(progressInterval);
      setAnalysisProgress(100);
      await new Promise(resolve => setTimeout(resolve, 400));

      setResult(analysisResult);
    } catch (err) {
      clearInterval(progressInterval);
      setError(err.message || 'Analysis failed. Please try again.');
      setIsAnalyzing(false);
    }
  };

  const resetChecker = () => {
    setCurrentStep(1);
    setImage(null);
    setImageFile(null);
    setDescription('');
    setSelectedSymptoms([]);
    setSelectedParts([]);
    setDuration('');
    setRecentWeather('');
    setSoilType('');
    setTreeAge('');
    setNearbyInfected('');
    setResult(null);
    setError('');
    setAnalysisProgress(0);
    setIsAnalyzing(false);
  };

  const steps = [
    { num: 1, title: 'Upload Image', subtitle: 'Capture or upload', icon: Camera },
    { num: 2, title: 'Symptoms', subtitle: 'Describe what you see', icon: ClipboardList },
    { num: 3, title: 'Environment', subtitle: 'Context & conditions', icon: CloudSun },
  ];

  const showSteps = !result && !isAnalyzing;
  const step1Complete = !!image;
  const step2Complete = selectedParts.length > 0 || selectedSymptoms.length > 0;

  return (
    <div className="bg-white rounded-[2rem] shadow-2xl shadow-green-900/8 border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 px-6 py-8 sm:px-10 sm:py-10 md:px-12 md:py-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-40 -mt-40" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-emerald-400/10 rounded-full blur-3xl -ml-28 -mb-28" />
        <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-green-400/5 rounded-full blur-2xl" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="bg-white/10 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-white/15 shadow-lg shadow-black/10">
              <Stethoscope size={28} className="text-white" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-emerald-200 uppercase tracking-[0.15em] mb-3 border border-white/10">
                <Sparkles size={10} /> AI-Powered Detection
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Disease Detection<br className="hidden sm:block" /> Assistant
              </h2>
              <p className="text-green-200/60 text-sm mt-2 max-w-md font-medium leading-relaxed">
                Upload a photo, describe symptoms, and get instant AI diagnosis for coconut diseases
              </p>
            </div>
          </div>

          {(result || isAnalyzing) && (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={resetChecker}
              className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/15 rounded-xl text-sm font-semibold text-white transition-all"
            >
              <RotateCcw size={15} /> Start Over
            </motion.button>
          )}
        </div>
      </div>

      {/* Step Progress Bar */}
      {showSteps && (
        <div className="px-4 sm:px-8 md:px-12 pt-8">
          <div className="flex items-center gap-0 max-w-2xl mx-auto">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = currentStep === step.num;
              const isCompleted = (step.num === 1 && step1Complete && currentStep > 1) || (step.num === 2 && step2Complete && currentStep > 2);
              const isClickable = step.num === 1 || canProceedStep1;

              return (
                <div key={step.num} className="flex items-center flex-1">
                  <button
                    onClick={() => isClickable && goToStep(step.num)}
                    disabled={!isClickable}
                    className={[
                      'flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl transition-all w-full group',
                      isActive
                        ? 'bg-green-50 border-2 border-green-300 shadow-sm shadow-green-100'
                        : isCompleted
                        ? 'bg-green-50/50 border-2 border-green-100 hover:bg-green-50'
                        : 'bg-gray-50 border-2 border-transparent hover:border-gray-200',
                      !isClickable ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer',
                    ].join(' ')}
                  >
                    <div
                      className={[
                        'w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all',
                        isActive
                          ? 'bg-green-700 text-white shadow-lg shadow-green-700/30'
                          : isCompleted
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-200 text-gray-400 group-hover:bg-gray-300',
                      ].join(' ')}
                    >
                      {isCompleted && !isActive ? <Check size={16} strokeWidth={3} /> : <Icon size={16} />}
                    </div>
                    <div className="text-left hidden sm:block">
                      <p className={'text-[10px] font-bold uppercase tracking-wider ' + (isActive ? 'text-green-700' : 'text-gray-400')}>
                        Step {step.num}
                      </p>
                      <p className={'text-sm font-semibold leading-tight ' + (isActive ? 'text-gray-900' : 'text-gray-500')}>
                        {step.title}
                      </p>
                    </div>
                  </button>

                  {idx < steps.length - 1 && (
                    <div className="w-4 sm:w-8 flex-shrink-0 flex items-center justify-center mx-0.5 sm:mx-1">
                      <div className={'h-0.5 w-full rounded-full transition-colors ' + (currentStep > step.num ? 'bg-green-400' : 'bg-gray-200')} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Content Area */}
      <div className="p-5 sm:p-8 md:p-12">
        <AnimatePresence mode="wait">
          {/* STEP 1: UPLOAD IMAGE */}
          {showSteps && currentStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Upload Plant Image</h3>
                <p className="text-sm text-gray-500">Take a clear photo of the affected area — leaves, trunk, roots, or fruits</p>
              </div>

              {!image ? (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={[
                    'relative border-2 border-dashed rounded-2xl p-8 sm:p-12 md:p-16 flex flex-col items-center text-center cursor-pointer transition-all duration-300',
                    isDragging
                      ? 'border-green-500 bg-green-50 scale-[1.01]'
                      : 'border-gray-200 bg-gray-50/50 hover:border-green-300 hover:bg-green-50/30',
                  ].join(' ')}
                >
                  <motion.div
                    animate={isDragging ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
                    className={isDragging ? 'p-5 sm:p-6 rounded-2xl mb-5 sm:mb-6 bg-green-100' : 'p-5 sm:p-6 rounded-2xl mb-5 sm:mb-6 bg-white shadow-sm border border-gray-100'}
                  >
                    <ImagePlus size={36} className={isDragging ? 'text-green-600' : 'text-gray-300'} />
                  </motion.div>

                  <h4 className="text-lg font-bold text-gray-800 mb-2">
                    {isDragging ? 'Drop your image here' : 'Drag & drop your image here'}
                  </h4>
                  <p className="text-sm text-gray-400 mb-6 max-w-xs">
                    Supports JPG, PNG, WEBP — Max 10MB
                  </p>

                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="button"
                      className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-lg shadow-green-700/20 transition-all flex items-center gap-2"
                    >
                      <Upload size={16} /> Browse Files
                    </button>
                    <span className="text-xs text-gray-300 font-semibold uppercase">or</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        cameraInputRef.current?.click();
                      }}
                      className="bg-white hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-xl font-semibold text-sm border border-gray-200 transition-all flex items-center gap-2"
                    >
                      <Camera size={16} /> Take Photo
                    </button>
                  </div>

                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={handleInputChange}
                  />
                  <input
                    type="file"
                    ref={cameraInputRef}
                    className="hidden"
                    accept="image/*"
                    capture="environment"
                    onChange={handleInputChange}
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden border border-gray-100 shadow-lg group">
                    <img
                      src={image}
                      alt="Uploaded plant"
                      className="w-full max-h-[400px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="absolute bottom-0 inset-x-0 p-5 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="text-white">
                        <div className="flex items-center gap-2 mb-1">
                          <CheckCircle2 size={14} className="text-green-400" />
                          <span className="text-xs font-semibold text-green-300 uppercase tracking-wider">Image Ready</span>
                        </div>
                        <p className="text-sm font-semibold">
                          {imageFile?.name || 'uploaded_image.jpg'}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-white/15 hover:bg-white/25 backdrop-blur-md p-2.5 rounded-xl text-white transition-all border border-white/20"
                          title="Replace"
                        >
                          <RefreshCw size={16} />
                        </button>
                        <button
                          onClick={() => { setImage(null); setImageFile(null); }}
                          className="bg-red-500/80 hover:bg-red-500 backdrop-blur-md p-2.5 rounded-xl text-white transition-all border border-white/20"
                          title="Remove"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 px-4 py-3 bg-green-50 rounded-xl border border-green-100">
                    <CheckCircle2 size={18} className="text-green-600 flex-shrink-0" />
                    <p className="text-sm text-green-800 font-medium">
                      Image uploaded successfully. Proceed to describe symptoms or skip ahead.
                    </p>
                  </div>

                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleInputChange} />
                  <input type="file" ref={cameraInputRef} className="hidden" accept="image/*" capture="environment" onChange={handleInputChange} />
                </div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 text-red-600 text-sm font-semibold bg-red-50 p-4 rounded-xl border border-red-100"
                >
                  <AlertCircle size={18} className="flex-shrink-0" />
                  {error}
                </motion.div>
              )}

              {/* Step 1 Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => goToStep(2)}
                  disabled={!canProceedStep1}
                  className={[
                    'w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-base transition-all',
                    canProceedStep1
                      ? 'bg-green-700 hover:bg-green-800 text-white shadow-lg shadow-green-700/20'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed',
                  ].join(' ')}
                >
                  Next: Describe Symptoms <ChevronRight size={18} />
                </motion.button>

                <button
                  onClick={handleAnalyze}
                  disabled={!canProceedStep1}
                  className={[
                    'w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-sm transition-all border-2',
                    canProceedStep1
                      ? 'border-green-200 text-green-700 hover:bg-green-50'
                      : 'border-gray-100 text-gray-300 cursor-not-allowed',
                  ].join(' ')}
                >
                  <Zap size={16} /> Skip & Analyze Now
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: DESCRIBE SYMPTOMS */}
          {showSteps && currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-7"
            >
              {image && (
                <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <img src={image} alt="Preview" className="w-14 h-14 rounded-lg object-cover border border-gray-200" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{imageFile?.name || 'uploaded_image.jpg'}</p>
                    <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                      <CheckCircle2 size={12} /> Image uploaded
                    </p>
                  </div>
                  <button
                    onClick={() => goToStep(1)}
                    className="text-xs font-semibold text-gray-500 hover:text-green-700 transition-colors px-3 py-1.5 rounded-lg hover:bg-white"
                  >
                    Change
                  </button>
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Describe the Symptoms</h3>
                <p className="text-sm text-gray-500">Help the AI by providing details about what you have observed</p>
              </div>

              {/* Affected Plant Parts */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <Eye size={13} /> Affected Area
                </label>
                <div className="flex flex-wrap gap-2">
                  {PLANT_PARTS.map(part => {
                    const Icon = part.icon;
                    const isSelected = selectedParts.includes(part.label);
                    return (
                      <button
                        key={part.label}
                        onClick={() => togglePart(part.label)}
                        className={[
                          'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border',
                          isSelected
                            ? 'bg-green-700 text-white border-green-700 shadow-md shadow-green-700/15'
                            : 'bg-white text-gray-600 border-gray-200 hover:border-green-300 hover:text-green-700',
                        ].join(' ')}
                      >
                        <Icon size={14} />
                        {part.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Common Symptoms */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <AlertTriangle size={13} /> Select Observed Symptoms
                </label>
                <div className="flex flex-wrap gap-2">
                  {COMMON_SYMPTOMS.map(symptom => {
                    const isSelected = selectedSymptoms.includes(symptom.label);
                    return (
                      <button
                        key={symptom.label}
                        onClick={() => toggleSymptom(symptom.label)}
                        className={[
                          'flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border',
                          isSelected
                            ? 'bg-amber-50 text-amber-700 border-amber-200 shadow-sm'
                            : 'bg-white text-gray-500 border-gray-200 hover:border-amber-200 hover:text-amber-600',
                        ].join(' ')}
                      >
                        {isSelected && <Check size={12} />}
                        {symptom.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Duration */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <Calendar size={13} /> How long have you noticed this?
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Just today', 'Few days', '1-2 weeks', 'More than a month', 'Not sure'].map(option => (
                    <button
                      key={option}
                      onClick={() => setDuration(option)}
                      className={[
                        'px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border',
                        duration === option
                          ? 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm'
                          : 'bg-white text-gray-500 border-gray-200 hover:border-blue-200 hover:text-blue-600',
                      ].join(' ')}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 text-red-600 text-sm font-semibold bg-red-50 p-4 rounded-xl border border-red-100"
                >
                  <AlertCircle size={18} className="flex-shrink-0" />
                  {error}
                </motion.div>
              )}

              {/* Step 2 Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  onClick={() => goToStep(1)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-sm text-gray-600 hover:bg-gray-50 border border-gray-200 transition-all"
                >
                  <ChevronLeft size={16} /> Back
                </button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => goToStep(3)}
                  className="w-full sm:flex-1 flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-base bg-green-700 hover:bg-green-800 text-white shadow-lg shadow-green-700/20 transition-all"
                >
                  Next: Environment Details <ChevronRight size={18} />
                </motion.button>

                <button
                  onClick={handleAnalyze}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-sm border-2 border-green-200 text-green-700 hover:bg-green-50 transition-all"
                >
                  <Zap size={16} /> Analyze Now
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: ENVIRONMENT & CONTEXT */}
          {showSteps && currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-7"
            >
              {/* Summary bar */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                {image && (
                  <img src={image} alt="Preview" className="w-14 h-14 rounded-lg object-cover border border-gray-200 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800">Ready for analysis</p>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {selectedParts.length > 0 && (
                      <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
                        {selectedParts.length} area{selectedParts.length > 1 ? 's' : ''}
                      </span>
                    )}
                    {selectedSymptoms.length > 0 && (
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">
                        {selectedSymptoms.length} symptom{selectedSymptoms.length > 1 ? 's' : ''}
                      </span>
                    )}
                    {duration && (
                      <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                        {duration}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => goToStep(2)}
                  className="text-xs font-semibold text-gray-500 hover:text-green-700 transition-colors px-3 py-1.5 rounded-lg hover:bg-white flex-shrink-0"
                >
                  Edit
                </button>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Environment & Context</h3>
                <p className="text-sm text-gray-500">Optional details that improve diagnosis accuracy</p>
              </div>

              {/* Environment grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                    <CloudSun size={13} /> Recent Weather
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {WEATHER_OPTIONS.map(option => (
                      <button
                        key={option}
                        onClick={() => setRecentWeather(recentWeather === option ? '' : option)}
                        className={[
                          'px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border',
                          recentWeather === option
                            ? 'bg-sky-50 text-sky-700 border-sky-200 shadow-sm'
                            : 'bg-white text-gray-500 border-gray-200 hover:border-sky-200 hover:text-sky-600',
                        ].join(' ')}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                    <MapPin size={13} /> Soil Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SOIL_OPTIONS.map(option => (
                      <button
                        key={option}
                        onClick={() => setSoilType(soilType === option ? '' : option)}
                        className={[
                          'px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border',
                          soilType === option
                            ? 'bg-orange-50 text-orange-700 border-orange-200 shadow-sm'
                            : 'bg-white text-gray-500 border-gray-200 hover:border-orange-200 hover:text-orange-600',
                        ].join(' ')}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                    <TreePine size={13} /> Tree Age
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TREE_AGE_OPTIONS.map(option => (
                      <button
                        key={option}
                        onClick={() => setTreeAge(treeAge === option ? '' : option)}
                        className={[
                          'px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border',
                          treeAge === option
                            ? 'bg-green-50 text-green-700 border-green-200 shadow-sm'
                            : 'bg-white text-gray-500 border-gray-200 hover:border-green-200 hover:text-green-600',
                        ].join(' ')}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                    <AlertTriangle size={13} /> Nearby Trees Affected?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Yes, multiple', 'Yes, a few', 'Only this tree', 'Not sure'].map(option => (
                      <button
                        key={option}
                        onClick={() => setNearbyInfected(nearbyInfected === option ? '' : option)}
                        className={[
                          'px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border',
                          nearbyInfected === option
                            ? 'bg-red-50 text-red-700 border-red-200 shadow-sm'
                            : 'bg-white text-gray-500 border-gray-200 hover:border-red-200 hover:text-red-600',
                        ].join(' ')}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Additional Description */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <MessageSquare size={13} /> Additional Notes (Optional)
                </label>
                <div className="relative">
                  <textarea
                    placeholder="Any other observations — recent fertilizer use, irrigation changes, pest sightings, nearby land use changes..."
                    className="w-full border border-gray-200 rounded-2xl p-5 pr-12 text-sm text-gray-900 focus:outline-none focus:ring-4 focus:ring-green-100 focus:border-green-300 transition-all resize-none min-h-[120px] bg-gray-50/30 placeholder:text-gray-400 font-medium leading-relaxed"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                  <MessageSquare size={20} className="absolute top-5 right-5 text-gray-200" />
                </div>
              </div>

              <div className="flex gap-3 p-4 bg-blue-50/50 rounded-xl border border-blue-100">
                <Info size={16} className="text-blue-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-blue-700 font-medium leading-relaxed">
                  Environmental context improves accuracy significantly. Weather, soil, and tree age help the AI distinguish between diseases with similar visual symptoms.
                </p>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 text-red-600 text-sm font-semibold bg-red-50 p-4 rounded-xl border border-red-100"
                >
                  <AlertCircle size={18} className="flex-shrink-0" />
                  {error}
                </motion.div>
              )}

              {/* Step 3 Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  onClick={() => goToStep(2)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-sm text-gray-600 hover:bg-gray-50 border border-gray-200 transition-all"
                >
                  <ChevronLeft size={16} /> Back
                </button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleAnalyze}
                  className="w-full sm:flex-1 flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-base bg-green-700 hover:bg-green-800 text-white shadow-lg shadow-green-700/20 transition-all"
                >
                  <Microscope size={18} /> Run Disease Analysis
                  <ArrowRight size={16} />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* ANALYZING */}
          {isAnalyzing && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="py-12 md:py-20 flex flex-col items-center text-center"
            >
              <div className="relative mb-10">
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -inset-6 bg-green-200 rounded-full blur-2xl"
                />
                <div className="bg-white p-7 sm:p-8 rounded-3xl shadow-xl relative z-10 border border-green-100">
                  <Loader2 size={44} className="text-green-700 animate-spin" strokeWidth={2.5} />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-2">Analyzing Your Image</h3>
              <p className="text-gray-500 text-sm max-w-sm mx-auto mb-8">
                Our AI is scanning the image and comparing patterns against our coconut disease database
              </p>

              <div className="w-full max-w-xs space-y-3">
                <div className="bg-gray-100 h-2 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-green-600 to-emerald-500 rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: analysisProgress + '%' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className="text-xs text-gray-400 font-semibold">{Math.round(analysisProgress)}% complete</p>
              </div>

              <div className="mt-10 space-y-2.5">
                {[
                  { text: 'Uploading image', done: analysisProgress > 15 },
                  { text: 'Pre-processing', done: analysisProgress > 35 },
                  { text: 'Running AI model', done: analysisProgress > 55 },
                  { text: 'Matching disease patterns', done: analysisProgress > 75 },
                  { text: 'Generating report', done: analysisProgress > 90 },
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    {step.done ? (
                      <CheckCircle2 size={16} className="text-green-600" />
                    ) : analysisProgress > (i * 18) ? (
                      <Loader2 size={16} className="text-green-600 animate-spin" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-gray-200" />
                    )}
                    <span className={step.done ? 'text-green-700 font-medium' : 'text-gray-400'}>
                      {step.text}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* RESULTS */}
          {result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2.5 rounded-xl">
                    <CheckCircle2 size={24} className="text-green-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Analysis Complete</h3>
                    <p className="text-xs text-gray-400 font-semibold">
                      Report generated &bull; {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="p-5 sm:p-8 md:p-10">
                  <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
                    {/* Left column */}
                    <div className="w-full lg:w-60 flex-shrink-0 space-y-5">
                      <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md">
                        <img src={image} alt="Analyzed" className="w-full aspect-square object-cover" />
                      </div>

                      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Confidence</span>
                        <div className="relative w-24 h-24 flex items-center justify-center mb-3">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 96 96">
                            <circle cx="48" cy="48" r="40" fill="none" stroke="#F3F4F6" strokeWidth="7" />
                            <circle
                              cx="48" cy="48" r="40" fill="none"
                              stroke={result.confidence > 80 ? '#15803D' : result.confidence > 50 ? '#F59E0B' : '#EF4444'}
                              strokeWidth="7"
                              strokeDasharray={2 * Math.PI * 40}
                              strokeDashoffset={2 * Math.PI * 40 - (2 * Math.PI * 40 * result.confidence) / 100}
                              strokeLinecap="round"
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-extrabold text-gray-900">{result.confidence}%</span>
                          </div>
                        </div>
                        <div className={[
                          'flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full',
                          result.confidence > 80 ? 'text-green-700 bg-green-50' : result.confidence > 50 ? 'text-amber-700 bg-amber-50' : 'text-red-700 bg-red-50',
                        ].join(' ')}>
                          <ShieldCheck size={10} />
                          {result.confidence > 80 ? 'High' : result.confidence > 50 ? 'Medium' : 'Low'} Confidence
                        </div>
                      </div>

                      {(selectedParts.length > 0 || recentWeather || soilType || treeAge) && (
                        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2.5">
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Context Used</span>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedParts.map(p => (
                              <span key={p} className="text-[10px] font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">{p}</span>
                            ))}
                            {recentWeather && (
                              <span className="text-[10px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full">{recentWeather}</span>
                            )}
                            {soilType && (
                              <span className="text-[10px] font-semibold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-full">{soilType}</span>
                            )}
                            {treeAge && (
                              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">{treeAge}</span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right column */}
                    <div className="flex-1 space-y-7">
                      <div>
                        <div className="flex items-center gap-3 flex-wrap mb-3">
                          <span className="px-3 py-1 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg">
                            Detected Disease
                          </span>
                          <span className={[
                            'px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider',
                            result.severity === 'High' ? 'bg-red-100 text-red-700' : result.severity === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700',
                          ].join(' ')}>
                            {result.severity} Severity
                          </span>
                        </div>
                        <h4 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                          {result.disease}
                        </h4>
                      </div>

                      {result.symptoms && result.symptoms.length > 0 && (
                        <div className="space-y-3">
                          <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                            <AlertTriangle size={14} className="text-amber-500" /> Key Indicators
                          </h5>
                          <div className="flex flex-wrap gap-2">
                            {result.symptoms.map(s => (
                              <span key={s} className="bg-white px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-700 border border-gray-100 shadow-sm">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {result.cause && (
                        <div className="space-y-3">
                          <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                            <Bug size={14} className="text-red-500" /> Root Cause
                          </h5>
                          <div className="p-5 bg-red-50/40 rounded-xl border border-red-100/50">
                            <p className="text-sm text-gray-700 font-medium leading-relaxed">{result.cause}</p>
                          </div>
                        </div>
                      )}

                      {result.action && (
                        <div className="bg-green-50/50 rounded-2xl p-5 sm:p-6 border border-green-100/50 space-y-4">
                          <h5 className="text-xs font-bold text-green-800 uppercase tracking-wider flex items-center gap-2">
                            <Pill size={14} /> Recommended Treatment
                          </h5>
                          <p className="text-sm text-gray-800 font-semibold leading-relaxed bg-white p-5 rounded-xl border border-green-100 shadow-sm">
                            {result.action}
                          </p>
                        </div>
                      )}

                      {result.prevention && result.prevention.length > 0 && (
                        <div className="space-y-3">
                          <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                            <ShieldCheck size={14} className="text-blue-500" /> Prevention Steps
                          </h5>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {result.prevention.map((p, i) => (
                              <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start gap-3">
                                <div className="w-7 h-7 bg-green-700 text-white rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-sm">
                                  {i + 1}
                                </div>
                                <p className="text-xs text-gray-600 font-medium leading-relaxed">{p}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {result.additionalInfo && (
                        <div className="flex gap-3 p-4 bg-blue-50/50 rounded-xl border border-blue-100/50">
                          <Info size={16} className="text-blue-500 flex-shrink-0 mt-0.5" />
                          <p className="text-xs text-blue-700 font-medium leading-relaxed">{result.additionalInfo}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <motion.button
                  whileHover={{ y: -2 }}
                  onClick={resetChecker}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-green-700 hover:bg-green-800 text-white rounded-xl font-bold shadow-lg shadow-green-700/20 transition-all"
                >
                  <RotateCcw size={16} /> New Analysis
                </motion.button>
                <motion.button
                  whileHover={{ y: -2 }}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-green-300 hover:text-green-700 transition-all"
                >
                  <Download size={16} /> Download Report
                </motion.button>
                <motion.button
                  whileHover={{ y: -2 }}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-green-300 hover:text-green-700 transition-all"
                >
                  <Share2 size={16} /> Share
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SmartDiseaseChecker;
