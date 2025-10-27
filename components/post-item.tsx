import React from "react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

interface PostItemProps {
  slug: string;
  date: string;
  title: string;
  author: string;
  description: string;
  image?: string;
}

export function PostItem({
  slug,
  author,
  title,
  date,
  description,
  image,
}: PostItemProps) {
  return (
    <div className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8">
      <img src={image!} alt="Post 1" className="w-full h-[200px]" />
      <div className="tracking-[2px] my-3 uppercase">
        <h1 className="text-m">{title}</h1>
        <h2 className="text-xs text-muted">
          By{" "}
          <Link href="/" className="text-foreground hover:text-muted">
            {author}
          </Link>{" "}
          | {formatDate(date)}
        </h2>
      </div>
      <p className="h-19 line-clamp-3 pt-3 border-t border-dotted border-muted text-sm text-muted">
        {description}
      </p>

      <div className="text-sm mt-3 hover:text-muted">
        <Link href={slug}>Read More »</Link>
      </div>
    </div>
  );
}
