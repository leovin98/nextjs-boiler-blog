import Link from "next/link";
import { ModeToggle } from "./mode-toggle";

export function SiteHeader() {
  return (
    <header className="fixed bg-secondary/95 z-1000 w-full">
      <div className="p-4 w-full">
        <div className="flex justify-between items-center max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <Link href={"/"} className="tracking-[4px] text-xl">
              MDX Blog
            </Link>
          </div>
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
