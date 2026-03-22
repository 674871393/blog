"use client";

import Link from "next/link";
import { format, parseISO } from "date-fns";
import { motion } from "framer-motion";

interface Post {
  slug: string;
  title: string;
  date: string;
  tag: string;
  description?: string;
  readingTime: number;
}

interface Props {
  latestPosts: Post[];
  postsByYear: Record<string, Post[]>;
  sortedYears: string[];
  totalCount: number;
}

export default function HomeClient({ latestPosts, postsByYear, sortedYears, totalCount }: Props) {
  const fadeIn = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  return (
    <motion.div 
      initial="initial"
      animate="animate"
      className="space-y-20 pb-24 sm:pb-32"
    >
      {/* 个人简介 - 高级感 Antfu 风格 */}
      <motion.section variants={stagger} className="mb-24">
        <motion.h1 
          variants={fadeIn}
          className="text-4xl font-bold tracking-tight text-foreground mb-8 text-wrap-balance"
        >
          DECODER
        </motion.h1>
        
        <motion.div 
          variants={fadeIn}
          className="prose prose-zinc dark:prose-invert leading-relaxed text-wrap-pretty text-[1rem]"
        >
          <p>
            全栈工程师 / 开源爱好者 / 极简主义设计追随者。
          </p>
          <p>
            专注于构建**高性能 Web 应用**与**数字化排版美学**。这里是我记录技术思考、工程实践与生活感悟的数字花园。
          </p>
          <p className="text-muted-foreground text-sm">
            目前致力于探索现代 Web 架构的最优实践，并持续为开源社区贡献代码。
          </p>
        </motion.div>

        <motion.div variants={fadeIn} className="flex gap-6 mt-12 items-center">
           <a href="https://github.com" target="_blank" className="text-primary hover:opacity-70 transition-opacity border-none flex items-center gap-1.5 font-medium">
             github
           </a>
           <a href="https://twitter.com" target="_blank" className="text-primary hover:opacity-70 transition-opacity border-none flex items-center gap-1.5 font-medium">
             twitter
           </a>
           <div className="h-3 w-px bg-border/40 mx-2"></div>
           <Link href="/about" className="nav-link border-none opacity-80 hover:opacity-100 italic">
             more about me…
           </Link>
        </motion.div>
      </motion.section>

      {/* Timeline Section */}
      <motion.section variants={stagger} className="space-y-24">
        {sortedYears.map((year: string) => (
          <div key={year} className="relative transition-all duration-500 hover:opacity-100">
            <div className="year-header select-none">{year}</div>
            <div className="space-y-4 relative z-10">
              {postsByYear[year].map((post: Post) => (
                <Link 
                  key={post.slug} 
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
              ))}
            </div>
          </div>
        ))}
      </motion.section>

    </motion.div>
  );
}
