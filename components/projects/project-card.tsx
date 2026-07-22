"use client";

import { motion } from "framer-motion";

import ProjectImage from "./project-image";
import ProjectLinks from "./project-links";
import TechBadge from "./tech-badge";

import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <motion.article
      layout
  initial={{
    opacity: 0,
    y: 20,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  exit={{
    opacity: 0,
    y: -20,
  }}
  transition={{
    duration: 0.3,
  }}
      className="
        group
        overflow-hidden
        rounded-2xl
        border
        bg-card
        shadow-sm
        transition-shadow
        hover:shadow-xl
        focus-within:ring-2
        focus-within:ring-ring
        focus-within:ring-offset-2
      "
    >
      <ProjectImage
        src={project.image}
        alt={project.title}
        featured={project.featured}
      />

      <div className="space-y-5 p-6">
        <div>
          <h3 className="text-2xl font-bold">
            {project.title}
          </h3>

          <p className="mt-3 text-muted-foreground">
            {project.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <TechBadge
              key={technology}
              label={technology}
            />
          ))}
        </div>

        <ProjectLinks
          slug={project.slug}
          githubUrl={project.githubUrl}
          liveUrl={project.liveUrl}
        />
      </div>
    </motion.article>
  );
}