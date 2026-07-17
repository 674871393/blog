"use client";

import React, { useState } from "react";

/**
 * Animated SVG Signature of "Zayne" that draws itself gracefully on mount
 * and replays the drawing animation on hover.
 */
interface SignatureProps {
  className?: string;
  width?: string | number;
  height?: string | number;
}

export default function Signature({ 
  className = "text-black dark:text-zinc-100", 
  width = "160", 
  height = "70" 
}: SignatureProps) {
  const [key, setKey] = useState(0);

  const handleMouseEnter = () => {
    setKey((prev) => prev + 1);
  };

  return (
    <div 
      className="relative inline-block select-none cursor-pointer" 
      onMouseEnter={handleMouseEnter}
      title="Zayne's Signature"
    >
      <svg
        key={key}
        width={width}
        height={height}
        viewBox="0 0 170 75"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`${className} transition-colors duration-300`}
      >
        <style>{`
          .sig-path {
            stroke-dasharray: 500;
            stroke-dashoffset: 500;
            animation: draw 1.6s cubic-bezier(0.42, 0, 0.58, 1) forwards;
          }
          .sig-line {
            stroke-dasharray: 200;
            stroke-dashoffset: 200;
            animation: draw 0.8s cubic-bezier(0.3, 0, 0.1, 1) forwards;
            animation-delay: 1.1s;
          }
          @keyframes draw {
            to {
              stroke-dashoffset: 0;
            }
          }
        `}</style>

        {/* "Zayne" cursive name stroke */}
        <path
          className="sig-path"
          d="M 22,38 C 17,20 45,16 40,32 C 35,48 14,54 30,57 C 46,60 56,42 60,36 C 64,30 75,36 71,47 C 67,58 59,72 65,72 C 71,72 77,48 80,41 C 83,34 88,38 90,45 C 92,52 93,52 97,45 C 101,38 105,40 107,45 C 109,50 112,50 116,43 C 120,36 128,40 126,47 C 124,54 133,48 145,43"
        />

        {/* Underscore signature flourish */}
        <path
          className="sig-line"
          d="M 26,59 C 62,56 102,53 148,49"
        />
      </svg>
    </div>
  );
}
