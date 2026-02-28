import React from "react";
import { TrendingUp, Activity } from "lucide-react";

interface InsightProps {
  title: string;
  value: string;
  percentage: string;
  isPositive: boolean;
}

export const InsightCard = ({ title, value, percentage, isPositive }: InsightProps) => {
  return (
    <div className="bg-surface/50 backdrop-blur-md border border-white/5 p-6 rounded-2xl hover:border-cyber-green/30 transition-all group relative overflow-hidden">
      {/* Efek Glow di Background saat Hover */}
      <div className="absolute -right-10 -top-10 w-24 h-24 bg-cyber-green/5 blur-3xl group-hover:bg-cyber-green/10 transition-all"></div>
      
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-deep-gray rounded-lg border border-white/5">
          <Activity size={20} className="text-cyber-green" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-cyber-green' : 'text-red-500'}`}>
          <TrendingUp size={14} className={isPositive ? '' : 'rotate-180'} />
          {percentage}
        </div>
      </div>

      <div>
        <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-black tracking-tight text-white">{value}</h3>
      </div>
      
      {/* Decorative Line */}
      <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-green/40 to-transparent w-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );
};