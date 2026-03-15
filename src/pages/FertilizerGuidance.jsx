import { motion } from 'framer-motion';
import { FlaskConical, Calendar, Info, ShieldAlert, CheckCircle2, Zap } from 'lucide-react';

const FertilizerGuidance = () => {
  const fertilizerTypes = [
    {
      name: "Young Palm Mixture (YPM)",
      use: "For palms from 1 to 5 years old.",
      frequency: "Every 6 months",
      tips: "Apply in a circle 1-2 meters from the base."
    },
    {
      name: "Adult Palm Mixture (APM)",
      use: "For palms older than 5 years.",
      frequency: "Twice a year (Pre-monsoon & Post-monsoon)",
      tips: "Broadcasting within the manure circle is most effective."
    }
  ];

  const schedule = [
    { month: "May / June", action: "First Application", desc: "Apply during the South-West monsoon for optimal absorption." },
    { month: "Oct / Nov", action: "Second Application", desc: "Apply during the North-East monsoon period." }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="relative pt-32 pb-20 px-4 overflow-hidden bg-white border-b border-gray-100">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10 opacity-30">
          <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] bg-blue-50 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[80px]"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tighter flex flex-col md:flex-row items-center gap-4">
              <FlaskConical size={60} className="text-primary hidden md:block" /> 
              <span>Fertilizer <span className="text-primary italic">Guidance</span></span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-3xl font-medium leading-relaxed mb-4">
              Optimize your coconut yield with the right fertilizer types and application schedules tailored for Sri Lankan soil.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Fertilizer Types */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Info className="text-primary" /> Recommended Fertilizer Types
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fertilizerTypes.map((fert, idx) => (
                <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-primary-light text-primary rounded-xl flex items-center justify-center mb-6">
                    <FlaskConical size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{fert.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{fert.use}</p>
                  <div className="space-y-3 pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-3 text-sm font-medium text-gray-700">
                      <Calendar size={16} className="text-primary" /> {fert.frequency}
                    </div>
                    <div className="flex items-start gap-3 text-sm text-gray-500">
                      <CheckCircle2 size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                      {fert.tips}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <ShieldAlert className="text-amber-500" /> Application Safety & Methods
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-3">The Ring Method</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Apply fertilizer in a circular band around the base of the palm. For young palms, the radius should be 1m. For adult palms, 1.5m to 2m.
                </p>
                <div className="bg-gray-50 p-4 rounded-xl text-xs text-gray-500 italic">
                  * Ensure soil is moist before application for better nitrogen uptake.
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  "Wear protective gloves and masks during handling.",
                  "Store bags in a cool, dry place away from direct sunlight.",
                  "Do not apply during heavy rain to avoid runoff.",
                  "Keep out of reach of children and livestock."
                ].map((note, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-700">
                    <span className="text-amber-500 font-bold">!</span> {note}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Schedule Sidebar */}
        <div className="space-y-8">
            <section className="bg-primary text-white p-8 rounded-3xl shadow-xl transform lg:rotate-1">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Calendar size={24} /> Application Schedule
                </h2>
                <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/20">
                    {schedule.map((item, idx) => (
                        <div key={idx} className="relative pl-10">
                            <div className="absolute left-0 top-1 w-8 h-8 bg-white text-primary rounded-full flex items-center justify-center font-bold text-sm shadow-lg">
                                {idx + 1}
                            </div>
                            <h4 className="font-bold text-lg mb-1">{item.month}</h4>
                            <div className="text-green-200 text-sm font-bold mb-1 uppercase tracking-wider">{item.action}</div>
                            <p className="text-white/80 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-10 pt-6 border-t border-white/10 text-center">
                    <p className="text-xs opacity-60">Following this schedule can increase yield by up to 30% per year.</p>
                </div>
            </section>
            
            <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 italic text-sm text-amber-900">
               <strong>Note:</strong> Fertilizer quantities vary based on soil nutrients. Get your soil tested at the Coconut Research Institute (CRI) for precise recommendations.
            </div>
        </div>
      </div>
    </div>
  );
};

export default FertilizerGuidance;
