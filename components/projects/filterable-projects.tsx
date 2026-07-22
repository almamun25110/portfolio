"use client";

import { useMemo, useState } from "react";

import type {
  Project,
  ProjectCategory,
} from "@/types/project";

import ProjectFilter from "./project-filter";
import ProjectGrid from "./project-grid";

interface FilterableProjectsProps {
  projects: Project[];
}

export default function FilterableProjects({
  projects,
}: FilterableProjectsProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory | "all">("all");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") {
      return projects;
    }

    return projects.filter(
      (project) =>
        project.category === activeCategory
    );
  }, [activeCategory, projects]);

  return (
    <>
      <ProjectFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <p className="mb-8 text-center text-sm text-muted-foreground">
        Showing {filteredProjects.length}{" "}
        {filteredProjects.length === 1
          ? "project"
          : "projects"}
      </p>

      <ProjectGrid
        projects={filteredProjects}
      />
    </>
  );
}