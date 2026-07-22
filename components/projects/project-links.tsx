import { ExternalLink, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import Link from "next/link";

interface ProjectLinksProps {
  slug: string;
  githubUrl: string;
  liveUrl: string;
}

export default function ProjectLinks({
  slug,
  githubUrl,
  liveUrl,
}: ProjectLinksProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild>
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open live demo"
        >
          <ExternalLink className="mr-2 h-4 w-4" />
          Live Demo
        </a>
      </Button>

      <Button variant="outline" asChild>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open GitHub repository"
        >
          <FaGithub className="mr-2 h-4 w-4" />
          GitHub
        </a>
      </Button>

      <Button
        variant="secondary"
        asChild
      >
        <Link
          href={`/projects/${slug}`}
        >
          <ArrowUpRight className="mr-2 h-4 w-4" />
          Case Study
        </Link>
      </Button>
    </div>
  );
}