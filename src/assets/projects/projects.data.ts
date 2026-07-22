// src/components/ProjectsSection/projects.data.ts

import type { Project } from "./projects.types";

export const SAMPLE_PROJECTS: Project[] = [
  {
    id: "ecommerce-platform",
    title: "Ecommerce Platform",
    subtitle: "Multi-vendor storefront with cart, checkout & payments",
    kind: "real",
    technologies: ["React", "NodeJS", "Stripe"],
    imageUrl: "https://picsum.photos/seed/ecommerce-platform/600/600",
  },
  {
    id: "portfolio-site",
    title: "Portfolio Website",
    subtitle: "Personal site built to learn styled-components theming",
    kind: "personal",
    technologies: ["React", "TypeScript", "Styled Components"],
    imageUrl: "https://picsum.photos/seed/portfolio-site/600/600",
  },
  {
    id: "task-manager",
    title: "Task Manager App",
    subtitle: "Cross-platform to-do app with real-time sync",
    kind: "personal",
    technologies: ["React Native", "Firebase"],
    imageUrl: "https://picsum.photos/seed/task-manager/600/600",
  },
  {
    id: "banking-dashboard",
    title: "Banking Dashboard",
    subtitle: "Internal tool for transaction monitoring & reporting",
    kind: "real",
    technologies: ["Spring Boot", "React", "PostgreSQL"],
    imageUrl: "https://picsum.photos/seed/banking-dashboard/600/600",
  },
  {
    id: "weather-cli",
    title: "Weather CLI",
    subtitle: "Terminal weather forecasts from a single command",
    kind: "personal",
    technologies: ["Go"],
    imageUrl: "https://picsum.photos/seed/weather-cli/600/600",
  },
  {
    id: "inventory-system",
    title: "Inventory System",
    subtitle: "Stock & order tracking for a retail chain",
    kind: "real",
    technologies: ["JEE", "Angular", "Oracle"],
    imageUrl: "https://picsum.photos/seed/inventory-system/600/600",
  },
  {
    id: "realtime-chat",
    title: "Realtime Chat App",
    subtitle: "Messaging app with rooms, typing indicators & presence",
    kind: "personal",
    technologies: ["NodeJS", "Socket.IO", "React"],
    imageUrl: "https://picsum.photos/seed/realtime-chat/600/600",
  },
  {
    id: "blog-engine",
    title: "Blog Engine",
    subtitle: "Markdown-powered blog with static generation",
    kind: "personal",
    technologies: ["Next.js", "MDX"],
    imageUrl: "https://picsum.photos/seed/blog-engine/600/600",
  },
];
