"use client";
import React, { useState } from "react";
import { User, Bell, Shield, Cpu, ChevronRight, ArrowLeft, Save, Key, Zap, Mail, Smartphone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const sections = [
    { id: "profile", icon: User, label: "Profile Settings", desc: "Manage your public identity and bio." },
    { id: "security", icon: Shield, label: "Security & API", desc: "Connect your Binance or Bybit API keys." },
    { id: "notifications", icon: Bell, label: "Notifications", desc: "Configure AI signal alerts and emails." },
    { id: "engine", icon: Cpu, label: "Neural Engine", desc: "Adjust AI risk tolerance and models." },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700 pb-20">
      {/* Header Dinamis */}
      <div className="flex items-center gap-4 px-2">
        {activeSection && (
          <button 
            onClick={() => setActiveSection(null)}
            className="p-2 hover:bg-white/5 rounded-xl text-gray-400 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
        )}
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight uppercase italic">
            {activeSection ? activeSection.replace(/^\w/, (c) => c.toUpperCase()) : "Settings"}
          </h1>
          <p className="text-gray-500 mt-1 font-medium italic">
            {activeSection ? `Configuring ${activeSection} node parameters.` : "Customize your AETHER trading experience."}
          </p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!activeSection ? (
          /* --- TAMPILAN MENU UTAMA --- */
          <motion.div 
            key="menu"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4 px-2"
          >
            {sections.map((s) => (
              <div 
                key={s.id} 
                onClick={() => setActiveSection(s.id)}
                className="bg-surface border border-white/5 p-6 rounded-[2rem] flex items-center gap-6 cursor-pointer hover:bg-white/[0.03] hover:border-white/20 transition-all group shadow-xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-deep-gray border border-white/5 flex items-center justify-center text-gray-500 group-hover:text-cyber-green group-hover:border-cyber-green/30 transition-all">
                  <s.icon size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-black text-white text-lg tracking-tight uppercase italic">{s.label}</h3>
                  <p className="text-sm text-gray-500 font-medium">{s.desc}</p>
                </div>
                <ChevronRight className="text-gray-700 group-hover:text-cyber-green transition-all transform group-hover:translate-x-1" size={24} />
              </div>
            ))}
          </motion.div>
        ) : (
          /* --- TAMPILAN FORM DETAIL --- */
          <motion.div 
            key="form"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-surface border border-white/5 rounded-[2.5rem] p-8 shadow-2xl space-y-8 mx-2"
          >
            {/* PROFILE SECTION */}
            {activeSection === "profile" && (
              <div className="space-y-8">
                <div className="flex flex-col items-center py-4">
                  <div className="w-24 h-24 rounded-[2.5rem] bg-deep-gray border-2 border-dashed border-white/10 flex items-center justify-center text-gray-600 hover:border-cyber-green/50 hover:text-cyber-green transition-all cursor-pointer group mb-4 relative overflow-hidden">
                    <User size={32} />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-[8px] font-black uppercase tracking-tighter transition-opacity">Change</div>
                  </div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Neural Link Identity</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Display Name</label>
                    <input type="text" placeholder="Whale_Hunter_01" className="w-full bg-deep-gray border border-white/10 rounded-2xl py-4 px-6 text-xs text-white focus:outline-none focus:border-cyber-green/50 transition-all font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Neural ID</label>
                    <input type="text" disabled placeholder="UID-99281-NX" className="w-full bg-deep-gray/50 border border-white/5 rounded-2xl py-4 px-6 text-xs text-gray-600 font-mono" />
                  </div>
                </div>
              </div>
            )}

            {/* SECURITY & API SECTION */}
            {activeSection === "security" && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-cyber-green bg-cyber-green/5 p-4 rounded-2xl border border-cyber-green/10">
                  <Key size={20} />
                  <p className="text-[10px] font-black uppercase tracking-[0.2em]">AES-256 Encryption Active</p>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Exchange API Key</label>
                    <input type="password" placeholder="••••••••••••••••" className="w-full bg-deep-gray border border-white/10 rounded-2xl py-4 px-6 text-xs text-white focus:outline-none focus:border-cyber-green/50 transition-all font-mono" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">API Secret</label>
                    <input type="password" placeholder="••••••••••••••••" className="w-full bg-deep-gray border border-white/10 rounded-2xl py-4 px-6 text-xs text-white focus:outline-none focus:border-cyber-green/50 transition-all font-mono" />
                  </div>
                </div>
              </div>
            )}

            {/* NOTIFICATIONS SECTION */}
            {activeSection === "notifications" && (
              <div className="space-y-4">
                {[
                  { title: "Push Notifications", desc: "Mobile & Browser alerts", icon: Smartphone },
                  { title: "Email Reports", desc: "Daily performance digest", icon: Mail },
                  { title: "Signal Alerts", desc: "Instant AI trade entry pings", icon: Zap },
                ].map((notif, i) => (
                  <div key={i} className="flex items-center justify-between p-5 bg-deep-gray/30 border border-white/5 rounded-3xl">
                    <div className="flex items-center gap-4">
                      <div className="text-gray-500"><notif.icon size={20} /></div>
                      <div>
                        <p className="text-xs font-black text-white uppercase italic">{notif.title}</p>
                        <p className="text-[10px] text-gray-500 font-medium">{notif.desc}</p>
                      </div>
                    </div>
                    <div className="w-10 h-5 bg-cyber-green rounded-full relative cursor-pointer shadow-[0_0_10px_rgba(0,255,163,0.2)]">
                      <div className="absolute right-1 top-1 w-3 h-3 bg-black rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* NEURAL ENGINE SECTION */}
            {activeSection === "engine" && (
              <div className="space-y-10">
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">AI Risk Tolerance</label>
                    <span className="text-cyber-green text-[10px] font-black uppercase tracking-widest bg-cyber-green/10 px-3 py-1 rounded-lg border border-cyber-green/20">Balanced Mode</span>
                  </div>
                  <div className="px-2">
                    <input type="range" min="1" max="100" defaultValue="50" className="w-full h-1.5 bg-deep-gray rounded-lg appearance-none cursor-pointer accent-cyber-green border border-white/5" />
                    <div className="flex justify-between mt-4 text-[9px] font-bold text-gray-600 uppercase tracking-tighter italic">
                      <span>Conservative</span>
                      <span>Aggressive</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Autonomous Execution</label>
                  <div className="p-6 bg-deep-gray/30 border border-white/5 rounded-[2rem] flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-cyber-green/5 border border-cyber-green/20 flex items-center justify-center text-cyber-green">
                        <Zap size={20} className="fill-cyber-green" />
                      </div>
                      <div>
                        <p className="text-xs font-black text-white uppercase italic">Auto-Trade Node</p>
                        <p className="text-[10px] text-gray-500 font-medium">AI executes trades without confirmation.</p>
                      </div>
                    </div>
                    <div className="w-12 h-6 bg-white/5 border border-white/10 rounded-full relative cursor-pointer group-hover:border-white/20 transition-all">
                      <div className="absolute left-1 top-1 w-4 h-4 bg-gray-600 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* FOOTER ACTION */}
            <div className="flex justify-between pt-8 border-t border-white/5">
              <button 
                onClick={() => setActiveSection(null)}
                className="px-6 py-3 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button className="flex items-center gap-3 px-8 py-4 bg-cyber-green text-black rounded-2xl font-black text-[10px] uppercase italic tracking-[0.2em] hover:scale-105 transition-all shadow-[0_0_25px_rgba(0,255,163,0.3)]">
                <Save size={18} />
                Sync Settings
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}