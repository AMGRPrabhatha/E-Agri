import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, to }) => {
  return (
    <motion.div
      whileHover={{ 
        y: -15,
        transition: { type: "spring", stiffness: 300 }
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link to={to} className="block h-full">
        <div className="h-full bg-white rounded-[2.5rem] p-8 shadow-xl shadow-green-900/5 border border-green-50 overflow-hidden flex flex-col transition-all group-hover:shadow-2xl group-hover:shadow-primary/10 group-hover:border-primary/20">
          
          {/* Animated Background Decor */}
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
          <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-colors"></div>

          <div className="relative z-10">
            <div className="bg-primary/10 text-primary p-5 rounded-[1.5rem] inline-flex mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 scale-110 group-hover:rotate-6">
              <Icon size={32} strokeWidth={2.5} />
            </div>
            
            <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight group-hover:text-primary transition-colors">
              {title}
            </h3>
            
            <p className="text-gray-600 leading-relaxed font-medium mb-8">
              {description}
            </p>
          </div>

          <div className="mt-auto pt-4 relative z-10">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-black uppercase tracking-widest bg-primary/5 px-4 py-2 rounded-xl group-hover:bg-primary group-hover:text-white transition-all duration-300">
              Access Tool <ArrowRight size={16} strokeWidth={3} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default FeatureCard;
