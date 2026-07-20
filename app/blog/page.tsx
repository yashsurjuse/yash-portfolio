import { BlogClient } from "@/components/blog/blog-client";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Blog",
  description: "Thoughts on development, AI, and building software.",
  path: "/blog",
});

export default function BlogPage(): ReactNode {
  return <BlogClient />;
}
