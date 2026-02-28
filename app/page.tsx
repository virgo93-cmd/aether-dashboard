"use client";
import React, { useState, useEffect } from "react";
import { InsightCard } from "@/components/InsightCard";
import { MarketChart } from "@/components/MarketChart";
import { MarketTable } from "@/components/MarketTable";
import { Skeleton } from "@/components/Skeleton"; // Import Skeleton kebanggaan kita

export default function Page() {
  const [isLoading, setIsLoading] = useState(true);

  // Simulasi penarikan data dari Neural Network
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // 1.5 detik loading
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-2">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight uppercase italic">Intelligence Dashboard</h1>
          <p className="text-gray-500 mt-1 font-medium italic">
            {isLoading ? "Synchronizing Neural Nodes..." : "Neural Network Active & Syncing Assets..."}
          </p>
        </div>
        <div className="flex gap-2">
          <div className={`h-2 w-2 rounded-full ${isLoading ? 'bg-orange-500' : 'bg-cyber-green'} animate-pulse shadow-[0_0_10px_currentColor]`} />
          <span className={`text-[10px] ${isLoading ? 'text-orange-500' : 'text-cyber-green'} font-black uppercase tracking-widest transition-colors`}>
            {isLoading ? "Connecting" : "Live Network"}
          </span>
        </div>
      </div>

      {/* 2. Stat Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          // Tampilkan 3 Skeleton Card saat loading
          <>
            <Skeleton className="h-[140px] w-full" />
            <Skeleton className="h-[140px] w-full" />
            <Skeleton className="h-[140px] w-full" />
          </>
        ) : (
          <>
            <InsightCard title="Total Portfolio Value" value="$128,430.20" percentage="+12.5%" isPositive={true} />
            <InsightCard title="AI Win Rate" value="84.2%" percentage="+2.1%" isPositive={true} />
            <InsightCard title="Daily PnL" value="-$1,240.50" percentage="-0.8%" isPositive={false} />
          </>
        )}
      </div>

      {/* 3. Grid Container untuk Chart & Table */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Market Chart Container */}
        <div className="xl:col-span-2 bg-surface border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl hover:border-white/10 transition-all duration-500">
          <div className="p-6 border-b border-white/5 bg-white/[0.01] flex justify-between items-center">
            <h3 className="text-sm font-black text-white uppercase tracking-widest italic">Neural Market Analysis</h3>
            <div className="flex gap-2">
              <span className="px-2 py-1 bg-cyber-green/10 text-cyber-green text-[10px] font-black rounded border border-cyber-green/20 uppercase italic">BTC/USDT</span>
            </div>
          </div>
          <div className="p-4">
            {isLoading ? (
              <Skeleton className="h-[350px] w-full rounded-2xl" />
            ) : (
              <MarketChart />
            )}
          </div>
        </div>

        {/* Market Table Container */}
        <div className="xl:col-span-1 h-full">
          {isLoading ? (
            <Skeleton className="h-full min-h-[450px] w-full" />
          ) : (
            <div className="h-full flex flex-col animate-in fade-in duration-700">
              <MarketTable />
            </div>
          )}
        </div>

      </div>

      {/* 4. Footer Dashboard */}
      <div className="pt-4 border-t border-white/5 text-center md:text-left">
        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-[0.3em]">
          &copy; 2026 Aether Intelligence &bull; Secured by Neural Encryption
        </p>
      </div>
    </div>
  );
}