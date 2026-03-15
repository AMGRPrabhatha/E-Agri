import { motion, useScroll, useTransform } from 'framer-motion';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import { 
  TrendingUp, 
  BookOpen, 
  Bug, 
  FlaskConical, 
  CheckCircle, 
  Smartphone, 
  Users, 
  MapPin, 
  ArrowUpRight,
  Droplets,
  Sun,
  Wind
} from 'lucide-react';

const Home = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const features = [
    {
      icon: TrendingUp,
      title: "Market Prices",
      description: "Stay updated with the latest coconut market prices across different districts in Sri Lanka.",
      to: "/market-prices"
    },
    {
      icon: BookOpen,
      title: "Farming Guidance",
      description: "Learn best practices for coconut cultivation, from land preparation to harvesting.",
      to: "/guidance"
    },
    {
      icon: Bug,
      title: "Coconut Diseases",
      description: "Identify common coconut diseases and find effective prevention and treatment methods.",
      to: "/diseases"
    },
    {
      icon: FlaskConical,
      title: "Fertilizer Guidance",
      description: "Get recommendations on fertilizer types and application schedules for healthy growth.",
      to: "/fertilizer"
    }
  ];

  const stats = [
    { label: "Market Price", val: "Rs. 85.00", sub: "Gampaha Avg", icon: TrendingUp, color: "text-green-400" },
    { label: "Humidity", val: "78%", sub: "Optimal Range", icon: Droplets, color: "text-blue-400" },
    { label: "Sunlight", val: "8h 12m", sub: "Today's exposure", icon: Sun, color: "text-amber-400" },
    { label: "Wind", val: "12 km/h", sub: "Mild breeze", icon: Wind, color: "text-gray-300" },
  ];

  return (
    <div className="bg-gray-50 overflow-x-hidden">
      <Hero />
      
      {/* 1. Services Section with Staggered Entrance */}
      <section className="py-32 px-4 max-w-7xl mx-auto relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-primary/50 to-transparent"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-primary font-black uppercase tracking-widest text-sm mb-4 block">What We Offer</span>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">Tools to Help You <span className="text-primary italic">Grow Better</span></h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">
            Prices, disease guides, farming tips, and fertilizer schedules — all in one place.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>

      {/* 2. Interactive Quick Stats Dashboard */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gray-900 -skew-y-3 origin-left translate-y-12"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-[1.2]">
                Quick Look at <span className="text-green-400">Today's Numbers</span>
              </h2>
              <p className="text-lg text-gray-400 mb-12 font-medium leading-relaxed">
                Keep an eye on local weather, coconut prices,
                and conditions that matter for your plantation.
              </p>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-xl border-2 border-white/10 text-white px-8 py-4 rounded-2xl font-black flex items-center gap-3 transition-all group">
                Open Dashboard <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </motion.div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -5, borderColor: 'rgba(74, 222, 128, 0.5)' }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/5 backdrop-blur-3xl border-2 border-white/5 p-6 rounded-[2rem] transition-colors"
                >
                  <stat.icon className={`${stat.color} mb-4`} size={28} />
                  <div className="text-white text-3xl font-black mb-1 tracking-tight">{stat.val}</div>
                  <div className="text-gray-400 text-xs font-black uppercase tracking-widest">{stat.label}</div>
                  <div className="text-[10px] text-white/30 font-bold mt-2">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Us Section with High-End Cards */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-grow space-y-12 order-2 lg:order-1">
            {[
              { 
                icon: CheckCircle, 
                title: "Reliable Market Data",
                desc: "We collect coconut prices from major markets across the island so you know what your crop is worth before you sell.",
                color: "bg-green-50 text-green-600"
              },
              { 
                icon: Users, 
                title: "Made for Farmers",
                desc: "We talked to real growers in Puttalam, Kurunegala, and Gampaha to make sure this actually works for you.",
                color: "bg-blue-50 text-blue-600"
              },
              { 
                icon: MapPin, 
                title: "Knows Your Area",
                desc: "Fertilizer amounts, disease risks, and planting advice based on your district's soil and climate.",
                color: "bg-purple-50 text-purple-600"
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex gap-6 group"
              >
                <div className={`${item.color} p-4 rounded-2xl h-fit group-hover:scale-110 transition-transform shadow-lg shadow-black/5`}>
                  <item.icon size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-gray-900 mb-2 tracking-tight group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-gray-500 font-medium leading-relaxed max-w-md">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 lg:w-[450px]"
          >
             <div className="relative">
                <div className="absolute -inset-4 bg-primary/20 rounded-[3rem] blur-3xl -z-10 animate-pulse"></div>
                <div className="bg-white p-12 rounded-[3.5rem] border -rotate-3 hover:rotate-0 transition-transform duration-700 shadow-2xl shadow-green-900/10">
                   <div className="text-primary font-black text-8xl mb-6 italic opacity-20">"</div>
                   <p className="text-2xl font-bold text-gray-800 leading-relaxed italic relative z-10">
                      Before CocoAgri, I had no idea when prices were good. Now I check every week and plan my harvest around it. My 10-acre plot is doing better than ever.
                   </p>
                   <div className="mt-10 flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gray-100 border-4 border-gray-50 overflow-hidden">
                        <img src="https://i.pravatar.cc/150?u=farmer" alt="Farmer" />
                      </div>
                      <div>
                        <div className="font-black text-gray-900 text-lg">Gunaratne Bandara</div>
                        <div className="text-gray-400 font-bold text-sm uppercase tracking-widest leading-none">Puttalam District</div>
                      </div>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Bottom CTA Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-primary rounded-[3.5rem] p-12 md:p-20 text-white text-center shadow-[0_30px_60px_rgba(21,128,61,0.3)] relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-white/20 transition-colors"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight">Start Getting Better Returns Today</h2>
            <p className="text-xl text-green-100 max-w-2xl mx-auto mb-12 font-medium">
              Thousands of Sri Lankan farmers are already using CocoAgri to grow healthier palms and earn better returns.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
               <div className="flex items-center gap-3 py-3 px-6 bg-white/20 rounded-2xl backdrop-blur-md border border-white/20">
                  <Smartphone size={24} />
                  <span className="font-black">Get Mobile App</span>
               </div>
               <div className="flex items-center gap-3 py-3 px-6 bg-white/20 rounded-2xl backdrop-blur-md border border-white/20">
                  <Users size={24} />
                  <span className="font-black">Join Community</span>
               </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
