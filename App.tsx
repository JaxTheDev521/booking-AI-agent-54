
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bus, Plane, Hotel, Package, Zap, 
  MessageSquare, CheckCircle, Smartphone, 
  CreditCard, ShieldCheck, QrCode, Bell, 
  BarChart3, Users, ChevronRight, Menu, X
} from 'lucide-react';
import Hero from './components/Hero';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import GlassCard from './components/GlassCard';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-cyanNeon selection:text-midnight">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'py-6 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 gradient-bg-ai rounded-lg flex items-center justify-center shadow-lg shadow-violetElectric/20 group-hover:scale-110 transition-transform">
              <Zap className="text-white fill-white" size={24} />
            </div>
            <span className="text-2xl font-heading font-bold tracking-tight text-white">
              Book<span className="text-cyanNeon">King</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
            <a href="#architecture" className="text-gray-300 hover:text-white transition-colors">Architecture</a>
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
            <button className="px-6 py-2.5 rounded-full gradient-bg-cta text-white font-bold hover:scale-105 transition-transform shadow-lg shadow-orangeSolar/20">
              Get Started
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 glass pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-xl font-heading font-semibold">
              <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="#architecture" onClick={() => setMobileMenuOpen(false)}>Architecture</a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
              <button className="w-full py-4 rounded-xl gradient-bg-cta text-white font-bold">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <Hero />
        
        <section id="architecture" className="py-24 bg-midnight relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purpleDeep rounded-full blur-[150px] opacity-30 pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-heading font-bold mb-6"
              >
                The Future of <span className="gradient-text">Connected Commerce</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-400 max-w-2xl mx-auto"
              >
                Explore the ecosystem that powers thousands of daily bookings across buses, flights, and cargo.
              </motion.p>
            </div>

            <ArchitectureDiagram />
          </div>
        </section>

        <section id="features" className="py-24 bg-midnight/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              <GlassCard 
                icon={<Smartphone className="text-cyanNeon" />}
                title="Omnichannel Entry"
                description="Connect with users where they already are. WhatsApp, Telegram, or Web Chat integrations."
                delay={0.1}
              />
              <GlassCard 
                icon={<Zap className="text-violetElectric" />}
                title="Instant AI Core"
                description="Real-time intent detection and availability checks across multiple global providers."
                delay={0.2}
              />
              <GlassCard 
                icon={<ShieldCheck className="text-greenLime" />}
                title="Secure Payments"
                description="Integrated with world-class gateways for seamless multi-currency transactions."
                delay={0.3}
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/10 bg-midnight">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 gradient-bg-ai rounded flex items-center justify-center">
              <Zap className="text-white fill-white" size={16} />
            </div>
            <span className="text-xl font-heading font-bold text-white">
              Book<span className="text-cyanNeon">King</span>
            </span>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} BookKing AI Systems. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-400">
            <a href="#" className="hover:text-cyanNeon transition-colors">Twitter</a>
            <a href="#" className="hover:text-cyanNeon transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-cyanNeon transition-colors">Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
