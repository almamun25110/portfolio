'use client'

import AvailabilityBadge from "./availability-badge";
import HeroButtons from "./hero-buttons";
import HeroSocial from "./hero-social";
import { motion } from "framer-motion";

import { fadeUp } from "@/lib/motion";

export default function HeroContent() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeUp}
    >
      <AvailabilityBadge />

      <p className="mt-8 text-lg text-muted-foreground">
        Hi, I'm
      </p>

      <h1 className="mt-2 text-5xl font-extrabold tracking-tight lg:text-7xl">
        <span className="bg-linear-to-r from-blue-500 via-cyan-500 to-violet-500 bg-clip-text text-transparent">
          Al Mamun
        </span>
      </h1>

      <h2 className="mt-5 text-2xl font-semibold text-primary">
        Full Stack Web Developer
      </h2>

      <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
        I build fast, scalable, production-ready web applications
        using Next.js, TypeScript, Node.js, MongoDB and modern web
        technologies.
      </p>

      <HeroButtons />

      <HeroSocial />
    </motion.div>
  );
}