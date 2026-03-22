import Link from "next/link";
import { Github, Twitter, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export default function AboutPage() {
  const socialLinks = [
    { name: "GitHub", url: "https://github.com", icon: Github },
    { name: "Twitter", url: "https://twitter.com", icon: Twitter },
    { name: "LinkedIn", url: "https://linkedin.com", icon: Linkedin },
    { name: "Email", url: "mailto:author@example.com", icon: Mail },
  ];

  return (
    <div className="space-y-16 pb-24 sm:pb-32">
      <header className="mb-16 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-wrap-balance leading-[1.1]">关于</h1>
        <p className="text-muted-foreground/60 text-lg font-mono lowercase tracking-tighter italic">developer & open source enthusiast</p>
      </header>

      <div className="prose prose-zinc dark:prose-invert prose-minimal space-y-12 text-wrap-pretty">
        <section className="space-y-4">
          <p>
            你好！我是一名沉迷于极简主义、开源和构建高效工具的开发人员。我坚信良好的设计应该是潜移默化的。
          </p>
          <p>
            这个博客是我的“数字花园”，在这里我分享关于 Web 开发、系统架构以及对未来编程趋势的思考。相比于堆砌功能，我更倾向于通过剥离非核心元素来寻找最优解。
          </p>
        </section>

        <section className="space-y-8">
          <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-muted-foreground/40 border-b border-border/10 pb-2 font-bold">寻找我</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6">
            {socialLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between no-underline border-none py-2 border-b border-border/5 hover:border-border/20 transition-all"
              >
                <div className="flex items-center gap-4">
                  <link.icon className="w-5 h-5 text-muted-foreground/40 group-hover:text-primary transition-colors" />
                  <span className="text-sm font-medium">{link.name}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground/20 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-muted-foreground/40 border-b border-border/10 pb-2 font-bold">工作准则</h2>
          <div className="grid grid-cols-1 gap-6 text-sm">
            <div className="space-y-2">
              <p className="font-bold">极简 (Minimalism)</p>
              <p className="text-muted-foreground/60 leading-relaxed">每一个库、每一行样式都必须有其存在的必然性。</p>
            </div>
            <div className="space-y-2">
              <p className="font-bold">开源 (Open Source)</p>
              <p className="text-muted-foreground/60 leading-relaxed">知识的流动是技术进步的唯一动力。我主张在公开的环境下构建工具。</p>
            </div>
            <div className="space-y-2">
              <p className="font-bold">体验 (Experience)</p>
              <p className="text-muted-foreground/60 leading-relaxed">不仅是用户的体验，更是作为开发者的工程体验。</p>
            </div>
          </div>
        </section>
      </div>

      <footer className="mt-32 pt-12 border-t border-border/10">
         <p className="text-[11px] text-muted-foreground/30 uppercase tracking-[0.3em] font-mono leading-relaxed">
           inspired by antfu's minimal philosophy<br />
           built with next.js, tailwind & geist fonts
         </p>
      </footer>
    </div>
  );
}
