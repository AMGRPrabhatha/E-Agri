import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Leaf, Info, TrendingUp, BookOpen, Bug, FlaskConical, MapPin } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/', icon: Leaf },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Prices', path: '/market-prices', icon: TrendingUp },
    { name: 'Guidance', path: '/guidance', icon: BookOpen },
    { name: 'Diseases', path: '/diseases', icon: Bug },
    { name: 'Fertilizer', path: '/fertilizer', icon: FlaskConical },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="fixed w-full z-50 transition-all duration-500 pointer-events-none pt-2 sm:pt-3">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-auto">
        <motion.div 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`relative overflow-hidden transition-all duration-500 rounded-[1.5rem] border ${
            scrolled 
              ? 'bg-white/80 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-white/40 py-1' 
              : 'bg-white shadow-[0_10px_30px_rgba(0,0,0,0.05)] border-gray-100 py-1.5'
          }`}
        >
          {/* Subtle animated background for the glass effect */}
          <div className="absolute inset-0 -z-10 opacity-30">
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl"
            />
          </div>

          <div className="px-6 flex justify-between items-center h-11 sm:h-12">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <motion.div 
                whileHover={{ rotate: 15, scale: 1.1 }}
                className="bg-primary p-1.5 rounded-xl shadow-lg shadow-primary/20"
              >
                <Leaf className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
              </motion.div>
              <span className="text-lg sm:text-xl font-black text-gray-900 tracking-tighter group-hover:text-primary transition-colors">
                CocoAgri
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1 relative">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                const Icon = link.icon;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative flex items-center px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 group ${
                      active ? 'text-white' : 'text-gray-600 hover:text-primary'
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="nav-bg"
                        className="absolute inset-0 bg-primary rounded-xl shadow-lg shadow-primary/30"
                        transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              <Link to="/contact" className="hidden sm:block">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative group flex items-center px-4 py-2 rounded-xl text-xs font-black overflow-hidden shadow-xl text-white transition-colors duration-300 ${
                    isActive('/contact') ? 'bg-primary shadow-primary/30' : 'bg-gray-900'
                  }`}
                >
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  <span className="relative z-10">Contact Us</span>
                </motion.button>
              </Link>

              {/* Mobile Menu Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-3 rounded-2xl bg-gray-100/50 backdrop-blur-md text-gray-900 border border-gray-200 shadow-sm"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 bg-white/60 z-[-1] pointer-events-auto lg:hidden"
          >
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl border-l border-gray-100 flex flex-col pt-20"
            >
              <div className="flex-grow px-6 space-y-4 overflow-y-auto">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6">Navigation</p>
                {navLinks.map((link, i) => {
                  const Icon = link.icon;
                  const active = isActive(link.path);
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Link
                        to={link.path}
                        className={`flex items-center justify-center p-3 rounded-[1.25rem] transition-all group ${
                          active 
                            ? 'bg-primary text-white shadow-xl shadow-primary/20' 
                            : 'bg-gray-50 text-gray-900 hover:bg-white hover:shadow-lg border border-transparent hover:border-gray-100'
                        }`}
                      >
                        <span className="text-lg font-black">{link.name}</span>
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="pt-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <Link
                      to="/contact"
                      className="flex items-center justify-center w-full p-5 bg-gray-900 text-white rounded-[1.5rem] shadow-xl group"
                    >
                      <span className="text-lg font-black">Contact Us</span>
                    </Link>
                  </motion.div>
                </div>
              </div>

              {/* Mobile Footer Info */}
              <div className="p-8 border-t border-gray-50 bg-gray-50/50">
                 <div className="flex items-center gap-3 mb-2">
                    <Leaf className="h-5 w-5 text-primary" />
                    <span className="font-black text-gray-900 tracking-tight">CocoAgri Platform</span>
                 </div>
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
                   Supporting small-scale coconut farmers across Sri Lanka.
                 </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
