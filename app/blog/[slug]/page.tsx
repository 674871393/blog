import { getPostBySlug, getAllPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { format, parseISO } from "date-fns";
import Link from "next/link";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import TOC from "@/components/TOC";
import ReadingProgress from "@/components/ReadingProgress";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const options = {
    mdxOptions: {
      rehypePlugins: [
        [
          rehypePrettyCode,
          {
            themes: {
              dark: "github-dark",
              light: "github-light",
            },
            keepBackground: false,
          },
        ],
        rehypeSlug,
      ],
    },
  };

  return (
    <div className="relative pb-24 sm:pb-32">
      <ReadingProgress />
      <TOC content={post.content} />
      
      <article className="animate-fade-in">
        <header className="mb-12 space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground leading-[1.1] text-wrap-balance">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-sm text-muted-foreground/60 font-mono uppercase tracking-tighter">
            <time dateTime={post.date}>{format(parseISO(post.date), "yyyy年MM月dd日")}</time>
            <span className="opacity-20">•</span>
            <span className="tabular-nums">{post.readingTime} min read</span>
            {post.tag && (
              <>
                <span className="opacity-20">•</span>
                <span className="bg-muted px-2 py-0.5 rounded text-[11px] font-medium uppercase tracking-wider text-muted-foreground border border-border/10">
                  {post.tag}
                </span>
              </>
            )}
          </div>
        </header>

        <div className="prose prose-zinc dark:prose-invert prose-minimal text-wrap-pretty">
          {/* @ts-expect-error RSC */}
          <MDXRemote source={post.content} options={options} />
        </div>

        <footer className="mt-20 pt-8 border-t border-border/10 flex flex-col gap-6">
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <Link href="/blog" className="nav-link border-none group flex items-center gap-2">
              <span className="group-hover:-translate-x-1 transition-transform">←</span> 返回博客
            </Link>
            <a href={`https://github.com/user/blog/edit/main/content/posts/${post.slug}.mdx`} target="_blank" className="nav-link border-none opacity-40 text-xs italic">
              在 GitHub 上编辑此页
            </a>
          </div>
        </footer>
      </article>
    </div>
  );
}
