"use client";
import React from "react";
import { Wallet, ArrowUpRight, PieChart as PieIcon, ShieldCheck, Zap } from "lucide-react";
import { AllocationChart } from "@/components/AllocationChart";
import { portfolioAssets } from "@/data/portfolio-data";
import { motion } from "framer-motion";

export default function PortfolioPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 px-2">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">Neural Assets</h1>
          <p className="text-gray-500 mt-1 font-medium italic">Managed assets and AI-optimized distribution.</p>
        </div>
        <div className="bg-cyber-green/5 border border-cyber-green/20 px-6 py-3 rounded-2xl flex flex-col items-end">
          <p className="text-[10px] text-cyber-green font-black uppercase tracking-[0.2em] mb-1">Total Net Worth</p>
          <p className="text-2xl font-black text-white italic tracking-tighter">$128,430.20</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Kolom Kiri: Asset List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em] px-2">Asset Breakdown</h2>
          {portfolioAssets.map((asset, index) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              key={asset.symbol} 
              className="bg-surface border border-white/5 p-5 rounded-[2rem] flex items-center justify-between group hover:border-white/20 hover:bg-white/[0.02] transition-all duration-300 shadow-xl"
            >
              <div className="flex items-center gap-5">
                <div 
                  className="w-14 h-14 rounded-2xl bg-deep-gray flex items-center justify-center font-black text-xs border border-white/5 transition-transform group-hover:scale-110"
                  style={{ color: asset.color, boxShadow: `inset 0 0 10px ${asset.color}20` }}
                >
                  {asset.symbol}
                </div>
                <div>
                  <h3 className="font-black text-white text-lg tracking-tight group-hover:text-cyber-green transition-colors">{asset.name}</h3>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-gray-500 font-mono font-bold">{asset.balance} {asset.symbol}</p>
                    <span className="w-1 h-1 bg-gray-800 rounded-full" />
                    <p className="text-[10px] text-gray-600 font-black uppercase tracking-tighter">{asset.allocation}% Weight</p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-white font-mono text-lg tracking-tighter">{asset.value}</p>
                <div className="flex items-center justify-end gap-1 text-cyber-green">
                  <ArrowUpRight size={12} />
                  <p className="text-[10px] font-black uppercase italic tracking-widest">Active</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Kolom Kanan: Summary & Chart */}
        <div className="space-y-6">
          <h2 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em] px-2 text-center lg:text-left">Distribution</h2>
          
          {/* Card Visualisasi */}
          <div className="bg-surface border border-white/5 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col items-center">
            <div className="relative z-10 w-full">
              <AllocationChart />
            </div>
            
            <div className="mt-8 space-y-4 w-full relative z-10">
              <div className="flex items-center gap-3 p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                <ShieldCheck className="text-cyber-green" size={20} />
                <div>
                  <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest leading-none mb-1">Risk Profile</p>
                  <p className="text-xs font-bold text-white uppercase italic">Neural Balanced</p>
                </div>
              </div>
              
              <div className="p-6 bg-gradient-to-br from-cyber-green/20 to-transparent border border-cyber-green/20 rounded-3xl group">
                <h3 className="text-sm font-black text-white mb-2 flex items-center gap-2 italic uppercase">
                  <Zap size={14} className="fill-cyber-green text-cyber-green" />
                  AI Optimization
                </h3>
                <p className="text-[11px] text-gray-400 mb-6 leading-relaxed font-medium">
                  Maintaining 62% exposure in BTC to hedge against market volatility. Strategy is 98% synchronized.
                </p>
                <button className="w-full py-4 bg-cyber-green text-black rounded-2xl font-black text-[10px] hover:bg-white transition-all uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(0,255,163,0.3)]">
                  Execute Rebalance
                </button>
              </div>
            </div>

            {/* Background Glow Decor */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyber-green/5 blur-[80px]" />
          </div>
        </div>
      </div>
    </div>
  );
}