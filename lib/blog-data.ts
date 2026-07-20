export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tag: string;
  image: string;
  content: string;
};

export const BLOG_POSTS: Record<string, BlogPost> = {
  "urban-design-india": {
    slug: "urban-design-india",
    title: "Urban Design will superpower India - but only if it can embrace it",
    description:
      "India is the world's 4th largest economy, and its growth is unparalleled.",
    date: "20 September 2025",
    tag: "Global Economics & Insights",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&h=600&fit=crop",
    content: `
India is the world's 4th largest economy, and its growth is unparalleled. The constant push for national infrastructure and domestic, indigenous manufacturing has provided leaps for the growing nation. Yet, India hasn't tapped into the potential for better urban design, roads, and walkability—a move that could propel the economy on multiple scales.

## The Growth of Indian Cities

India has been ubiquitously known for its unprecedented growth as a democracy.

The nation's push for industry growth and indigenous manufacturing have created great opportunities in terms of transport infrastructure, from national highways that connect powerhouse cities like Delhi and Mumbai, to bullet train corridors and metro projects within these cities.

But the moment we exit India's world class metro systems, we are hit with the reality of Indian urban areas - dominating asphalt roads that are chock-full of traffic amongst a chaotic cityscape that has no consideration for pedestrians.

## The Benefits to Walkable, Redesigned Streets

Traffic, quality of life, breathability.

## The Challenges at Hand

Challenges are indeed at hand.

## The Bigger Picture

There is a bigger picture to consider...

---

**End of post.**
    `,
  },
  "calculating-speed-iss": {
    slug: "calculating-speed-iss",
    title: "Calculating the speed of the ISS in 9 minutes",
    description:
      "Back in 2024, I created a speed calculation analysis program for the International Space Station.",
    date: "12 February 2026",
    tag: "Technology and Development",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200&h=600&fit=crop",
    content: `
Back in 2024, I created a speed calculation analysis program for the International Space Station in collaboration with a school partner. Our program took 36 photos with Picamera2, calculating the speed from differences in features.

## The Challenge

Calculating the orbital speed of the ISS from the ground using photography is a non-trivial task. You need precise timing, accurate measurements, and a system that can handle the constraints of a 10-minute observation window.

## The Solution

We built a pipeline that captured images at regular intervals, then used feature matching between consecutive frames to determine the angular displacement of the station across the sky. Combined with the known orbital altitude, we could derive the speed.

---

**End of post.**
    `,
  },
  "sports-management-app": {
    slug: "sports-management-app",
    title: "Building a sports management app - Full-stack, GraphQL, Azure and...",
    description:
      "Here's how I built a full-stack event management app from the ground up.",
    date: "26 July 2025",
    tag: "Technology and Development",
    image: "https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?w=1200&h=600&fit=crop",
    content: `
Here's how I built a full-stack event management app from the ground up, using Azure SQL Server, Container Apps.

## Architecture

The application follows a modern full-stack architecture with a React frontend, GraphQL API layer, and Azure-backed services.

## Tech Stack

- **Frontend:** React with TypeScript
- **API:** GraphQL with Apollo Server
- **Database:** Azure SQL Server
- **Hosting:** Azure Container Apps
- **CI/CD:** GitHub Actions

---

**End of post.**
    `,
  },
  "building-rag-pipeline": {
    slug: "building-rag-pipeline",
    title: "Building a RAG pipeline for document Q&A with LangChain",
    description:
      "How I built a retrieval-augmented generation system that answers questions from a 1000-page technical manual.",
    date: "8 June 2026",
    tag: "AI Engineering",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop",
    content: `
Retrieval-Augmented Generation (RAG) is one of the most practical applications of LLMs today. Here's how I built a pipeline that can answer questions from a 1000-page technical manual.

## Architecture Overview

The system uses LangChain for orchestration, OpenAI embeddings for vector search, and Pinecone as the vector database.

## Chunking Strategy

Document chunking is critical. I used recursive character text splitting with overlap to maintain context across chunk boundaries.

## Evaluation

I evaluated the system on a held-out set of 50 questions, achieving 89% accuracy on exact-match answers.

---

**End of post.**
    `,
  },
  "react-server-components-deep-dive": {
    slug: "react-server-components-deep-dive",
    title: "React Server Components: a practical deep dive",
    description:
      "Understanding how RSCs work under the hood and when to reach for them in production.",
    date: "22 May 2026",
    tag: "Frontend",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop",
    content: `
React Server Components represent a paradigm shift in how we build React applications. Here's what I learned shipping them to production.

## The Mental Model

Server Components run once on the server and send serialized output to the client. They never re-render, never hydrate, and have no client-side bundle.

## When to Use Them

Static content, database queries, file reads — anything that doesn't need interactivity is a great candidate.

## Pitfalls

Mixing client and server components requires careful thought about the component boundary.

---

**End of post.**
    `,
  },
  "optimizing-nextjs-fonts": {
    slug: "optimizing-nextjs-fonts",
    title: "Optimizing web fonts with Next.js for near-zero CLS",
    description:
      "Techniques I use to load fonts fast and eliminate layout shift in Next.js applications.",
    date: "10 April 2026",
    tag: "Performance",
    image: "https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?w=1200&h=600&fit=crop",
    content: `
Font loading is one of the most impactful performance levers. Here's my approach to getting it right with Next.js.

## The Problem

Web fonts often cause Cumulative Layout Shift (CLS) and slow down the First Contentful Paint (FCP).

## The Solution

Using next/font with display=swap, preloading critical fonts, and using size-adjust for fallback fonts.

## Results

Reduced CLS from 0.15 to 0.01, and LCP improved by 300ms.

---

**End of post.**
    `,
  },
  "docker-compose-production": {
    slug: "docker-compose-production",
    title: "Running Docker Compose in production without losing your mind",
    description:
      "Lessons learned from running a multi-service Docker Compose setup serving 50k users.",
    date: "18 March 2026",
    tag: "DevOps",
    image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=1200&h=600&fit=crop",
    content: `
Docker Compose is often seen as a development-only tool, but with the right setup it can work well for production too.

## The Setup

Five services: Next.js frontend, Node API, PostgreSQL, Redis, and a background worker.

## Key Decisions

Using health checks, restart policies, and proper logging made all the difference.

## Monitoring

We used cAdvisor + Prometheus for container metrics and Grafana for dashboards.

---

**End of post.**
    `,
  },
};

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS[slug];
}

export function getAllBlogSlugs(): string[] {
  return Object.keys(BLOG_POSTS);
}
