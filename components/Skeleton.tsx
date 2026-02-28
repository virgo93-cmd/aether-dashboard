"use client";
import React from "react";

export const Skeleton = ({ className }: { className?: string }) => {
  return (
    <div 
      className={`relative overflow-hidden bg-white/[0.03] border border-white/5 rounded-2xl ${className}`}
    >
      {/* Layer Animasi Shimmer: 
        Memanggil 'animate-shimmer' yang sudah kita daftarkan di globals.css tadi.
      */}
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      
      {/* Inner Glow halus biar terkesan bervolume */}
      <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]" />
    </div>
  );
};