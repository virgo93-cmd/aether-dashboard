"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, LayoutDashboard, Wallet, LineChart, Settings, Zap } from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Zap, label: "AI Signals", href: "/signals" },
  { icon: LineChart, label: "Market Explorer", href: "/explorer" }, 
  { icon: Wallet, label: "Portfolio", href: "/portfolio" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileSidebar = ({ isOpen, onClose }: MobileSidebarProps) => {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay Gelap di belakang Sidebar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
          />

          {/* Sidebar Panel */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-[280px] bg-deep-gray border-r border-white/5 z-[70] p-6 lg:hidden flex flex-col"
          >
            {/* Header Sidebar Mobile */}
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-cyber-green rounded flex items-center justify-center">
                  <Zap className="text-black w-5 h-5 fill-current" />
                </div>
                <span className="font-black text-xl tracking-tighter italic text-white uppercase">AETHER</span>
              </div>
              <button onClick={onClose} className="p-2 text-gray-500 hover:text-white">
                <X size={24} />
              </button>
            </div>

            {/* Menu Links */}
            <nav className="flex-1 space-y-2">
              {menuItems.map((item, index) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={onClose} // Tutup sidebar otomatis saat link diklik
                    className={`flex items-center gap-3 px-4 py-4 rounded-xl border transition-all ${
                      isActive 
                        ? "bg-cyber-green/10 text-cyber-green border-cyber-green/20" 
                        : "text-gray-400 border-transparent"
                    }`}
                  >
                    <item.icon size={20} />
                    <span className="font-bold">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Footer Sidebar Mobile */}
            <div className="pt-6 border-t border-white/5">
              <div className="bg-surface p-4 rounded-2xl border border-white/5">
                <p className="text-[10px] text-gray-500 mb-1 font-black uppercase tracking-widest">Aether Pro</p>
                <p className="text-sm font-bold text-white mb-3">AI Neural Active</p>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <div className="bg-cyber-green w-3/4 h-full shadow-[0_0_10px_#00FFA3]"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};