"use client";

import { Github, Linkedin, Twitter, Instagram, Copy, Check, Sparkles } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";

const COMMIT_HASH = "v1";
const BUILD_DATE = "13 Jul 2026";

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

const TikTokIcon: IconType = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M16.5 3c.4 2.3 1.8 3.9 4.1 4.2v3c-1.5.1-2.9-.3-4.1-1v6.3c0 3.3-2.5 5.7-5.7 5.7S5 18.8 5 15.5s2.5-5.7 5.7-5.7c.3 0 .6 0 .9.1v3.1c-.3-.1-.6-.2-.9-.2-1.5 0-2.6 1.1-2.6 2.6s1.1 2.7 2.6 2.7 2.7-1.1 2.7-2.7V3h3.1z" />
  </svg>
);

const DiscordIcon: IconType = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.3 4.6A19.8 19.8 0 0 0 15.4 3l-.2.4a17 17 0 0 1 4.4 1.4 15.2 15.2 0 0 0-13.3 0A17 17 0 0 1 10.7 3.4L10.5 3a19.8 19.8 0 0 0-4.9 1.6C2.3 9.3 1.4 13.9 1.8 18.4a19.9 19.9 0 0 0 6.1 3.1l.8-1.9a13 13 0 0 1-2.1-.9l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4a13 13 0 0 1-2.1.9l.8 1.9a19.9 19.9 0 0 0 6.1-3.1c.5-5.2-.9-9.8-3.7-13.8zM8.7 15.6c-1 0-1.9-1-1.9-2.1 0-1.2.8-2.1 1.9-2.1s1.9 1 1.9 2.1c0 1.2-.9 2.1-1.9 2.1zm6.6 0c-1 0-1.9-1-1.9-2.1 0-1.2.8-2.1 1.9-2.1s1.9 1 1.9 2.1c0 1.2-.9 2.1-1.9 2.1z" />
  </svg>
);

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Documents", href: "/documents" },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/yashsurjuse", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yashsurjuse/", icon: Linkedin },
  { label: "X", href: "https://x.com/yashsurjuse0", icon: Twitter },
  { label: "Instagram", href: "https://instagram.com/yashszsz", icon: Instagram },
  { label: "TikTok", href: "https://tiktok.com/@yashszsz", icon: TikTokIcon },
];

function EmailCopyButton(): ReactNode {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("contact@yashsurjuse.dev");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = "contact@yashsurjuse.dev";
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground transition-colors"
    >
      contact@yashsurjuse.dev
      {copied ? (
        <Check className="h-3.5 w-3.5 text-green-500" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </button>
  );
}

function DiscordCopyButton(): ReactNode {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("yashcan");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = "yashcan";
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy Discord username yashcan"
      className="relative text-foreground/50 hover:text-foreground transition-colors"
    >
      <DiscordIcon className="h-5 w-5" />
      {copied && (
        <span className="absolute -top-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-[11px] text-background">
          Copied yashcan
        </span>
      )}
    </button>
  );
}

export function Footer(): ReactNode {
  return (
    <section className="mx-auto my-12 w-full max-w-275 px-6 sm:my-20 sm:px-10">
      <FadeIn>
        <div className="relative w-full overflow-hidden rounded-4xl border border-foreground/8 bg-background p-1.5 shadow-sm">
          <div className="relative w-full overflow-hidden rounded-[1.6rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, currentColor 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            <div className="relative flex flex-col gap-8 p-6 sm:p-8">
              <div className="flex items-start justify-between">
                <Sparkles className="h-6 w-6 text-foreground" />
                <EmailCopyButton />
              </div>

              <div className="h-px bg-foreground/8" />

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {FOOTER_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-foreground/60 hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-4">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/50 hover:text-foreground transition-colors"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
                <DiscordCopyButton />
              </div>

              <div className="h-px bg-foreground/8" />

              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <p className="text-[13px] tracking-tight text-foreground/50">
                    &copy; 2026 Yash Surjuse
                  </p>
                  <p className="text-[12px] tracking-tight text-foreground/30">
                    {COMMIT_HASH} | {BUILD_DATE}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="rounded-lg border border-foreground/10 px-4 py-2 text-[13px] text-foreground/50 hover:text-foreground hover:border-foreground/20 transition-colors"
                >
                  Back to Top &uarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
