"use client";

import { motion } from "framer-motion";

import type {
  ProjectCategory,
} from "@/types/project";

interface ProjectFilterProps {
  activeCategory: ProjectCategory | "all";

  onCategoryChange: (
    category: ProjectCategory | "all"
  ) => void;
}

const categories: {
  label: string;
  value: ProjectCategory | "all";
}[] = [
  {
    label: "All",
    value: "all",
  },

  {
    label: "Full Stack",
    value: "full-stack",
  },

  {
    label: "Frontend",
    value: "frontend",
  },

  {
    label: "Backend",
    value: "backend",
  },
];

export default function ProjectFilter({
  activeCategory,
  onCategoryChange,
}: ProjectFilterProps) {
  return (
    <div
      className="mb-10 flex flex-wrap justify-center gap-3"
      role="group"
      aria-label="Project filters"
    >
      {categories.map((category) => {
        const isActive =
          activeCategory === category.value;

        return (
          <motion.button
            key={category.value}
            type="button"
            onClick={() =>
              onCategoryChange(category.value)
            }
            whileTap={{
              scale: 0.95,
            }}
            whileHover={{
              scale: 1.03,
            }}
            aria-pressed={isActive}
            className={`
              rounded-full
              border
              px-4
              py-2
              text-sm
              font-medium
              transition-colors

              ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary hover:text-foreground"
              }
            `}
          >
            {category.label}
          </motion.button>
        );
      })}
    </div>
  );
}