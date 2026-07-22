"use client";

import { motion } from "framer-motion";

import type { Experience } from "@/types/experience";

interface ExperienceItemProps {
  experience: Experience;

  index: number;
}

export default function ExperienceItem({
  experience,
  index,
}: ExperienceItemProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.5,
      }}
      className="relative grid gap-8 md:grid-cols-2"
    >
      {/* Date */}

      <div
        className={`
          ${
            isEven
              ? "md:text-right"
              : "md:order-2"
          }
        `}
      >
        <p className="font-semibold text-primary">
          {experience.startDate} —{" "}
          {experience.endDate}
        </p>

        {experience.location && (
          <p className="mt-2 text-sm text-muted-foreground">
            {experience.location}
          </p>
        )}
      </div>

      {/* Content */}

      <div
        className={`
          ${
            isEven
              ? ""
              : "md:order-1"
          }
        `}
      >
        <h3 className="text-xl font-bold">
          {experience.role}
        </h3>

        <p className="mt-1 font-medium text-primary">
          {experience.company}
        </p>

        <p className="mt-4 text-muted-foreground">
          {experience.description}
        </p>

        <ul className="mt-5 space-y-3">
          {experience.responsibilities.map(
            (responsibility) => (
              <li
                key={responsibility}
                className="flex gap-3 text-sm text-muted-foreground"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />

                <span>
                  {responsibility}
                </span>
              </li>
            )
          )}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {experience.technologies.map(
            (technology) => (
              <span
                key={technology}
                className="
                  rounded-full
                  border
                  px-3
                  py-1
                  text-xs
                  text-muted-foreground
                "
              >
                {technology}
              </span>
            )
          )}
        </div>
      </div>
    </motion.article>
  );
}