import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export interface Post {
  slug: string;
  title: string;
  date: string;
  tag: string;
  description?: string;
  content: string;
  readingTime: number;
}

function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  // 用于统计字数的正则表达式 (支持中文字符和英文单词)
  const noCode = content.replace(/```[\s\S]*?```/g, ""); // 移除代码块以获得更准确的阅读时间折算
  const wordCount = noCode.match(/[\u4e00-\u9fa5]|\w+/g)?.length || 0;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return minutes > 0 ? minutes : 1;
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) return [];
  
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.mdx') || fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx?$/, '');
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        content,
        title: data.title,
        date: data.date,
        tag: data.tag,
        description: data.description,
        readingTime: calculateReadingTime(content),
      };
    });

  // 按日期倒序排序
  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);
  const fullPathMd = path.join(postsDirectory, `${slug}.md`);
  
  let actualPath = '';
  if (fs.existsSync(fullPath)) actualPath = fullPath;
  else if (fs.existsSync(fullPathMd)) actualPath = fullPathMd;
  else return null;

  const fileContents = fs.readFileSync(actualPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug,
    content,
    title: data.title,
    date: data.date,
    tag: data.tag,
    description: data.description,
    readingTime: calculateReadingTime(content),
  };
}
