import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { Footer } from "@/components/layout/footer";
import { FadeIn } from "@/components/ui/motion-primitives";
import { getProject, getAllProjectSlugs } from "@/lib/projects-data";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return createMetadata({
    title: project.iconLabel,
    description: project.description,
    path: `/projects/${slug}`,
  });
}

export default async function ProjectDetailPage({ params }: Props): Promise<ReactNode> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const Icon = project.icon;

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <article className="mx-auto w-full max-w-4xl px-6 pt-44 pb-20 sm:px-10 sm:pt-56">
        <FadeIn>
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-foreground/5 px-4 py-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>

          <header className="mb-8 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-foreground/10 bg-background">
                <Icon className="h-5 w-5 text-foreground" />
              </span>
              <span className="text-lg font-medium tracking-tight text-foreground">
                {project.iconLabel}
              </span>
            </div>
            <h1 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground sm:text-[3.25rem]">
              {project.title}
            </h1>
            <p className="max-w-[50ch] text-[18px] leading-[1.5] text-foreground/65">
              {project.description}
            </p>
          </header>

          <div className="relative mb-10 aspect-video w-full overflow-hidden rounded-2xl bg-foreground/5">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="mb-8 flex items-center gap-4 border-b border-foreground/8 pb-6">
            <p className="text-sm text-foreground/50">{project.meta}</p>
          </div>

          <div className="flex flex-col gap-6">
            <p className="text-[17px] leading-[1.8] text-foreground/70">
              {project.longDescription}
            </p>

            <div className="mt-4">
              <h2 className="mb-3 text-lg font-medium tracking-tight text-foreground">
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-foreground/8 px-3 py-1 text-xs font-medium text-foreground/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mx-auto mt-12 flex flex-wrap items-center gap-4">
          <Link
            href="/projects"
            className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            &larr; Back to Projects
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
