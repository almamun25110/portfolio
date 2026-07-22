"use client";

import Image from "next/image";

import { motion } from "framer-motion";

import { fadeIn } from "@/lib/animations";

export default function AboutImage() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
      variants={fadeIn}
      className="relative mx-auto w-full max-w-md"
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl border">
        <Image
          src="/images/profile.jpg"
          alt="Al Mamun"
          fill
          priority
          className="object-cover"
          sizes="(min-width: 1024px) 400px, 100vw"
        />
      </div>
    </motion.div>
  );
}