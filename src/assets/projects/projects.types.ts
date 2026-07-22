// src/components/ProjectsSection/projects.types.ts

export type ProjectKind = "real" | "personal";

export interface Project {
  /** Stable id, also used as the routing slug for the future detail page. */
  id: string;
  title: string;
  /** One short line describing what the project does. */
  subtitle: string;
  kind: ProjectKind;
  /** 3-4 main technologies only — this is a card, not a full stack list. */
  technologies: string[];
  imageUrl: string;
}
