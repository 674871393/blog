"use client";

import React, { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { Search, FileText, Layout, Archive, User, Moon, Sun, Laptop } from "lucide-react";
import { useTheme } from "next-themes";

interface Post {
  slug: string;
  title: string;
}

import * as Dialog from "@radix-ui/react-dialog";

export default function CommandMenu({ posts }: { posts: Post[] }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    const handleOpenCmdk = () => setOpen(true);

    document.addEventListener("keydown", down);
    window.addEventListener("open-cmdk", handleOpenCmdk);

    return () => {
      document.removeEventListener("keydown", down);
      window.removeEventListener("open-cmdk", handleOpenCmdk);
    };
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-100 bg-background/40 backdrop-blur-sm px-4" />
        <Dialog.Content className="fixed inset-0 z-100 flex items-start justify-center pt-[20vh] pointer-events-none">
          <div className="w-full max-w-[640px] bg-background border border-border/50 rounded-xl shadow-2xl overflow-hidden ring-1 ring-black/5 dark:ring-white/10 animate-in fade-in zoom-in-95 duration-200 pointer-events-auto">
            <Dialog.Title className="sr-only">搜索与命令</Dialog.Title>
            <Dialog.Description className="sr-only">搜索文章或执行操作</Dialog.Description>

            <Command className="flex flex-col">
              <div className="flex items-center border-b border-border/10 px-4 py-3">
                <Search className="w-4 h-4 text-muted-foreground mr-3" />
                <Command.Input
                  placeholder="搜索文章或执行命令..."
                  className="flex-1 bg-transparent border-none outline-none text-[15px] placeholder:text-muted-foreground/40 h-8"
                />
              </div>

              <Command.List className="max-h-[300px] overflow-y-auto p-2 scrollbar-hide">
                <Command.Empty className="px-4 py-8 text-center text-sm text-muted-foreground/60 italic">
                  未找到相关结果。
                </Command.Empty>

                <Command.Group heading="快捷导航" className="px-2 py-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground/30 font-bold">
                  <Command.Item onSelect={() => runCommand(() => router.push("/"))} className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-muted transition-colors text-sm font-medium">
                    <Layout className="w-4 h-4" /> 首页
                  </Command.Item>
                  <Command.Item onSelect={() => runCommand(() => router.push("/projects"))} className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-muted transition-colors text-sm font-medium">
                    <User className="w-4 h-4" /> 项目
                  </Command.Item>
                  <Command.Item onSelect={() => runCommand(() => router.push("/archive"))} className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-muted transition-colors text-sm font-medium">
                    <Archive className="w-4 h-4" /> 归档
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="最近文章" className="px-2 py-1.5 mt-4 text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground/30 font-bold border-t border-border/5 pt-4">
                  {posts.map((post) => (
                    <Command.Item
                      key={post.slug}
                      onSelect={() => runCommand(() => router.push(`/blog/${post.slug}`))}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-muted transition-colors text-sm font-medium"
                    >
                      <FileText className="w-4 h-4" /> {post.title}
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="外观主题" className="px-2 py-1.5 mt-4 text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground/30 font-bold border-t border-border/5 pt-4">
                  <Command.Item onSelect={() => runCommand(() => setTheme("light"))} className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-muted transition-colors text-sm font-medium">
                    <Sun className="w-4 h-4" /> 浅色模式 (Light)
                  </Command.Item>
                  <Command.Item onSelect={() => runCommand(() => setTheme("dark"))} className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-muted transition-colors text-sm font-medium">
                    <Moon className="w-4 h-4" /> 深色模式 (Dark)
                  </Command.Item>
                </Command.Group>
              </Command.List>

              <div className="flex items-center justify-end px-4 py-3 h-10 border-t border-border/5 bg-muted/5">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground/40">
                  <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border/20 shadow-sm">esc</kbd>
                  <span>关闭</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border/20 shadow-sm ml-2">↵</kbd>
                  <span>选择</span>
                </div>
              </div>
            </Command>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
