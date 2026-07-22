"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface ProjectImageProps {
  src: string;
  alt: string;
  featured?: boolean;
}

export default function ProjectImage({
  src,
  alt,
  featured = false,
}: ProjectImageProps) {
  return (
    <div className="relative aspect-video overflow-hidden">
      <motion.div
        className="h-full w-full"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Dark overlay */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-linear-to-t
          from-black/40
          via-transparent
          to-transparent
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
      />

      {featured && (
        <span
          className="
            absolute
            left-4
            top-4
            rounded-full
            bg-primary
            px-3
            py-1
            text-xs
            font-semibold
            text-primary-foreground
          "
        >
          Featured
        </span>
      )}
    </div>
  );
}