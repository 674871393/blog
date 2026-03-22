import { getAllPosts } from "@/lib/posts";
import ArchiveClient from "@/components/ArchiveClient";

export default function ArchivePage() {
  const allPosts = getAllPosts();
  
  const postsByYear = allPosts.reduce((acc, post) => {
    const year = post.date.substring(0, 4);
    if (!acc[year]) acc[year] = [];
    acc[year].push(post);
    return acc;
  }, {} as Record<string, typeof allPosts>);

  const sortedYears = Object.keys(postsByYear).sort((a, b) => b.localeCompare(a));

  return (
    <ArchiveClient postsByYear={postsByYear} sortedYears={sortedYears} />
  );
}
