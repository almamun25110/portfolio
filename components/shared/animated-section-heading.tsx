"use client";

import { motion } from "framer-motion";

import { fadeUp } from "@/lib/animations";

interface AnimatedSectionHeadingProps {
  eyebrow: string;

  title: string;

  description: string;
}

export default function AnimatedSectionHeading({
  eyebrow,
  title,
  description,
}: AnimatedSectionHeadingProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.3,
      }}
      variants={fadeUp}
      className="mx-auto max-w-2xl text-center"
    >
      <p className="text-sm font-medium text-primary">
        {eyebrow}
      </p>

      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>

      <p className="mt-4 text-muted-foreground">
        {description}
      </p>
    </motion.div>
  );
}