import Link from "next/link";
import { AboutFooter } from "./about-footer";
import { socialItems } from "@/lib/constants";
import { CategoriesFooter } from "./categories-footer";
import { PopularPostsFooter } from "./popular-posts-footer";
import { RecentCommentsFooter } from "./recent-comments-footer";

export function SiteFooter() {
  return (
    <footer className="w-full mt-8 bg-secondary">
      <div className="max-w-6xl justify-between mx-auto py-24">
        <div className="flex flex-wrap">
          <AboutFooter />
          <RecentCommentsFooter />
          <CategoriesFooter />
          <PopularPostsFooter />
        </div>
      </div>
      <div className="p-4 border-t mt-8">
        <div className="flex justify-between items-center max-w-6xl mx-auto tracking-[2px]">
          <h1 className="text-sm">
            &copy; 2025{" "}
            <Link href="/" className="text-muted">
              Leovin
            </Link>
            , All rights reserved.
          </h1>
          <div className="flex flex-row items-center gap-3">
            {socialItems.map(({ icon: Icon, href }) => (
              <Link
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon className="size-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
