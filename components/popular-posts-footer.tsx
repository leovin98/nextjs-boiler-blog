import Link from "next/link";
import { posts } from "#site/content";
import { sortPosts, formatDate } from "@/lib/utils";

export function PopularPostsFooter() {
  const sortedPosts = sortPosts(posts);
  const popularPosts = sortedPosts.slice(0, 2);

  return (
    <div className="w-full sm:w-1/2 md:w-1/4 p-3">
      <div className="uppercase border-b border-dotted border-muted w-full mb-5">
        <h1 className="pb-3">Popular Posts</h1>
      </div>
      {popularPosts.map((post, index) => (
        <div key={index} className="flex gap-3 mt-3">
          <div className="w-[70px] h-[60px]">
            <img
              src={post.image!}
              alt={post.title}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="text-xs text-muted">
            <p className="mb-2">
              <Link
                href={post.slug.startsWith("/") ? post.slug : "/" + post.slug}
                className="text-foreground hover:text-muted"
              >
                {post.title}
              </Link>
            </p>
            <p>{formatDate(post.date)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
