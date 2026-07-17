"use client";

import React from "react";
import { Search } from "lucide-react";

export default function SearchTrigger() {
  const handleClick = () => {
    window.dispatchEvent(new Event("open-cmdk"));
  };

  return (
    <button 
      onClick={handleClick}
      className="h-9 w-9 flex items-center justify-center text-muted-foreground hover:text-foreground opacity-75 hover:opacity-100 transition-all border-none cursor-pointer bg-transparent"
      aria-label="Search"
    >
      <Search size={16} />
    </button>
  );
}
