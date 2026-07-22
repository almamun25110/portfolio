export type SkillCategory =
  | "frontend"
  | "backend"
  | "database"
  | "tools";

export type SkillIconName =
  | "react"
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "nodejs"
  | "express"
  | "api"
  | "mongodb"
  | "postgresql"
  | "git"
  | "github"
  | "docker";

export interface Skill {
  name: string;

  category: SkillCategory;

  description: string;

  icon: SkillIconName;
}