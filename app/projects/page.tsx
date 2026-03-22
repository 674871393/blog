import fs from 'fs';
import path from 'path';
import Link from 'next/link';

interface Project {
  name: string;
  link: string;
  desc: string;
  icon: string;
}

interface Category {
  category: string;
  projects: Project[];
}

function ProjectIcon({ name }: { name: string }) {
  // Simple colored letter replacement for actual icons if they are not available
  const char = name.charAt(0).toUpperCase();
  const colors = [
    'text-teal-500',
    'text-blue-500',
    'text-purple-500',
    'text-orange-500',
    'text-pink-500',
    'text-green-500',
  ];
  const color = colors[name.length % colors.length];

  return (
    <div className={`w-10 h-10 flex items-center justify-center text-xl font-bold ${color} opacity-40 group-hover:opacity-100 transition-opacity`}>
      {char}
    </div>
  );
}

export default function ProjectsPage() {
  const filePath = path.join(process.cwd(), 'content/projects.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const categories: Category[] = JSON.parse(fileContents);

  return (
    <div className="space-y-12 pb-24 sm:pb-32">
      <h1 className="text-4xl font-bold tracking-tight mb-12 text-wrap-balance">项目</h1>

      <div className="space-y-20">
        {categories.map((cat) => (
          <section key={cat.category} className="space-y-8">
            <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-muted-foreground/40 border-b border-border/10 pb-2">
              {cat.category}
            </h2>
            <div className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
              {cat.projects.map((project) => (
                <a
                  key={project.name}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 no-underline border-none"
                >
                  <ProjectIcon name={project.name} />
                  <div className="flex flex-col gap-1 tracking-tight">
                    <span className="text-[1.05rem] font-bold group-hover:text-primary transition-colors">
                      {project.name}
                    </span>
                    <span className="text-[0.9rem] text-muted-foreground/60 leading-snug text-wrap-pretty">
                      {project.desc}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
