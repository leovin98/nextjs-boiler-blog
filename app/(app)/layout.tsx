import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import React from "react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="w-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </main>
    </>
  );
}
