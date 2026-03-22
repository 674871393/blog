"use client";

import React from "react";

export default function SearchTrigger() {
  const handleClick = () => {
    window.dispatchEvent(new Event("open-cmdk"));
  };

  return (
    <div 
      onClick={handleClick}
      className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded bg-muted/50 border border-border/10 text-muted-foreground/30 text-[10px] font-mono cursor-pointer hover:bg-muted transition-colors opacity-60 hover:opacity-100"
    >
      <span>⌘</span>
      <span>K</span>
    </div>
  );
}
