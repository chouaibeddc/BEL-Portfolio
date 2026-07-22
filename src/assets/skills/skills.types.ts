// src/components/SkillsSection/skills.types.ts

import type { IconType } from "react-icons";

export interface SkillItem {
  name: string;
  icon?: IconType;
}

export interface SkillCategory {
  title: string;
  icon?: IconType;
  skills: (string | SkillItem)[];
}

/** Accepts a plain string ("React") or a full SkillItem and always returns a SkillItem. */
export function normalizeSkill(skill: string | SkillItem): SkillItem {
  return typeof skill === "string" ? { name: skill } : skill;
}
