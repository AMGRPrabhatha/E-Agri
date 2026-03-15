import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Bug, AlertTriangle, ShieldCheck, Activity, Pill, Zap } from 'lucide-react';
import SmartDiseaseChecker from '../components/disease-checker/SmartDiseaseChecker';

const Diseases = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const diseases = [
    {
      name: "Bud Rot",
      severity: "High",
      summary: "Rotting of the terminal bud leading to the death of the palm.",
      symptoms: "Yellowing of the youngest frond, followed by browning and drooping. Foul odor from the center of the crown.",
      causes: "Phytophthora palmivora fungus, often spread during heavy rains.",
      prevention: "Proper spacing and drainage. Avoid waterlogging around the crown.",
      action: "Remove and burn affected palms. Spray copper-based fungicides on neighboring palms."
    },
    {
      name: "Leaf Rot",
      severity: "Medium",
      summary: "Dark brown necrotic lesions on the leaf tips and leaflets.",
      symptoms: "Blackening and shriveling of distal ends of fronds. Flaccidity of leaves.",
      causes: "Fungal pathogens following pest attacks like Rhinoceros Beetle.",
      prevention: "Regular cleaning of the crown. Control of pest populations.",
      action: "Prune affected leaflets and spray with recommended fungicides."
    },
    {
      name: "Stem Bleeding",
      severity: "Medium",
      summary: "Exudation of dark reddish-brown liquid from growth cracks on the stem.",
      symptoms: "Oozing of liquid that turns black on drying. Decay of internal tissues.",
      causes: "Thielaviopsis paradoxa fungus combined with environmental stress.",
      prevention: "Balanced fertilization. Avoid physical injury to the stem.",
      action: "Chiseling out affected tissue and applying coal tar or fungicide paste."
    },
    {
      name: "Root Wilt",
      severity: "High",
      summary: "A slow debilitating disease that reduces productivity significantly.",
      symptoms: "Flaccidity of leaves, yellowing, and necrosis. Reduced nut size.",
      causes: "Phytoplasma spread by lace bugs and plant hoppers.",
      prevention: "Use of disease-resistant varieties. Proper weed control.",
      action: "Improve soil health with organic manure. Eradicate severely infected palms."
    }
  ];

  const filteredDiseases = diseases.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="relative pt-32 pb-20 px-4 overflow-hidden bg-white border-b border-gray-100">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10 opacity-30">
          <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-red-50 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[80px]"></div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center lg:text-left flex-grow"
          >

            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tighter">
              Coconut <span className="text-primary">Diseases</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-2xl font-medium leading-relaxed mb-4">
              Identify, prevent, and treat common threats affecting your coconut plantation with expert-verified guides.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full lg:w-[400px] bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-green-900/5"
          >
            <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary/10 p-2.5 rounded-xl text-primary">
                    <Search size={20} />
                </div>
                <div className="font-black text-gray-900 uppercase tracking-widest text-sm">Quick Search</div>
            </div>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search disease encyclopedia..."
                className="w-full pl-6 pr-4 py-4 rounded-2xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/5 transition-all font-medium text-gray-900"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-gray-400 font-bold uppercase tracking-wider">
                <Bug size={14} className="text-red-400" /> {filteredDiseases.length} Known Diseases listed
            </div>
          </motion.div>
        </div>
      </section>

      <div id="disease-checker" className="max-w-5xl mx-auto px-4 mt-16 mb-20">
        <SmartDiseaseChecker />
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
           <div className="bg-primary/10 p-2 rounded-xl text-primary">
              <Search size={24} />
           </div>
           <div>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">Disease Encyclopedia</h2>
              <p className="text-sm text-gray-500 font-medium">Browse known diseases and their treatments</p>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredDiseases.map((disease, index) => (
            <div key={index} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
              <div className="p-8 pb-4">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{disease.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    disease.severity === 'High' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {disease.severity} Severity
                  </span>
                </div>
                <p className="text-gray-600 mb-6 font-medium italic">"{disease.summary}"</p>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="bg-amber-50 p-2 rounded-lg text-amber-600 h-fit">
                      <AlertTriangle size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm uppercase mb-1">Symptoms</h4>
                      <p className="text-gray-700 text-sm leading-relaxed">{disease.symptoms}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="bg-blue-50 p-2 rounded-lg text-blue-600 h-fit">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm uppercase mb-1">Causes & Prevention</h4>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        <strong>Causes:</strong> {disease.causes}<br/>
                        <strong>Prevention:</strong> {disease.prevention}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="bg-green-50 p-2 rounded-lg text-green-600 h-fit">
                      <Pill size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm uppercase mb-1">Recommended Action</h4>
                      <p className="text-gray-700 text-sm leading-relaxed font-semibold">{disease.action}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-auto bg-gray-50 border-t border-gray-100 p-4 px-8 flex justify-between items-center">
                 <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                    <Activity size={14} /> Disease Profile
                 </div>
                 <button className="text-primary font-bold text-sm hover:underline">Download Guide</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Diseases;
