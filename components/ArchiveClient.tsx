"use client";

import { useState } from "react";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

interface Post {
  slug: string;
  title: string;
  date: string;
  tag: string;
  readingTime: number;
}

interface Props {
  postsByYear: Record<string, Post[]>;
  sortedYears: string[];
}

export default function ArchiveClient({ postsByYear, sortedYears }: Props) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  // 提取所有不重复的标签
  const allTags = Array.from(
    new Set(Object.values(postsByYear).flat().map(p => p.tag).filter(Boolean))
  ) as string[];

  const fadeIn = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  return (
    <motion.div 
      initial="initial"
      animate="animate"
      className="space-y-12 pb-24 sm:pb-32"
    >
      <motion.h1 
        variants={fadeIn}
        className="text-4xl font-bold tracking-tight mb-8 text-wrap-balance"
      >
        文章
      </motion.h1>

      {/* 标签过滤器 */}
      <motion.div variants={fadeIn} className="flex flex-wrap gap-x-6 gap-y-3 mb-16">
        <button 
          onClick={() => setActiveTag(null)}
          className={`text-sm font-medium transition-colors border-none p-0 ${!activeTag ? 'text-primary' : 'text-muted-foreground/40 hover:text-foreground'}`}
        >
          All
        </button>
        {allTags.map(tag => (
          <button 
            key={tag}
            onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            className={`text-sm font-medium transition-colors border-none p-0 ${activeTag === tag ? 'text-primary' : 'text-muted-foreground/40 hover:text-foreground'}`}
          >
            #{tag}
          </button>
        ))}
      </motion.div>

      <motion.div variants={stagger} className="space-y-24">
        {sortedYears.map((year: string) => {
          const filteredPosts = postsByYear[year].filter(p => !activeTag || p.tag === activeTag);
          if (filteredPosts.length === 0) return null;

          return (
            <motion.div 
              layout
              key={year} 
              className="relative transition-all duration-500 hover:opacity-100"
            >
              <div className="year-header select-none">{year}</div>
              <div className="space-y-4 relative z-10">
                <AnimatePresence mode="popLayout">
                  {filteredPosts.map((post: Post) => (
                    <motion.div
                      layout
                      key={post.slug}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <Link 
                        href={`/blog/${post.slug}`}
                        className="post-item group flex items-baseline justify-between no-underline border-none"
                      >
                        <div className="flex flex-col gap-1 flex-1">
                          <span className="post-link transition-all duration-300">
                            {post.title}
                          </span>
                          <div className="flex items-center gap-3 text-[12px] text-muted-foreground/50 font-mono tracking-tighter uppercase">
                             <span className="tabular-nums">{format(parseISO(post.date), "MMM dd")}</span>
                             <span className="opacity-20">|</span>
                             <span className="tabular-nums">{post.readingTime} min</span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
