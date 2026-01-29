
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smartphone, MessageSquare, Zap, 
  Bus, Plane, Hotel, Package,
  CreditCard, ShieldCheck, QrCode, Bell, 
  BarChart3, Users, Globe, Lock, CheckCircle,
  MoreVertical, Phone, Video, Send, Smile, Paperclip
} from 'lucide-react';

const FlowLine = ({ 
  startX, startY, endX, endY, color = "#00F5FF", delay = 0 
}: { 
  startX: string, startY: string, endX: string, endY: string, color?: string, delay?: number 
}) => (
  <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ overflow: 'visible' }}>
    <motion.path
      d={`M ${startX} ${startY} L ${endX} ${endY}`}
      stroke={color}
      strokeWidth="2"
      strokeDasharray="8 8"
      fill="transparent"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 0.4 }}
      transition={{ duration: 1.5, delay, ease: "easeInOut" }}
    />
    <motion.circle
      r="4"
      fill={color}
      initial={{ offset: 0, opacity: 0 }}
      animate={{ 
        offset: [0, 1],
        opacity: [0, 1, 0] 
      }}
      transition={{ 
        duration: 2, 
        repeat: Infinity, 
        delay: delay + 0.5,
        ease: "linear" 
      }}
    >
      <animateMotion path={`M ${startX} ${startY} L ${endX} ${endY}`} dur="2s" repeatCount="indefinite" />
    </motion.circle>
  </svg>
);

const ChatBubble = ({ sender, text, delay, isSystem = false }: { sender: 'user' | 'ai', text: string | React.ReactNode, delay: number, isSystem?: boolean }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8, y: 10, x: sender === 'user' ? 20 : -20 }}
    animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
    transition={{ delay, duration: 0.4, type: 'spring', damping: 15 }}
    className={`flex ${sender === 'user' ? 'justify-end' : 'justify-start'} mb-3`}
  >
    <div className={`relative max-w-[85%] px-4 py-2.5 rounded-2xl shadow-lg border ${
      sender === 'user' 
        ? 'bg-[#005c4b] border-[#25D366]/20 text-white rounded-tr-none' 
        : 'bg-[#1f2c33] border-white/5 text-gray-100 rounded-tl-none'
    }`}>
      {sender === 'ai' && (
        <div className="flex items-center gap-1 text-[9px] text-cyanNeon mb-1 uppercase font-black tracking-tighter">
          <Zap size={10} fill="currentColor" /> BookKing AI
        </div>
      )}
      <div className="text-sm leading-relaxed">{text}</div>
      <div className={`text-[9px] mt-1 text-right opacity-50 flex items-center justify-end gap-1`}>
        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        {sender === 'user' && <CheckCircle size={10} className="text-cyanNeon" />}
      </div>
    </div>
  </motion.div>
);

const WhatsAppMockup = () => {
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setResetKey(prev => prev + 1);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0b141a] rounded-[2.5rem] p-3 border-[6px] border-[#1f2c33] shadow-2xl overflow-hidden relative group h-[520px]">
      {/* Phone Notch/Status Bar */}
      <div className="flex justify-between items-center px-6 py-1 mb-2">
         <span className="text-[10px] font-bold">9:41</span>
         <div className="w-16 h-4 bg-black rounded-full" />
         <div className="flex gap-1">
            <div className="w-3 h-2 bg-white/40 rounded-sm" />
            <div className="w-4 h-2 bg-white/80 rounded-sm" />
         </div>
      </div>

      {/* Header */}
      <div className="bg-[#1f2c33] px-4 py-3 flex items-center gap-3 border-b border-white/5">
        <div className="relative">
          <div className="w-10 h-10 rounded-full gradient-bg-ai flex items-center justify-center text-white">
             <Zap size={20} fill="currentColor" />
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-greenLime border-2 border-[#1f2c33] rounded-full" />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-bold leading-tight">BookKing AI</h4>
          <p className="text-[10px] text-greenLime">Online & Ready to Book</p>
        </div>
        <div className="flex gap-3 text-cyanNeon">
          <Video size={18} />
          <Phone size={18} />
          <MoreVertical size={18} />
        </div>
      </div>

      {/* Chat Body */}
      <div className="h-[360px] overflow-y-auto p-4 space-y-2 scrollbar-hide flex flex-col" key={resetKey}>
        <div className="mx-auto bg-[#182229] px-3 py-1 rounded-md text-[9px] text-gray-400 uppercase tracking-widest mb-4">Today</div>
        
        <ChatBubble 
          sender="user" 
          text="Hey! I need a bus from Lagos to Accra and a hotel for 2 nights." 
          delay={1} 
        />
        
        <ChatBubble 
          sender="ai" 
          text={
            <div className="space-y-2">
              <p>Searching providers... Found top-rated options! 🚐 🏨</p>
              <div className="bg-white/5 rounded-lg p-2 border border-white/10 text-xs">
                <p className="font-bold text-cyanNeon">Option A: Chisco Transport</p>
                <p className="opacity-70">Price: $45.00 • 8:00 AM</p>
              </div>
            </div>
          } 
          delay={2.5} 
        />

        <ChatBubble 
          sender="user" 
          text="Perfect, book Option A and the Hilton. Use my saved Visa card." 
          delay={4.5} 
        />

        <ChatBubble 
          sender="ai" 
          text={
            <div className="space-y-2">
              <p>Processing payment via Paystack... 🔒</p>
              <div className="flex items-center gap-2 text-greenLime font-bold italic">
                <ShieldCheck size={14} /> PAYMENT SUCCESSFUL
              </div>
            </div>
          } 
          delay={6.5} 
        />

        <ChatBubble 
          sender="ai" 
          text={
            <div className="space-y-2">
              <p>All set! Here are your digital tickets. Safe travels! ✨</p>
              <div className="bg-white rounded-lg p-2 flex items-center justify-center">
                <QrCode size={40} className="text-black" />
              </div>
            </div>
          } 
          delay={8} 
        />
      </div>

      {/* Input Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-[#0b141a] flex items-center gap-2">
         <div className="flex-1 bg-[#1f2c33] rounded-full px-4 py-2 flex items-center gap-3">
            <Smile size={20} className="text-gray-400" />
            <div className="flex-1 text-xs text-gray-500">Type a message...</div>
            <Paperclip size={20} className="text-gray-400" />
         </div>
         <div className="w-10 h-10 rounded-full bg-greenLime flex items-center justify-center text-midnight">
            <Send size={20} fill="currentColor" />
         </div>
      </div>
    </div>
  );
};

const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="relative min-h-[900px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center px-4">
      
      {/* USER SIDE (Left) - Enhanced with sequential chat */}
      <div className="lg:col-span-4 flex flex-col gap-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-cyanNeon to-violetElectric opacity-5 group-hover:opacity-10 rounded-[3rem] transition duration-500 blur-2xl"></div>
          
          <div className="relative flex flex-col gap-6">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-14 h-14 rounded-2xl bg-cyanNeon/10 flex items-center justify-center text-cyanNeon shadow-lg shadow-cyanNeon/5">
                <Smartphone size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-heading font-bold">The User</h3>
                <span className="text-xs uppercase tracking-[0.2em] text-cyanNeon font-bold">100% WhatsApp Native</span>
              </div>
            </div>

            <WhatsAppMockup />

            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: <Bus size={16} />, label: 'Bus' },
                { icon: <Plane size={16} />, label: 'Flight' },
                { icon: <Hotel size={16} />, label: 'Hotel' }
              ].map((item, idx) => (
                <div key={idx} className="glass py-3 px-2 rounded-xl border border-white/5 flex flex-col items-center gap-2">
                   <div className="text-cyanNeon">{item.icon}</div>
                   <span className="text-[10px] font-bold uppercase tracking-wider opacity-60">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
        
        {/* Connection to Center */}
        <div className="hidden lg:block absolute top-[25%] left-[30%] w-[100px] h-[2px]">
           <FlowLine startX="400" startY="250" endX="600" endY="450" color="#00F5FF" />
        </div>
      </div>

      {/* BOOKKING AI (Centerpiece) */}
      <div className="lg:col-span-4 flex flex-col items-center justify-center relative">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="relative z-10"
        >
          {/* Pulsing Rings */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -inset-16 border-2 border-violetElectric rounded-full"
          />
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.15, 0.05] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="absolute -inset-32 border-2 border-cyanNeon rounded-full"
          />

          {/* AI CORE */}
          <div className="w-80 h-80 rounded-full gradient-bg-ai flex flex-center flex-col items-center justify-center relative shadow-[0_0_80px_rgba(124,58,237,0.4)] p-8">
            <div className="absolute inset-0 rounded-full overflow-hidden opacity-20 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full animate-[spin_10s_linear_infinite]" 
                    style={{ backgroundImage: 'conic-gradient(transparent, #00F5FF, transparent)' }} 
                />
            </div>
            
            <Zap className="w-16 h-16 text-white mb-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" fill="white" />
            <h2 className="text-2xl font-heading font-black text-white tracking-widest text-center">
              BOOKKING <span className="block text-4xl">AI</span>
            </h2>
            
            <div className="grid grid-cols-2 gap-2 mt-6 w-full">
              {[
                { icon: <Globe size={14} />, text: 'Intent' },
                { icon: <Zap size={14} />, text: 'Check' },
                { icon: <CreditCard size={14} />, text: 'Pay' },
                { icon: <CheckCircle size={14} />, text: 'Done' }
              ].map((m, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md rounded-lg p-2 flex items-center gap-2 border border-white/20 hover:scale-105 transition-transform cursor-default">
                  <span className="text-cyanNeon">{m.icon}</span>
                  <span className="text-[10px] font-bold text-white uppercase tracking-tighter">{m.text}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* SERVICE PROVIDERS (Right) */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-right"
        >
          <h3 className="text-2xl font-heading font-bold mb-6">Service Providers</h3>
          <div className="grid grid-cols-1 gap-4">
             {[
               { icon: <Bus size={24} />, name: 'Bus Companies', color: 'text-cyanNeon', label: 'NEON BUS' },
               { icon: <Plane size={24} />, name: 'Airlines', color: 'text-violetElectric', label: 'SKY KING' },
               { icon: <Hotel size={24} />, name: 'Hotels', color: 'text-orangeSolar', label: 'LUXE STAY' },
               { icon: <Package size={24} />, name: 'Cargo & Logistics', color: 'text-greenLime', label: 'SWIFT LOAD' }
             ].map((p, i) => (
               <motion.div 
                 key={i}
                 whileHover={{ x: -10 }}
                 className="glass p-4 rounded-2xl border border-white/10 flex items-center gap-4 group cursor-pointer"
               >
                 <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${p.color} group-hover:bg-white/10 transition-colors`}>
                   {p.icon}
                 </div>
                 <div className="text-left flex-1">
                   <div className="text-sm font-bold">{p.name}</div>
                   <div className="text-[10px] text-gray-500 font-mono tracking-widest">{p.label} API 2.0</div>
                 </div>
                 <div className="w-1.5 h-1.5 rounded-full bg-greenLime animate-pulse"></div>
               </motion.div>
             ))}
          </div>
        </motion.div>
      </div>

      {/* LOWER SECTION (Payment & Analytics) */}
      <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 relative">
        
        {/* PAYMENT GATEWAY (Center-Bottom) */}
        <div className="md:col-start-2 order-1 md:order-2">
           <motion.div 
             initial={{ opacity: 0, y: 50 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="glass rounded-3xl p-6 border border-orangeSolar/20 text-center relative"
           >
             <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="w-px h-12 bg-gradient-to-t from-orangeSolar to-transparent"></div>
             </div>
             
             <div className="flex items-center justify-center gap-3 mb-6">
                <Lock className="text-orangeSolar" size={20} />
                <h3 className="text-lg font-heading font-bold uppercase tracking-widest">Payment Hub</h3>
             </div>
             
             <div className="flex flex-wrap items-center justify-center gap-6 opacity-60">
                <span className="text-xl font-black italic">Paystack</span>
                <span className="text-xl font-black">Flutterwave</span>
                <span className="text-xl font-bold">VISA</span>
                <div className="flex gap-1">
                   <div className="w-4 h-4 rounded-full bg-red-600"></div>
                   <div className="w-4 h-4 rounded-full bg-yellow-500 -ml-2"></div>
                </div>
             </div>
             
             <div className="mt-6 pt-6 border-t border-white/5">
                <div className="flex items-center justify-between text-xs font-mono text-gray-500">
                   <span>SECURE SOCKETS</span>
                   <span className="text-greenLime">ENCRYPTED</span>
                </div>
             </div>
           </motion.div>
        </div>

        {/* TICKETING (Bottom-Left) */}
        <div className="order-2 md:order-1">
          <motion.div 
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="glass rounded-3xl p-6 border border-cyanNeon/10 h-full"
          >
             <div className="flex items-center gap-3 mb-6">
                <QrCode className="text-cyanNeon" />
                <h4 className="font-heading font-bold">Ticketing & Alerts</h4>
             </div>
             
             <div className="flex items-center gap-4 glass bg-white/5 p-3 rounded-xl mb-4 border border-white/5 overflow-hidden group">
                <div className="relative w-12 h-12 bg-white rounded-lg flex items-center justify-center text-black">
                   <QrCode size={32} />
                   <div className="absolute top-0 left-0 w-full h-[2px] bg-cyanNeon animate-[scan_2s_infinite]" />
                </div>
                <div>
                   <div className="text-xs text-gray-400">Booking Confirmed</div>
                   <div className="text-sm font-bold">#BK-99201L</div>
                </div>
             </div>
             
             <div className="flex items-center gap-3 text-orangeSolar bg-orangeSolar/5 p-3 rounded-xl border border-orangeSolar/10">
                <Bell size={18} className="animate-bounce" />
                <span className="text-xs font-bold">New Notification: Driver Arrived</span>
             </div>
          </motion.div>
        </div>

        {/* ANALYTICS (Bottom-Right) */}
        <div className="order-3">
          <motion.div 
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="glass rounded-3xl p-6 border border-violetElectric/10 h-full"
          >
             <div className="flex items-center gap-3 mb-6">
                <BarChart3 className="text-violetElectric" />
                <h4 className="font-heading font-bold">Live Analytics</h4>
             </div>
             
             <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                   <div className="text-[10px] text-gray-500 uppercase">Requests</div>
                   <div className="text-xl font-black text-cyanNeon">24.5k</div>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                   <div className="text-[10px] text-gray-500 uppercase">Revenue</div>
                   <div className="text-xl font-black text-greenLime">$180k</div>
                </div>
             </div>
             
             <div className="mt-4 flex items-end gap-1 h-16">
                {[40, 70, 45, 90, 65, 85, 100, 50].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    transition={{ delay: i * 0.1 }}
                    className="flex-1 bg-gradient-to-t from-violetElectric to-cyanNeon rounded-t-sm"
                  />
                ))}
             </div>
          </motion.div>
        </div>

      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0%; }
          100% { top: 100%; }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default ArchitectureDiagram;
