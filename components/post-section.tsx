"use client";

import { useState } from "react";
import { posts } from "#site/content";
import { PostItem } from "./post-item";
import { sortPosts } from "@/lib/utils";

export function PostSection() {
  // Sort and filter published posts
  const displayPosts = sortPosts(posts.filter((post) => post.published));

  // State to track how many posts are visible
  const [visiblePosts, setVisiblePosts] = useState(6);

  // Show only the posts we want to display
  const postsToDisplay = displayPosts.slice(0, visiblePosts);

  // Determine if we should show the Load More button
  const hasMorePosts = visiblePosts < displayPosts.length;

  // Handle loading more posts
  const loadMorePosts = () => {
    setVisiblePosts((prev) => prev + 6);
  };

  return (
    <section>
      {displayPosts.length > 0 ? (
        <>
          <div className="max-w-6xl mx-auto mt-5 flex flex-wrap">
            {postsToDisplay.map((item, index) => (
              <PostItem
                key={index}
                slug={item.slug}
                author={item.author}
                title={item.title}
                date={item.date}
                description={item.description ?? ""}
                image={item.image}
              />
            ))}
          </div>

          {hasMorePosts && (
            <div className="mt-8 flex justify-center">
              <button
                onClick={loadMorePosts}
                className="px-6 py-2 bg-secondary text-foreground rounded transition cursor-pointer"
              >
                Load More Posts
              </button>
            </div>
          )}
        </>
      ) : (
        <p className="mt-3">Nothing to see here yet.</p>
      )}
    </section>
  );
}
