import Image from "next/image";
import { posts } from "@/.velite";
import { PostSection } from "@/components/post-section";

export default function Home() {
  return (
    <>
      <section>
        <div className="mb-20 w-full">
          <div className="relative h-[80vh] overflow-hidden mx-auto">
            <img
              src="/images/mountain-banner.png"
              alt="Technology in workplace"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative p-6 flex flex-col items-center justify-center h-full text-background">
              <h2 className="text-xl md:text-3xl leading-tight mb-3 max-w-lg dark:text-foreground text-center">
                The Impact of Technology on the Workplace: How Technology is
                Changing
              </h2>
              <p className="text-sm dark:text-foreground">
                Tracey Wilson | August 20, 2022
              </p>
            </div>
          </div>
        </div>
      </section>

      <PostSection />
    </>
  );
}
