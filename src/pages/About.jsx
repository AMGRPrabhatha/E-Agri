import { motion } from 'framer-motion';
import { Leaf, Cpu, Globe, Heart, ShieldCheck, Zap, ArrowRight } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Our Philosophy",
      description: "We believe that technology should serve farmers, not complicate their lives. Our focus is on creating practical, easy-to-use tools that respect traditional farming wisdom while helping coconut growers make better decisions.",
      color: "bg-pink-100 text-pink-600"
    },
    {
      icon: Cpu,
      title: "Technology Stack",
      description: "CocoAgri is built with performance in mind — fast load times even in areas with limited connectivity. Our disease detection uses image analysis to help farmers identify problems early, and market prices are updated regularly from sources across the country.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Globe,
      title: "Community Impact",
      description: "We are supporting over 5,000 small-scale farmers across Sri Lanka, helping them increase their yield by an average of 25%. Our platform fosters a sustainable agricultural ecosystem for the next generation.",
      color: "bg-green-100 text-green-600"
    }
  ];

  const philosophyItems = [
    { title: "Empowerment", text: "Giving farmers the tools to negotiate better prices and manage risks independently." },
    { title: "Sustainability", text: "Promoting organic practices and long-term soil health for future coconut generations." },
    { title: "Innovation", text: "Continuously integrating local agricultural research with global technological trends." }
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-primary/20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Decorative background blurs */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-green-200/20 rounded-full blur-[130px]"></div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-8">
                <Leaf className="w-4 h-4" />
                <span className="text-sm font-black tracking-widest uppercase italic">Our Story</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-8 tracking-tighter leading-[0.9]">
                About <span className="text-primary italic">CocoAgri</span>
              </h1>
              <p className="text-2xl text-gray-500 font-medium leading-relaxed max-w-xl">
                The leading E-Agriculture platform dedicated to uplifting the Sri Lankan coconut industry through accessible information and practical tools.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white aspect-square lg:aspect-[4/5] xl:aspect-square">
                <img 
                  src="/assets/coconut_tree.png" 
                  alt="Coconut Tree" 
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Floating Stat Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-xl border border-gray-100 hidden sm:block"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-primary p-4 rounded-2xl shadow-lg shadow-primary/30">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <span className="block text-4xl font-black text-gray-900 tracking-tighter">5K+</span>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Farmers</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy & Details */}
      <section className="py-32 px-4 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tighter">
              About the Initiative
            </h2>
            <div className="w-24 h-2 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-10 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-primary/20 transition-all duration-500"
              >
                <div className={`w-16 h-16 ${val.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                  <val.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">{val.title}</h3>
                <p className="text-gray-600 leading-relaxed font-medium">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Mission Section */}
      <section className="py-32 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1 relative">
               <div className="absolute -top-12 -left-12 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
               <div className="relative space-y-8">
                  {philosophyItems.map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start space-x-6 p-6 rounded-3xl hover:bg-gray-50 transition-colors"
                    >
                      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mt-1">
                        <ArrowRight className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="text-xl font-black text-gray-900 mb-2">{item.title}</h4>
                        <p className="text-gray-600 font-medium leading-relaxed">{item.text}</p>
                      </div>
                    </motion.div>
                  )) }
               </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-8">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-sm font-black tracking-widest uppercase italic">Commitment</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-10 tracking-tighter leading-tight">
                Our Dedication to the <br /> 
                <span className="text-primary italic">Sustainable Prosperity</span> <br />
                of Coconut Farming
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed font-medium">
                <p>
                  CocoAgri was started because Sri Lanka's coconut farmers needed better access to market information, disease identification, and farming best practices — things that were hard to find in one place.
                </p>
                <p>
                  We don't just provide data; we provide clarity. Our platform translates complex market analytics and scientific research into actionable steps that any farmer can follow.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center space-x-3 bg-gray-900 text-white px-8 py-4 rounded-2xl font-black text-sm tracking-wide shadow-xl group"
                >
                  <span>Explore Our Features</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-primary rounded-[3.5rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
               <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
            </div>
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-tight">
                Grow With Us. <br />Grow Sri Lanka.
              </h2>
              <p className="text-lg md:text-xl text-white/90 font-medium mb-12 leading-relaxed">
                Join thousands of farmers who are growing healthier palms and earning better returns with CocoAgri.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <motion.button
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-white text-primary px-10 py-5 rounded-[1.5rem] font-black tracking-tight text-lg shadow-xl shadow-white/10"
                >
                  Get Started Today
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-primary-dark text-white px-10 py-5 rounded-[1.5rem] font-black tracking-tight text-lg shadow-xl border border-white/20"
                >
                  Read Case Studies
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
