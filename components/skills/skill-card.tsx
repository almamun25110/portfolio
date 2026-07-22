"use client";

import { motion } from "framer-motion";

import type { Skill } from "@/types/skill";

import SkillIcon from "./skill-icon";

interface SkillCardProps {
  skill: Skill;
}

export default function SkillCard({
  skill,
}: SkillCardProps) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      whileHover={{
        y: -6,
      }}
      transition={{
        duration: 0.3,
      }}
      className="
        group
        rounded-xl
        border
        bg-card
        p-5
        transition-shadow
        duration-300
        hover:shadow-lg
      "
    >
      <div
        className="
          mb-4
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-lg
          bg-primary/10
          text-primary
          transition-transform
          duration-300
          group-hover:scale-110
        "
      >
        <SkillIcon
          name={skill.icon}
        />
      </div>

      <h3 className="font-semibold">
        {skill.name}
      </h3>

      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {skill.description}
      </p>
    </motion.article>
  );
}