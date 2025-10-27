import Link from "next/link";

export function RecentCommentsFooter() {
  return (
    <div className="w-full sm:w-1/2 md:w-1/4 p-3">
      <div className="uppercase border-b border-dotted border-muted w-full mb-5">
        <h1 className="pb-3">Recent Comments</h1>
      </div>
      <div className="text-xs text-muted">
        <p className="mb-3">
          Maria on »{" "}
          <Link href="/" className="text-foreground hover:text-muted">
            Designer Desk Essentials
          </Link>
        </p>
        <p className="mb-3">
          John on »{" "}
          <Link href="/" className="text-foreground hover:text-muted">
            Realistic Business Card Mockup
          </Link>
        </p>
        <p className="mb-3">
          Andy on »{" "}
          <Link href="/" className="text-foreground hover:text-muted">
            Eco bag Mockup
          </Link>
        </p>
        <p className="mb-3">
          Mark on »{" "}
          <Link href="/" className="text-foreground hover:text-muted">
            Our trip to the Alps
          </Link>
        </p>
      </div>
    </div>
  );
}
