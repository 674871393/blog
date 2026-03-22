"use client";

import { motion } from "framer-motion";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      transition={{ 
        duration: 0.8, 
        ease: [0.19, 1, 0.22, 1], // Custom Ease-Out Quint for premium feel
      }}
      className="flex flex-col flex-1"
    >
      {children}
    </motion.div>
  );
}
