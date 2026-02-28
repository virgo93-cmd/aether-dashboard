"use client";
import React from "react";
import { motion } from "framer-motion";
import { Zap, Target, ShieldCheck, TrendingUp, TrendingDown, Activity } from "lucide-react";

const signals = [
  { id: 1, pair: "BTC/USDT", type: "LONG", entry: "$64,100", target: "$66,500", confidence: "92%", status: "Active", time: "2m ago" },
  { id: 2, pair: "ETH/USDT", type: "SHORT", entry: "$3,420", target: "$3,200", confidence: "85%", status: "Pending", time: "15m ago" },
  { id: 3, pair: "SOL/USDT", type: "LONG", entry: "$142.50", target: "$155.00", confidence: "78%", status: "Active", time: "1h ago" },
];

export default function SignalsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">Neural Signals</h1>
          <p className="text-gray-500 mt-1 font-medium">Real-time neural network analysis for top tier assets.</p>
        </div>
        <div className="flex items-center gap-2 bg-cyber-green/5 border border-cyber-green/20 px-4 py-2 rounded-xl">
          <Activity size={16} className="text-cyber-green animate-pulse" />
          <span className="text-[10px] font-black text-cyber-green uppercase tracking-widest">Scanning Markets...</span>
        </div>
      </div>

      {/* Signals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {signals.map((sig, index) => (
          <motion.div 
            key={sig.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, borderColor: 'rgba(0, 255, 163, 0.3)' }}
            className="bg-surface border border-white/5 p-6 rounded-3xl relative overflow-hidden group transition-all duration-300 shadow-xl"
          >
            {/* Background Glow Effect */}
            <div className={`absolute -top-24 -right-24 w-48 h-48 blur-[80px] opacity-10 transition-opacity group-hover:opacity-20 ${
              sig.type === 'LONG' ? 'bg-cyber-green' : 'bg-red-500'
            }`} />

            {/* Top Info Bar */}
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-deep-gray border border-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                {sig.type === 'LONG' ? (
                  <TrendingUp size={24} className="text-cyber-green" />
                ) : (
                  <TrendingDown size={24} className="text-red-500" />
                )}
              </div>
              <div className="text-right">
                <span className={`text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-tighter border ${
                  sig.status === 'Active' ? 'bg-cyber-green/10 text-cyber-green border-cyber-green/20' : 'bg-white/5 text-gray-400 border-white/5'
                }`}>
                  {sig.status}
                </span>
                <p className="text-[10px] text-gray-600 mt-2 font-bold uppercase tracking-widest">{sig.time}</p>
              </div>
            </div>

            {/* Asset Info */}
            <div className="mb-6 relative z-10">
              <h3 className="text-2xl font-black text-white italic tracking-tighter group-hover:text-cyber-green transition-colors">{sig.pair}</h3>
              <div className="flex items-center gap-2 mt-1">
                <ShieldCheck size={12} className="text-cyber-green" />
                <p className="text-xs text-gray-500 font-mono font-bold tracking-tighter uppercase">Confidence: {sig.confidence}</p>
              </div>
            </div>

            {/* Price Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
              <div className="bg-deep-gray/50 p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                <p className="text-[9px] text-gray-500 uppercase font-black tracking-widest mb-1">Entry Price</p>
                <p className="text-white font-mono font-bold text-lg">{sig.entry}</p>
              </div>
              <div className="bg-deep-gray/50 p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                <p className="text-[9px] text-gray-500 uppercase font-black tracking-widest mb-1">Target Profit</p>
                <p className="text-cyber-green font-mono font-bold text-lg">{sig.target}</p>
              </div>
            </div>

            {/* Action Button */}
            <button className={`w-full py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 group/btn transition-all uppercase italic tracking-widest shadow-lg ${
               sig.type === 'LONG' 
               ? 'bg-cyber-green text-black hover:bg-white' 
               : 'bg-white/5 text-white hover:bg-red-500 hover:text-white'
            }`}>
              <Target size={16} className="group-hover/btn:scale-125 transition-transform" />
              Execute {sig.type} Order
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}