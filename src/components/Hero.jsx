import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative min-h-screen bg-white flex flex-col items-center justify-center overflow-hidden px-4 md:px-0">
      {/* Decorative Elements - Subtle Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-green-200/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-4xl mx-auto w-full relative z-10 text-center py-20 px-4">

        
        <h1 className="text-5xl md:text-8xl font-black text-gray-900 leading-[1.05] mb-8 tracking-tighter">
          Everything <span className="text-primary">Coconut Farmers</span> Need in One Place
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-500 mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
          Check today's coconut prices, spot diseases early, learn better farming methods,
          and get fertilizer schedules — built for Sri Lankan growers.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link to="/guidance" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-primary hover:bg-green-700 text-white px-10 py-5 rounded-3xl font-black flex items-center justify-center gap-3 shadow-2xl shadow-primary/40 transition-all hover:-translate-y-1 text-lg">
              Explore Services <ArrowRight size={20} strokeWidth={3} />
            </button>
          </Link>
          
          <Link to="/market-prices" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-white border-2 border-gray-100 hover:border-primary text-gray-900 px-10 py-5 rounded-3xl font-black text-lg transition-all hover:bg-gray-50 hover:-translate-y-1 shadow-sm">
              Market Prices
            </button>
          </Link>
        </div>

      </div>
      
      {/* Decorative Bottom Pattern - Modern Grid or Clean Fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-50/50 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default Hero;
