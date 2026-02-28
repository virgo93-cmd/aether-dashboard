"use client";
import React from "react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

const data = [
  { name: "01:00", value: 4000 },
  { name: "04:00", value: 3000 },
  { name: "08:00", value: 5000 },
  { name: "12:00", value: 2780 },
  { name: "16:00", value: 1890 },
  { name: "20:00", value: 6390 },
  { name: "23:59", value: 5490 },
];

export const MarketChart = () => {
  return (
    <div className="w-full h-full p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white tracking-tight">Market Analysis (BTC/USDT)</h3>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-cyber-green/10 text-cyber-green text-xs rounded-full border border-cyber-green/20">Live Updates</span>
        </div>
      </div>
      
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00FFA3" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00FFA3" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{fill: '#4B5563', fontSize: 12}}
              dy={10}
            />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ backgroundColor: '#121417', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
              itemStyle={{ color: '#00FFA3' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#00FFA3" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorValue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};