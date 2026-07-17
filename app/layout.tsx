import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const fontSans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const fontMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";

import { getAllPosts } from "@/lib/posts";
import CommandMenu from "@/components/CommandMenu";
import BackgroundDecor from "@/components/BackgroundDecor";
import SearchTrigger from "@/components/SearchTrigger";
import DotMatrixBackground from "@/components/DotMatrixBackground";
import Signature from "@/components/Signature";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Zayne Gan's Blog",
  description: "记录生活、工作问题、技术思考、工程实践与个人项目的数字花园。",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const allPosts = getAllPosts();
  const searchPosts = allPosts.map(p => ({ slug: p.slug, title: p.title }));

  return (
    <html
      lang="zh-CN"
      className={`${fontSans.variable} ${fontMono.variable} antialiased selection:bg-primary/20`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground transition-colors duration-500 overflow-x-hidden selection:bg-primary/10 selection:text-primary">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <BackgroundDecor />
          <DotMatrixBackground />
          <CommandMenu posts={searchPosts} />
          
          <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md">
            <div className="w-full px-6 md:px-12 h-16 flex items-center justify-between">
              <Link href="/" className="flex items-center hover:opacity-70 transition-opacity border-none h-10">
                <Signature className="text-black dark:text-white" width="90" height="40" />
              </Link>
              <div className="flex items-center gap-6">
                <nav className="flex items-center gap-6">
                  <Link href="/archive" className="nav-link border-none">文章</Link>
                  <Link href="/projects" className="nav-link border-none">项目</Link>
                  <Link href="/about" className="nav-link border-none">关于</Link>
                </nav>
                <div className="flex items-center gap-4">
                  <SearchTrigger />
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 w-full max-w-2xl mx-auto px-6 pt-24 sm:pt-32">
            {children}
          </main>

          <footer className="max-w-2xl mx-auto w-full px-6 py-24 sm:py-32 border-t border-border/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 hover:opacity-100 transition-opacity duration-700 text-[11px] uppercase tracking-[0.2em] font-medium">
              <div className="flex items-center gap-4">
                <span>© {new Date().getFullYear()} Zayne Gan</span>
                <div className="h-2 w-px bg-border/40"></div>
                <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" className="hover:text-primary transition-colors border-none no-underline">CC BY-NC-SA 4.0</a>
              </div>
              <div className="flex gap-8">
                 <a href={siteConfig.github} target="_blank" className="hover:text-primary transition-colors border-none no-underline">GITHUB</a>
                 <a href="/rss.xml" className="hover:text-primary transition-colors border-none no-underline">RSS</a>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
