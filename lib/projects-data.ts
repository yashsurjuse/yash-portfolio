import {
  Bot,
  Compass,
  Layers,
  LineChart,
  Sparkles,
  Wand2,
} from "lucide-react";
import type { ComponentType } from "react";

export type ProjectItem = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  longDescription: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
  tech: string[];
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "loom",
    icon: Sparkles,
    iconLabel: "LOOM",
    title:
      "An AI writing companion that thinks alongside you.",
    description:
      "I designed Loom, a focused writing surface where ideas, edits, and drafts coexist without the chat clutter.",
    longDescription:
      "Loom is an AI-powered writing companion that reimagines how we interact with text. Instead of cluttering the interface with chat windows, Loom embeds suggestions directly into the flow of writing. The result is a focused environment where ideas, edits, and drafts coexist naturally.",
    meta: "Design Engineer, 2024",
    imageRatio: 752 / 497,
    image:
      "https://cdn.dribbble.com/userupload/46128964/file/b92b9d268dd928642ca94bd49e32923a.jpg?resize=752x497&vertical=center",
    imageAlt: "Loom AI writing companion mockup",
    tech: ["React", "Next.js", "OpenAI", "Tailwind CSS"],
  },
  {
    id: "atlas",
    icon: Compass,
    iconLabel: "Atlas Studio",
    title: "A two week brand and product sprint for a creative studio.",
    description:
      "End to end identity, marketing site, and a small product surface.",
    longDescription:
      "Atlas Studio needed a complete brand identity and web presence in just two weeks. I led the sprint from discovery to delivery, producing a visual language, marketing site, and product surface that feels quietly confident across every touchpoint.",
    meta: "Product & Brand Designer, 2025",
    imageRatio: 1024 / 768,
    image:
      "https://cdn.dribbble.com/userupload/24599416/file/original-1ae5075dcd129aebb16bdbca24b41ac7.png?resize=1024x768&vertical=center",
    imageAlt: "Atlas Studio brand and product sprint mockup",
    tech: ["Figma", "Next.js", "Framer Motion", "Tailwind CSS"],
  },
  {
    id: "rhythm",
    icon: LineChart,
    iconLabel: "Rhythm",
    title: "Calm analytics for indie founders.",
    description:
      "A weekly digest that turns raw product data into a simple narrative.",
    longDescription:
      "Rhythm rethinks analytics for indie founders who don't need real-time dashboards. Instead, it delivers a weekly digest that turns raw product data into a simple narrative — built so you can read it on a Sunday with coffee.",
    meta: "Founder & Designer, 2024",
    imageRatio: 1024 / 768,
    image:
      "https://cdn.dribbble.com/userupload/47357856/file/75841fa59f32f05ca6c5ddf02d08dfe6.png?resize=1024x768&vertical=center",
    imageAlt: "Rhythm calm analytics mockup",
    tech: ["React", "Node.js", "PostgreSQL", "Chart.js"],
  },
  {
    id: "groove",
    icon: Wand2,
    iconLabel: "Groove",
    title:
      "Reimagining the booking flow for a music school.",
    description:
      "I led a redesign of the lesson booking experience, cutting drop off in half.",
    longDescription:
      "Groove is a music school booking platform that serves thousands of students. I led a complete redesign of the booking flow, cutting drop-off rates in half and making the schedule feel like a calendar people actually want to open.",
    meta: "Lead Designer, 2023",
    imageRatio: 1024 / 768,
    image:
      "https://cdn.dribbble.com/userupload/43955214/file/original-d4cde1de803e84b97d8892e3444c04b0.png?resize=1024x768&vertical=center",
    imageAlt: "Groove music school booking flow mockup",
    tech: ["React", "TypeScript", "Stripe", "tRPC"],
  },
  {
    id: "fieldnote",
    icon: Layers,
    iconLabel: "Fieldnote",
    title:
      "A pocket sized research tool for design teams.",
    description:
      "Capture quotes, tag patterns, and synthesize themes in one place.",
    longDescription:
      "Fieldnote is a research tool that helps design teams get out of their docs and into the world. Capture quotes, tag patterns, and synthesize themes in one place. The interface stays out of the way so the thinking can happen.",
    meta: "Design Engineer, 2024",
    imageRatio: 1024 / 768,
    image:
      "https://cdn.dribbble.com/userupload/30310902/file/original-621e7fe47be9d11ee14544456c693bec.png?resize=1024x768&vertical=center",
    imageAlt: "Fieldnote pocket sized research tool mockup",
    tech: ["React", "Next.js", "MDX", "Tailwind CSS"],
  },
  {
    id: "talkback",
    icon: Bot,
    iconLabel: "Talkback",
    title: "A friendlier interface for talking to language models.",
    description:
      "An exploration of how AI chat could feel less like a terminal.",
    longDescription:
      "Talkback is an exploration of how AI chat could feel less like a terminal and more like a conversation with a curious friend. The interface uses natural language patterns and visual cues to make interactions with LLMs feel human.",
    meta: "Independent Project, 2025",
    imageRatio: 1024 / 768,
    image:
      "https://cdn.dribbble.com/userupload/16560717/file/original-c6f745d50302d66609bfe080f99f5396.png?resize=1024x768&vertical=center",
    imageAlt: "Talkback friendlier AI chat interface mockup",
    tech: ["React", "Next.js", "WebSocket", "OpenAI"],
  },
];

export function getProject(slug: string): ProjectItem | undefined {
  return PROJECTS_DATA.find((p) => p.id === slug);
}

export function getAllProjectSlugs(): string[] {
  return PROJECTS_DATA.map((p) => p.id);
}
