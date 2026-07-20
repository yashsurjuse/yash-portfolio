import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { FadeIn } from "@/components/ui/motion-primitives";
import { getBlogPost, getAllBlogSlugs } from "@/lib/blog-data";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return createMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
  });
}

export default async function BlogPostPage({ params }: Props): Promise<ReactNode> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const paragraphs = post.content
    .split("\n\n")
    .map((p) => p.trim())
    .filter((p) => p);

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <article className="mx-auto w-full max-w-3xl px-6 pt-44 pb-20 sm:px-10 sm:pt-56">
        <FadeIn>
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-foreground/5 px-4 py-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>

          <div className="relative mb-10 aspect-[2/1] w-full overflow-hidden rounded-2xl">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${post.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 sm:p-8">
              <span className="mb-3 inline-block rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
                {post.tag}
              </span>
              <h1 className="text-2xl font-medium leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                {post.title}
              </h1>
            </div>
          </div>

          <div className="mb-8 flex items-center justify-between border-b border-foreground/8 pb-6">
            <p className="text-sm text-foreground/50">{post.date}</p>
            <p className="text-sm text-foreground/50">Yash Surjuse</p>
          </div>

          <div className="prose-custom flex flex-col gap-6">
            {paragraphs.map((p, i) => {
              if (p.startsWith("## ")) {
                return (
                  <h2
                    key={i}
                    className="mt-4 text-xl font-medium tracking-tight text-foreground sm:text-2xl"
                  >
                    {p.replace("## ", "")}
                  </h2>
                );
              }
              if (p.startsWith("---")) {
                return (
                  <hr
                    key={i}
                    className="my-4 border-foreground/8"
                  />
                );
              }
              if (p.startsWith("**") && p.endsWith("**")) {
                return (
                  <p
                    key={i}
                    className="text-[15px] font-bold leading-[1.7] text-foreground"
                  >
                    {p.replace(/^\*\*|\*\*$/g, "")}
                  </p>
                );
              }
              if (p.startsWith("*") && p.endsWith("*")) {
                return (
                  <p
                    key={i}
                    className="text-[15px] italic leading-[1.7] text-foreground/50"
                  >
                    {p.replace(/^\*|\*$/g, "")}
                  </p>
                );
              }
              if (p.startsWith("- ")) {
                const items = p.split("\n").filter((l) => l.startsWith("- "));
                return (
                  <ul key={i} className="flex flex-col gap-2 pl-4">
                    {items.map((item, j) => (
                      <li
                        key={j}
                        className="list-disc text-[16px] leading-[1.7] text-foreground/70"
                      >
                        {item.replace("- ", "")}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p
                  key={i}
                  className="text-[16px] leading-[1.8] text-foreground/70"
                >
                  {p}
                </p>
              );
            })}
          </div>
        </FadeIn>

        <div className="mx-auto mt-12 flex flex-wrap items-center gap-4">
          <Link
            href="/blog"
            className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            &larr; Back to Blog
          </Link>
          <Link
            href="/"
            className="rounded-full border border-foreground/10 px-5 py-2.5 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
          >
            Back to Home
          </Link>
        </div>
      </article>

      <Footer />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
