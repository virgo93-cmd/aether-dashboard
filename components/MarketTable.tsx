"use client";
import React from "react";
import { marketData } from "@/data/market-data";

export const MarketTable = () => {
  return (
    <div className="bg-surface border border-white/5 rounded-3xl overflow-hidden shadow-xl flex flex-col h-full hover:border-white/10 transition-all duration-300">
      <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.01]">
        <h3 className="text-sm font-black text-white uppercase tracking-widest italic">AI Market Sentiment</h3>
        <div className="flex gap-1">
          <div className="w-1 h-1 rounded-full bg-cyber-green animate-ping" />
        </div>
      </div>
      
      {/* Container dengan overflow-x-auto untuk handle layar kecil */}
      <div className="overflow-x-auto scrollbar-hide">
        <table className="w-full text-left border-collapse min-w-[500px]">
          <thead>
            <tr className="text-gray-500 text-[10px] uppercase tracking-[0.2em] border-b border-white/5 bg-white/[0.01]">
              <th className="px-6 py-4 font-black">Asset</th>
              <th className="px-6 py-4 font-black">Price</th>
              <th className="px-6 py-4 font-black">24h Change</th>
              <th className="px-6 py-4 font-black text-center">AI Signal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {marketData.map((coin) => (
              <tr key={coin.id} className="hover:bg-white/[0.03] transition-all group cursor-default">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-deep-gray border border-white/10 flex items-center justify-center font-black text-[10px] text-cyber-green group-hover:border-cyber-green/50 transition-colors">
                      {coin.symbol}
                    </div>
                    <div>
                      <p className="text-sm font-black text-white">{coin.name}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">{coin.symbol}/USDT</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 font-mono text-sm text-white font-bold">{coin.price}</td>
                <td className={`px-6 py-5 text-sm font-black ${coin.change.startsWith('+') ? 'text-cyber-green' : 'text-red-500'}`}>
                  {coin.change}
                </td>
                <td className="px-6 py-5 text-center">
                  <span className={`inline-block px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-all ${
                    coin.status === 'Bullish' ? 'bg-cyber-green/10 text-cyber-green border-cyber-green/20 shadow-[0_0_10px_rgba(0,255,163,0.1)]' : 
                    coin.status === 'Bearish' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 
                    'bg-gray-500/10 text-gray-500 border-gray-500/20'
                  }`}>
                    {coin.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer tambahan biar makin pro */}
      <div className="p-4 mt-auto border-t border-white/5 text-center">
        <button className="text-[10px] font-black text-gray-500 hover:text-white uppercase tracking-widest transition-colors">
          View All Intelligence Data
        </button>
      </div>
    </div>
  );
};