"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

export default function TOC({ content }: { content: string }) {
  const [headings, setHeadings] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    // 用于匹配 Markdown 标题 (h2, h3) 的基础正则表达式
    const matches = content.match(/^##\s+.+$|^###\s+.+$/gm);
    if (matches) {
      const items = matches.map((m) => {
        const level = m.startsWith("###") ? 3 : 2;
        const text = m.replace(/^#+\s+/, "");
        const id = text
          .toLowerCase()
          .trim()
          .replace(/\s+/g, "-")
          .replace(/[().,]/g, ""); // 移除基础标点符号
        return { id, text, level };
      });
      setHeadings(items);
    }
  }, [content]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "0% 0% -80% 0%" }
    );

    const elements = document.querySelectorAll("h2, h3");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <div className="hidden lg:block fixed left-[calc(50%+24rem)] top-32 w-64 max-h-[calc(100vh-16rem)] overflow-y-auto pr-4 scrollbar-hide">
      <nav className="space-y-4">
        <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground/30 mb-6 font-bold">
          目录
        </h3>
        <ul className="space-y-3">
          {headings.map((item, index) => (
            <li 
              key={`${item.id}-${index}`} 
              style={{ paddingLeft: `${(item.level - 2) * 1.5}rem` }}
              className="group"
            >
              <a
                href={`#${item.id}`}
                className={`text-[12px] transition-all duration-300 border-none no-underline block leading-relaxed ${
                  activeId === item.id 
                    ? "text-primary font-bold opacity-100" 
                    : "text-muted-foreground/40 hover:text-foreground hover:opacity-100"
                }`}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
