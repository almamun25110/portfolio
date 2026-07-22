"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroImage() {
  return (
    <motion.div
      animate={{
        y: [0, -12, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
      }}
      className="flex justify-center"
    >
      <Image
        src="/developer.svg"
        width={520}
        height={520}
        alt="Developer"
      />
    </motion.div>
  );
}