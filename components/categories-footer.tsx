import Link from "next/link";
import { posts } from "#site/content";

export function CategoriesFooter() {
  const categoryCount = posts.reduce<Record<string, number>>((acc, post) => {
    const category = post.category;
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});

  const categories = Object.entries(categoryCount).sort(([a], [b]) =>
    a.localeCompare(b)
  );

  return (
    <div className="w-full sm:w-1/2 md:w-1/4 p-3">
      <div className="uppercase border-b border-dotted border-muted w-full mb-5">
        <h1 className="pb-3">Blog Categories</h1>
      </div>
      <div className="text-xs text-foreground">
        {categories.map(([cat, count]) => (
          <div key={cat} className="mb-3">
            <Link href="/" className="hover:text-muted">
              » {cat} - {count}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
