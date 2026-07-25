"use client";

import { AnimatePresence } from "framer-motion";

import type { Project } from "@/types/project";

import ProjectCard from "./project-card";

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({
  projects,
}: ProjectGridProps) {
  if (projects.length === 0) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-dashed
        p-12
        text-center
      "
      role="status"
    >
      <h3 className="text-xl font-semibold">
        No projects found
      </h3>

      <p className="mt-3 text-muted-foreground">
        Try selecting another category.
      </p>
    </div>
  );
}

  return (
    <div
      className="
        grid
        gap-8
        sm:grid-cols-1
        lg:grid-cols-3
      "
    >
      <AnimatePresence mode="popLayout">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}