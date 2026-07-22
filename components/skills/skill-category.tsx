"use client";

import { motion } from "framer-motion";

import type { Skill } from "@/types/skill";

import SkillCard from "./skill-card";

interface SkillCategoryProps {
  title: string;
  description: string;
  skills: Skill[];
}

export default function SkillCategory({
  title,
  description,
  skills,
}: SkillCategoryProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold">
          {title}
        </h3>

        <p className="mt-2 text-muted-foreground">
          {description}
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.2,
        }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.08,
            },
          },
        }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skills.map((skill) => (
          <SkillCard
            key={skill.name}
            skill={skill}
          />
        ))}
      </motion.div>
    </div>
  );
}