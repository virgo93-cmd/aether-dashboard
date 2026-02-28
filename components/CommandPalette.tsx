"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Zap, LayoutDashboard, Wallet, Settings, X } from "lucide-react";
import { useRouter } from "next/navigation";

const quickActions = [
  { icon: LayoutDashboard, label: "Go to Dashboard", href: "/" },
  { icon: Zap, label: "View AI Signals", href: "/signals" },
  { icon: Wallet, label: "Open Portfolio", href: "/portfolio" },
  { icon: Settings, label: "System Settings", href: "/settings" },
];

export const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  // Shortcut Listener: Ctrl+K atau Cmd+K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const navigateTo = (href: string) => {
    router.push(href);
    setIsOpen(false);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[200] cursor-pointer"
          />

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-xl bg-surface border border-white/10 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] z-[201] overflow-hidden"
          >
            <div className="p-6 border-b border-white/5 flex items-center gap-4">
              <Search className="text-cyber-green" size={20} />
              <input
                autoFocus
                type="text"
                placeholder="Search commands or assets..."
                className="w-full bg-transparent border-none outline-none text-white text-lg font-medium placeholder:text-gray-600"
              />
              <div className="flex gap-1">
                <kbd className="px-2 py-1 bg-white/5 border border-white/10 rounded text-[10px] text-gray-400 font-mono">ESC</kbd>
              </div>
            </div>

            <div className="p-4 space-y-2">
              <p className="px-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4">Quick Navigation</p>
              {quickActions.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => navigateTo(item.href)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-2xl hover:bg-white/5 group transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-deep-gray flex items-center justify-center text-gray-500 group-hover:text-cyber-green transition-colors">
                      <item.icon size={18} />
                    </div>
                    <span className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors">{item.label}</span>
                  </div>
                  <span className="text-[10px] font-black text-gray-700 group-hover:text-cyber-green opacity-0 group-hover:opacity-100 transition-all uppercase italic">Execute →</span>
                </button>
              ))}
            </div>

            <div className="p-4 bg-deep-gray/30 border-t border-white/5 text-center">
              <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">Aether Neural Search Engine v1.0</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};