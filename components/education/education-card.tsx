"use client";

import { motion } from "framer-motion";

import { GraduationCap } from "lucide-react";

import { fadeUp } from "@/lib/animations";

import type { Education } from "@/types/education";

interface EducationCardProps {
  education: Education;
}

export default function EducationCard({
  education,
}: EducationCardProps) {
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
      variants={fadeUp}
      whileHover={{
        y: -4,
      }}
      className="
        rounded-2xl
        border
        bg-card
        p-6
        transition-shadow
        duration-300
        hover:shadow-lg
      "
    >
      <div className="flex gap-4">
        <div
          className="
            flex
            h-12
            w-12
            shrink-0
            items-center
            justify-center
            rounded-lg
            bg-primary/10
            text-primary
          "
        >
          <GraduationCap className="h-6 w-6" />
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold">
            {education.degree}
          </h3>

          {education.field && (
            <p className="text-muted-foreground">
              {education.field}
            </p>
          )}

          <p className="font-medium text-primary">
            {education.institution}
          </p>

          <p className="text-sm text-muted-foreground">
            {education.startDate} — {education.endDate}
          </p>

          <p className="text-sm leading-6 text-muted-foreground">
            {education.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}