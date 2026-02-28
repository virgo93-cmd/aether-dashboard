"use client";
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { portfolioAssets } from "@/data/portfolio-data";

export const AllocationChart = () => {
  return (
    <div className="h-[300px] w-full relative flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip
            contentStyle={{
              backgroundColor: "#161B1E",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              fontSize: "12px",
              color: "#fff",
            }}
            itemStyle={{ color: "#fff" }}
          />
          <Pie
            data={portfolioAssets}
            cx="50%"
            cy="50%"
            innerRadius={80} // Bikin lubang di tengah (Donut)
            outerRadius={100}
            paddingAngle={8}
            dataKey="allocation"
            stroke="none"
          >
            {portfolioAssets.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.color} 
                className="hover:opacity-80 transition-opacity cursor-pointer"
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Label di tengah Donut Chart */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Net Worth</p>
        <p className="text-xl font-black text-white italic">$128K</p>
      </div>
    </div>
  );
};