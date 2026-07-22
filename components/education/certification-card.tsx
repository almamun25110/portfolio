"use client";

import { motion } from "framer-motion";

import { Award, ExternalLink } from "lucide-react";

import Link from "next/link";

import { fadeUp } from "@/lib/animations";

import type { Certification } from "@/types/certification";

interface CertificationCardProps {
  certification: Certification;
}

export default function CertificationCard({
  certification,
}: CertificationCardProps) {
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
          <Award className="h-6 w-6" />
        </div>

        <div className="flex-1">
          <h3 className="text-xl font-bold">
            {certification.name}
          </h3>

          <p className="mt-2 font-medium text-primary">
            {certification.issuer}
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            Issued: {certification.issueDate}
          </p>

          {certification.description && (
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              {certification.description}
            </p>
          )}

          {certification.credentialUrl && (
            <Link
              href={certification.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-5
                inline-flex
                items-center
                gap-2
                text-sm
                font-medium
                text-primary
                hover:underline
              "
            >
              View Credential

              <ExternalLink className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}