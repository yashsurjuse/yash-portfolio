"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Footer } from "@/components/layout/footer";
import { FadeIn } from "@/components/ui/motion-primitives";
import type { ReactNode } from "react";

const POSTS: {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateNum: number;
  tag: string;
  image: string;
}[] = [];

const OPTIONS = [
  { value: "latest", label: "Latest" },
  { value: "oldest", label: "Oldest" },
] as const;

function SortDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: "latest" | "oldest") => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selected = OPTIONS.find((o) => o.value === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-lg border border-foreground/10 bg-background px-3 py-1.5 text-sm text-foreground/70 outline-none hover:border-foreground/20 transition-colors"
      >
        {selected?.label}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -4, scaleY: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute left-0 top-full z-50 mt-1 w-full min-w-[120px] overflow-hidden rounded-lg border border-foreground/10 bg-background shadow-lg"
          >
            {OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-sm transition-colors ${
                  value === opt.value
                    ? "bg-foreground/10 text-foreground"
                    : "text-foreground/60 hover:bg-foreground/5 hover:text-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function BlogClient(): ReactNode {
  const [sortOrder, setSortOrder] = useState<"latest" | "oldest">("latest");

  if (POSTS.length === 0) {
    return (
      <main id="main-content" className="flex flex-1 flex-col">
        <section className="mx-auto w-full max-w-275 px-6 pt-44 pb-16 sm:px-10 sm:pt-56 sm:pb-20">
          <FadeIn className="flex flex-col items-center gap-5 text-center">
            <h1 className="font-serif text-[2.75rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3.25rem] lg:text-[3.75rem]">
              Blog
            </h1>
            <p className="max-w-[33ch] text-[20px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px]">
              Thoughts on development, AI, and building software.
            </p>
          </FadeIn>
        </section>
        <section className="mx-auto w-full max-w-275 px-6 pb-20 sm:px-10 sm:pb-28">
          <FadeIn>
            <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 rounded-4xl border border-foreground/8 bg-foreground/2 py-20 text-center dark:bg-foreground/5">
              <p className="text-[20px] tracking-tight text-foreground/60 sm:text-[22px]">
                No entries written yet
              </p>
            </div>
          </FadeIn>
        </section>
        <Footer />
        <div className="h-12 sm:h-16" />
      </main>
    );
  }

  const byDate = [...POSTS].sort((a, b) => b.dateNum - a.dateNum);

  const featured = byDate[0]!;
  const side = byDate.slice(1, 3);
  const remaining = [...byDate.slice(3)].sort((a, b) =>
    sortOrder === "latest" ? b.dateNum - a.dateNum : a.dateNum - b.dateNum
  );

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-275 px-6 pt-44 pb-16 sm:px-10 sm:pt-56 sm:pb-20">
        <FadeIn className="flex flex-col items-center gap-5 text-center">
          <h1 className="font-serif text-[2.75rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3.25rem] lg:text-[3.75rem]">
            Blog
          </h1>
          <p className="max-w-[33ch] text-[20px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px]">
            Thoughts on development, AI, and building software.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-275 px-6 pb-8 sm:px-10">
        <FadeIn>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Link
              href={`/blog/${featured.slug}`}
              className="group relative flex min-h-[400px] flex-col justify-end overflow-hidden rounded-2xl p-6 sm:p-8"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${featured.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="relative z-10">
                <span className="mb-3 inline-block rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
                  {featured.tag}
                </span>
                <h2 className="mb-2 text-2xl font-medium leading-tight tracking-tight text-white sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mb-3 text-[13px] text-white/60">{featured.date}</p>
                <p className="max-w-[50ch] text-[14px] leading-[1.5] text-white/70">
                  {featured.description}
                </p>
              </div>
            </Link>

            <div className="flex flex-col gap-6">
              {side.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group relative flex min-h-[190px] flex-col justify-end overflow-hidden rounded-2xl p-5 sm:p-6"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${post.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="relative z-10">
                    <span className="mb-2 inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
                      {post.tag}
                    </span>
                    <h3 className="mb-1 text-lg font-medium leading-tight tracking-tight text-white">
                      {post.title}
                    </h3>
                    <p className="text-[12px] text-white/50">{post.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 mb-6 flex">
            <SortDropdown value={sortOrder} onChange={setSortOrder} />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {remaining.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-2xl p-5"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="relative z-10">
                  <span className="mb-2 inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
                    {post.tag}
                  </span>
                  <h3 className="mb-1 text-base font-medium leading-tight tracking-tight text-white">
                    {post.title}
                  </h3>
                  <p className="text-[12px] text-white/50">{post.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </FadeIn>
      </section>

      <Footer />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
