import { getAllPosts } from "@/lib/posts";
import HomeClient from "@/components/HomeClient";

export default function Home() {
  const allPosts = getAllPosts();
  
  // Group all posts by year for the minimalist list
  const postsByYear = allPosts.reduce((acc, post) => {
    const year = post.date.substring(0, 4);
    if (!acc[year]) acc[year] = [];
    acc[year].push(post);
    return acc;
  }, {} as Record<string, typeof allPosts>);

  const sortedYears = Object.keys(postsByYear).sort((a, b) => b.localeCompare(a));

  return (
    <HomeClient 
      latestPosts={allPosts.slice(0, 3)} 
      postsByYear={postsByYear} 
      sortedYears={sortedYears} 
      totalCount={allPosts.length}
    />
  );
}
