"use client";

import React from "react";

export default function BackgroundDecor() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
      {/* Subtle Dot Matrix Pattern */}
      <svg className="absolute top-0 left-0 w-full h-full opacity-[0.15] dark:opacity-[0.25]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" className="fill-foreground/20" />
          </pattern>
          <linearGradient id="fade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="mask">
            <rect width="100%" height="100%" fill="url(#fade)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" mask="url(#mask)" />
      </svg>
      
      {/* Sparse Horizontal Grain Lines */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
        style={{ 
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 48px, currentColor 48px, currentColor 49px)`,
          maskImage: `linear-gradient(to bottom, black, transparent)`
        }} 
      />
    </div>
  );
}
