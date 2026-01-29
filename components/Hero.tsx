
import React from 'react';
import { motion } from 'framer-motion';
// Added Smartphone and Zap to imports
import { ChevronRight, Play, Smartphone, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Animated Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-violetElectric/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyanNeon/10 blur-[120px] rounded-full animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/20 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-greenLime animate-ping" />
          <span className="text-sm font-medium text-gray-300">New: Multi-Carrier Cargo Integration</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-8xl font-heading font-bold tracking-tight mb-8 leading-[1.1]"
        >
          AI-Powered Booking.<br />
          <span className="gradient-text">One Chat. Endless Possibilities.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-light"
        >
          Book buses, flights, hotels, and cargo instantly through intelligent automation. 
          Experience the world's most seamless booking architecture.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-orangeSolar to-red-600 text-white font-bold text-lg overflow-hidden shadow-2xl shadow-orange-500/30 hover:scale-105 transition-all">
            <span className="relative z-10 flex items-center gap-2">
              Get Started for Free <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          
          <button className="px-8 py-4 rounded-2xl glass border border-white/20 text-white font-bold text-lg flex items-center gap-2 hover:bg-white/10 transition-colors">
            <Play size={20} fill="currentColor" /> Live Demo
          </button>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] right-[10%] hidden lg:block"
      >
        <div className="glass p-4 rounded-2xl border border-cyanNeon/30 rotate-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyanNeon/20 flex items-center justify-center text-cyanNeon">
              <Smartphone size={20} />
            </div>
            <div>
              <div className="text-xs text-gray-400">User Status</div>
              <div className="text-sm font-bold text-greenLime">Connected</div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] left-[5%] hidden lg:block"
      >
        <div className="glass p-4 rounded-2xl border border-violetElectric/30 -rotate-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-violetElectric/20 flex items-center justify-center text-violetElectric">
              <Zap size={20} />
            </div>
            <div>
              <div className="text-xs text-gray-400">AI Response</div>
              <div className="text-sm font-bold text-white">0.4s Latency</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
