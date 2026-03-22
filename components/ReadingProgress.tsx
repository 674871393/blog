"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ReadingProgress() {
  // 页面顶部的阅读进度条，基于 Framer Motion 实现平滑滚动联动
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-primary z-100 origin-left"
      style={{ scaleX }}
    />
  );
}
