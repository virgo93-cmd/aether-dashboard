"use client";
import React, { useState } from "react";
import { marketData } from "@/data/market-data";
import { Search, Filter, ArrowUpRight, ArrowDownRight, Globe, Zap, Layers, Coins } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { name: "All Assets", icon: Globe },
  { name: "Layer 1", icon: Layers },
  { name: "DeFi", icon: Zap },
  { name: "Memes", icon: Coins },
];

export default function ExplorerPage() {
  const [activeTab, setActiveTab] = useState("All Assets");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter Logic (Dummy filter berdasarkan search)
  const filteredData = marketData.filter(coin => 
    coin.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-2">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">Market Explorer</h1>
          <p className="text-gray-500 mt-1 font-medium italic">Tracking 2,400+ assets with AI Neural sentiment.</p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyber-green transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="Filter assets..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-surface border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-cyber-green/30 w-full md:w-64 transition-all text-white font-medium"
            />
          </div>
          <button className="p-2.5 bg-surface border border-white/5 rounded-xl text-gray-400 hover:text-white hover:border-white/20 transition-all shadow-lg">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2">
        {[
          { label: 'Market Cap', val: '$2.4T', color: 'text-white' },
          { label: '24h Volume', val: '$84B', color: 'text-cyber-green' },
          { label: 'Dominance', val: '52.1%', color: 'text-white' },
          { label: 'Fear & Greed', val: '74 (Greed)', color: 'text-orange-400' }
        ].map((stat, i) => (
          <div key={i} className="bg-surface/30 border border-white/5 p-4 rounded-2xl hover:border-white/10 transition-colors group">
            <p className="text-[10px] text-gray-600 uppercase font-black tracking-[0.2em] mb-1 group-hover:text-gray-400 transition-colors">{stat.label}</p>
            <p className={`text-lg font-bold tracking-tight font-mono ${stat.color}`}>{stat.val}</p>
          </div>
        ))}
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide px-2">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setActiveTab(cat.name)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] transition-all whitespace-nowrap border ${
              activeTab === cat.name 
                ? "bg-cyber-green text-black border-cyber-green shadow-[0_0_20px_rgba(0,255,163,0.2)]" 
                : "bg-surface text-gray-500 border-white/5 hover:text-white hover:border-white/20"
            }`}
          >
            <cat.icon size={14} />
            {cat.name}
          </button>
        ))}
      </div>

      {/* Main Table */}
      <div className="bg-surface border border-white/5 rounded-[32px] overflow-hidden shadow-2xl mx-2">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-white/[0.02] text-gray-500 text-[10px] uppercase tracking-[0.2em] border-b border-white/5">
                <th className="px-8 py-5 font-black">Rank</th>
                <th className="px-8 py-5 font-black">Asset</th>
                <th className="px-8 py-5 font-black text-right">Price</th>
                <th className="px-8 py-5 font-black text-right">24h Change</th>
                <th className="px-8 py-5 font-black text-center">Market Sentiment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence mode="popLayout">
                {filteredData.map((coin, index) => (
                  <motion.tr 
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key={coin.id} 
                    className="hover:bg-white/[0.03] transition-all group cursor-pointer"
                  >
                    <td className="px-8 py-6 text-gray-600 font-mono text-xs italic">#0{index + 1}</td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-deep-gray border border-white/10 flex items-center justify-center font-black text-xs text-cyber-green group-hover:border-cyber-green/50 transition-all shadow-inner">
                          {coin.symbol}
                        </div>
                        <div>
                          <p className="text-sm font-black text-white group-hover:text-cyber-green transition-colors uppercase italic">{coin.name}</p>
                          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{coin.symbol} / USDT</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right font-mono text-sm text-white font-bold">{coin.price}</td>
                    <td className="px-8 py-6 text-right">
                      <div className={`flex items-center justify-end gap-1 text-sm font-black font-mono ${coin.change.startsWith('+') ? 'text-cyber-green' : 'text-red-500'}`}>
                        {coin.change.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        {coin.change}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                       <div className={`inline-block px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                        coin.status === 'Bullish' 
                          ? 'bg-cyber-green text-black border-transparent shadow-[0_0_15px_rgba(0,255,163,0.3)]' 
                          : coin.status === 'Bearish' 
                          ? 'bg-red-500/10 text-red-500 border-red-500/20' 
                          : 'bg-gray-500/10 text-gray-500 border-gray-500/20'
                      }`}>
                        {coin.status}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}