import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Zap } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-32 pb-20 px-4 overflow-hidden bg-white border-b border-gray-100">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10 opacity-30">
          <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-green-50 rounded-full blur-[80px]"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tighter">
              Get in <span className="text-primary italic">Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">
              Have questions or need assistance with your coconut plantation? Our team of experts is here to help you grow.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-gray-50 p-8 md:p-12 rounded-3xl border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Send us a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                <input 
                  type="text" 
                  placeholder="Inquiry about Market Prices"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea 
                  rows="5"
                  placeholder="How can we help you?"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-green-800 transition-colors flex items-center justify-center gap-2 group"
              >
                Send Message <Send className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Contact Information</h2>
            <div className="space-y-8">
              <div className="flex gap-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-primary transition-colors">
                <div className="bg-primary-light p-4 rounded-xl text-primary flex-shrink-0 h-fit">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Phone Number</h4>
                  <p className="text-gray-600">+94 11 234 5678</p>
                  <p className="text-gray-400 text-sm">Mon-Fri: 8:30 AM - 4:30 PM</p>
                </div>
              </div>

              <div className="flex gap-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-primary transition-colors">
                <div className="bg-primary-light p-4 rounded-xl text-primary flex-shrink-0 h-fit">
                  <Mail size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email Address</h4>
                  <p className="text-gray-600">info@cocoagri.lk</p>
                  <p className="text-gray-400 text-sm">For research & generic inquiries</p>
                </div>
              </div>

              <div className="flex gap-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-primary transition-colors">
                <div className="bg-primary-light p-4 rounded-xl text-primary flex-shrink-0 h-fit">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Office Location</h4>
                  <p className="text-gray-600">Coconut Research Institute (CRI),<br/>Lunuwila, Sri Lanka.</p>
                </div>
              </div>
            </div>

            <div className="mt-12 h-64 bg-gray-100 rounded-3xl overflow-hidden relative border border-gray-200">
               {/* Map Placeholder */}
               <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium">
                  <div className="text-center">
                    <MapPin className="mx-auto h-12 w-12 mb-2 opacity-20" />
                    Map Placeholder (Lunuwila)
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
