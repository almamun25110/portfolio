"use client";

import Link from "next/link";

import { motion } from "framer-motion";

import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";

import { aboutData } from "@/data/about";

import { fadeUp } from "@/lib/animations";

export default function AboutContent() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
      variants={fadeUp}
      className="space-y-6"
    >
      <div>
        <p className="text-sm font-medium text-primary">
          About Me
        </p>

        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Hi, I'm {aboutData.name}
        </h2>

        <p className="mt-3 text-xl text-muted-foreground">
          {aboutData.role}
        </p>
      </div>

      <div className="space-y-4 text-muted-foreground">
        {aboutData.story.map((paragraph) => (
          <p key={paragraph}>
            {paragraph}
          </p>
        ))}
      </div>

      <Button asChild 
      className="flex hover:text-blue-700">
        <Link
          href={aboutData.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Download className="mr-2 h-4 w-4" />

          Download Resume
        </Link>
      </Button>
    </motion.div>
  );
}