"use client";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Search, Bell, User, Menu, X, Zap, ChevronDown, Activity } from "lucide-react";
import { ConnectModal } from "@/components/ConnectModal";
import { MobileSidebar } from "@/components/MobileSidebar";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false); // State Notifikasi
  const pathname = usePathname();

  const getPageTitle = () => {
    if (pathname === "/") return "Neural Overview";
    const title = pathname.split("/")[1];
    return title.charAt(0).toUpperCase() + title.slice(1);
  };

  const notifications = [
    { id: 1, title: "BTC Breakout", time: "2m ago", type: "signal" },
    { id: 2, title: "API Connected", time: "1h ago", type: "system" },
  ];

  return (
    <>
      <header className="flex items-center justify-between mb-10 px-2 gap-4 relative z-[100]">
        {/* Left: Menu & Title */}
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-3 bg-surface border border-white/5 rounded-2xl text-gray-400 hover:text-cyber-green transition-all active:scale-95"
          >
            <Menu size={20} />
          </button>
          
          <div className="hidden sm:block">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="w-1.5 h-1.5 bg-cyber-green rounded-full animate-pulse shadow-[0_0_8px_#00FFA3]"></span>
              <h2 className="text-[9px] font-black text-gray-500 uppercase tracking-[0.3em]">Node: Mainnet-01</h2>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic leading-none">{getPageTitle()}</h1>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3 md:gap-5 flex-1 justify-end">
          
          {/* Enhanced Search Input */}
          <div className="relative group hidden lg:block overflow-hidden">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-cyber-green transition-colors z-10" size={14} />
            <input 
              type="text" 
              placeholder="Press Ctrl+K to search..." 
              readOnly
              className="bg-surface/50 border border-white/5 rounded-2xl py-3 pl-11 pr-4 text-[11px] focus:outline-none focus:border-cyber-green/30 w-56 transition-all text-white font-medium cursor-pointer hover:bg-surface italic"
            />
          </div>

          {/* Notification System */}
          <div className="relative">
            <button 
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className={`p-3 rounded-2xl border transition-all relative active:scale-95 ${
                isNotifOpen ? "bg-cyber-green text-black border-cyber-green" : "bg-surface border-white/5 text-gray-400 hover:text-white"
              }`}
            >
              <Bell size={18} />
              <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-surface animate-bounce"></span>
            </button>

            {/* Dropdown Notif */}
            <AnimatePresence>
              {isNotifOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute right-0 mt-4 w-72 bg-surface border border-white/10 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden"
                >
                  <div className="p-5 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                    <p className="text-[10px] font-black uppercase tracking-widest text-white">Alerts Center</p>
                    <span className="text-[9px] font-bold text-cyber-green uppercase tracking-tighter cursor-pointer hover:underline">Clear all</span>
                  </div>
                  <div className="p-2">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-4 hover:bg-white/[0.03] rounded-2xl transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-deep-gray border border-white/5 flex items-center justify-center text-cyber-green">
                            {n.type === 'signal' ? <Zap size={14} className="fill-cyber-green" /> : <Activity size={14} />}
                          </div>
                          <div className="flex-1">
                            <p className="text-[11px] font-black text-white uppercase italic tracking-tight">{n.title}</p>
                            <p className="text-[9px] text-gray-600 font-bold uppercase">{n.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile Area */}
          <div 
            onClick={() => setIsModalOpen(true)} 
            className="flex items-center gap-3 pl-5 border-l border-white/5 cursor-pointer group select-none"
          >
            <div className="text-right hidden md:block">
              <p className="text-xs font-black text-white group-hover:text-cyber-green transition-colors uppercase italic leading-none mb-1">Febry_Aether</p>
              <div className="flex items-center justify-end gap-1.5">
                <div className="w-1 h-1 bg-cyber-green rounded-full shadow-[0_0_5px_#00FFA3]"></div>
                <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Whale Elite</p>
              </div>
            </div>
            
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyber-green/20 to-blue-500/20 p-[1px] group-hover:shadow-[0_0_20px_#00FFA322] transition-all relative">
              <div className="w-full h-full rounded-2xl bg-deep-gray flex items-center justify-center border border-white/10 group-hover:border-cyber-green/30">
                <User size={18} className="text-white group-hover:scale-110 transition-transform" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-surface border border-white/10 rounded-lg flex items-center justify-center">
                 <ChevronDown size={10} className="text-gray-500" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Modals & Sidebar Mobile */}
      <ConnectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <MobileSidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
};