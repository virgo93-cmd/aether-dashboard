"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, Wallet, LineChart, 
  Settings, Zap, ChevronLeft, ChevronRight 
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Zap, label: "AI Signals", href: "/signals" },
  { icon: LineChart, label: "Market Explorer", href: "/explorer" }, 
  { icon: Wallet, label: "Portfolio", href: "/portfolio" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export const Sidebar = () => {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false); // State untuk kontrol lebar

  return (
    <aside 
      className={`hidden lg:flex flex-col bg-deep-gray border-r border-white/5 h-screen sticky top-0 shrink-0 transition-all duration-300 ease-in-out ${
        isCollapsed ? "w-20 p-4" : "w-64 p-6"
      }`}
    >
      {/* Header & Logo */}
      <div className={`flex items-center gap-3 mb-10 ${isCollapsed ? "justify-center" : "px-2"}`}>
        <div className="w-8 h-8 bg-cyber-green rounded flex-shrink-0 flex items-center justify-center shadow-[0_0_15px_rgba(0,255,163,0.3)]">
          <Zap className="text-black w-5 h-5 fill-current" />
        </div>
        {!isCollapsed && (
          <span className="font-black text-xl tracking-tighter italic text-white uppercase animate-in fade-in duration-500">
            AETHER
          </span>
        )}
      </div>

      {/* Toggle Button (Di tengah border kanan) */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-12 w-6 h-6 bg-surface border border-white/10 rounded-full flex items-center justify-center text-gray-400 hover:text-cyber-green hover:border-cyber-green/50 transition-all z-50 shadow-xl"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item, index) => {
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={index}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg cursor-pointer transition-all border group relative ${
                isCollapsed ? "justify-center px-0 py-3" : "px-4 py-3"
              } ${
                isActive 
                  ? "bg-cyber-green/10 text-cyber-green border-cyber-green/20 shadow-[0_0_15px_rgba(0,255,163,0.05)]" 
                  : "text-gray-400 border-transparent hover:text-white hover:bg-white/5"
              }`}
            >
              <item.icon size={20} className="flex-shrink-0" />
              
              {!isCollapsed ? (
                <span className="font-medium animate-in fade-in duration-300">{item.label}</span>
              ) : (
                /* Tooltip saat collapsed */
                <div className="absolute left-14 bg-cyber-green text-black text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase tracking-widest whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>
      
      {/* Footer / Pro Card */}
      <div className={`pt-6 border-t border-white/5 ${isCollapsed ? "flex justify-center" : ""}`}>
        <div className={`bg-surface rounded-xl border border-white/5 group hover:border-cyber-green/30 transition-all cursor-help relative overflow-hidden ${
          isCollapsed ? "p-2" : "p-4"
        }`}>
          <div className="relative z-10 text-center">
            {isCollapsed ? (
              <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse mx-auto shadow-[0_0_8px_#00FFA3]" />
            ) : (
              <div className="animate-in fade-in duration-500">
                <p className="text-[10px] text-gray-500 mb-1 font-black uppercase tracking-widest">Pro</p>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <div className="bg-cyber-green w-3/4 h-full shadow-[0_0_10px_#00FFA3]"></div>
                </div>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <div className="absolute inset-0 bg-cyber-green/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
        </div>
      </div>
    </aside>
  );
};