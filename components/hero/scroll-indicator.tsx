"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div

      animate={{
        y: [0, 10, 0],
      }}

      transition={{
        repeat: Infinity,
        duration: 2,
      }}

      className="mt-20 flex justify-center"
    >
      <ChevronDown />
    </motion.div>
  );
}