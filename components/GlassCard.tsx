
import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}

const GlassCard: React.FC<GlassCardProps> = ({ icon, title, description, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-violetElectric to-cyanNeon opacity-0 group-hover:opacity-20 rounded-3xl blur transition duration-500"></div>
      <div className="relative glass p-8 rounded-3xl border border-white/10 h-full flex flex-col">
        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <h3 className="text-2xl font-heading font-bold mb-4 text-white group-hover:text-cyanNeon transition-colors">
          {title}
        </h3>
        <p className="text-gray-400 leading-relaxed">
          {description}
        </p>
        <div className="mt-auto pt-8">
          <span className="inline-flex items-center gap-2 text-sm font-bold text-white/40 group-hover:text-white transition-colors cursor-pointer">
            Explore Module <span className="group-hover:translate-x-1 transition-transform">→</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default GlassCard;
