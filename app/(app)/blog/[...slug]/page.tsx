import Link from "next/link";
import { posts } from "#site/content";
import { formatDate } from "@/lib/utils";
import { notFound } from "next/navigation";
import { MDXContent } from "@/components/mdx-components";

/**
 * Define route parameters.
 * Use Awaited<> to ensure compatibility if Next.js changes async behavior again.
 */
interface PostPageParams {
  slug: string[];
}

/**
 * Helper: Find a post based on the slug array.
 * This isolates your lookup logic from the rendering code.
 */
function findPostBySlug(slug: string[]) {
  const slugPath = slug.join("/");
  return posts.find((post) => post.slugAsParams === slugPath);
}

/**
 * Pre-generate all known post paths for static site generation.
 */
export async function generateStaticParams(): Promise<PostPageParams[]> {
  return posts.map((post) => ({
    slug: post.slugAsParams.split("/"),
  }));
}

/**
 * The main page component.
 * Mark it async to use await params safely.
 */
export default async function PostPage({
  params,
}: {
  params: Promise<PostPageParams>;
}) {
  const { slug } = await params;
  const post = findPostBySlug(slug);

  if (!post || !post.published) notFound();

  return (
    <div className="mt-[60px] max-w-[800px] mx-auto">
      <div className="w-full border-b border-dotted border-foreground my-4">
        <img
          src={post.image!}
          alt={post.title}
          className="max-w-[800px] h-auto mt-6"
        />
        <div className="tracking-[2px] my-3 uppercase">
          <h1 className="text-2xl">{post.title}</h1>
          <h2 className="text-xs text-muted">
            By{" "}
            <Link href="/" className="text-foreground hover:text-muted">
              {" "}
              x{post.author}
            </Link>{" "}
            | {formatDate(post.date)} |{" "}
            {post.tags!.map((tag, index) => (
              <Link
                className="text-foreground hover:text-muted"
                href="/"
                key={index}
              >
                {tag}
                {index < post.tags!.length - 1 && ", "}
              </Link>
            ))}
          </h2>
        </div>
      </div>
      <MDXContent code={post.body} />
    </div>
  );
}
