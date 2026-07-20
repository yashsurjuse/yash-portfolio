import { Footer } from "@/components/layout/footer";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Documents",
  description: "Resume, portfolio, and other documents.",
  path: "/documents",
});

export default function DocumentsPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-275 px-6 pt-44 pb-16 sm:px-10 sm:pt-56 sm:pb-20">
        <FadeIn className="flex flex-col items-center gap-5 text-center">
          <h1 className="font-serif text-[2.75rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3.25rem] lg:text-[3.75rem]">
            Documents
          </h1>
          <p className="max-w-[33ch] text-[20px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px]">
            Resume, portfolio, and other documents available for download.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-275 px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn>
          <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 rounded-4xl border border-foreground/8 bg-foreground/2 py-20 text-center dark:bg-foreground/5">
            <p className="text-[20px] tracking-tight text-foreground/60 sm:text-[22px]">
              No documents yet
            </p>
          </div>
        </FadeIn>
      </section>

      <Footer />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
