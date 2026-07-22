export type ProjectCategory =
  | "frontend"
  | "backend"
  | "full-stack";

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface Project {
  id: number;

  slug: string;

  title: string;

  shortDescription: string;

  description: string;

  image: string;

  overview: string;

  problem: string;

  solution: string;

  featured: boolean;

  category: ProjectCategory;

  technologies: string[];

  githubUrl: string;

  liveUrl: string;
  architecture: string;
  
  features: ProjectFeature[];

  challenges: ProjectChallenge[];

  lessonsLearned: string[];

  createdAt: string;
}