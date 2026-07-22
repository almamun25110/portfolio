import type { SkillCategory } from "@/types/skill";

export interface SkillCategoryConfig {
  label: string;

  description: string;
}

export const skillCategories: Record<
  SkillCategory,
  SkillCategoryConfig
> = {
  frontend: {
    label: "Frontend Development",

    description:
      "Creating modern, responsive and interactive user interfaces.",
  },

  backend: {
    label: "Backend Development",

    description:
      "Building APIs, server-side logic and scalable backend systems.",
  },

  database: {
    label: "Database",

    description:
      "Designing and working with reliable data storage systems.",
  },

  tools: {
    label: "Tools & Workflow",

    description:
      "Tools I use to build, manage and deploy applications.",
  },
};