import {
  Code2,
  Database,
  GitBranch,
  Globe,
  Server,
  Terminal,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import type { SkillIconName } from "@/types/skill";

interface SkillIconProps {
  name: SkillIconName;
}

export default function SkillIcon({
  name,
}: SkillIconProps) {
  switch (name) {
    case "react":
      return <Code2 />;

    case "nextjs":
      return <Globe />;

    case "typescript":
      return <Code2 />;

    case "tailwind":
      return <Code2 />;

    case "nodejs":
      return <Server />;

    case "express":
      return <Server />;

    case "api":
      return <Globe />;

    case "mongodb":
      return <Database />;

    case "postgresql":
      return <Database />;

    case "git":
      return <GitBranch />;

    case "github":
      return <FaGithub />;

    case "docker":
      return <Terminal />;

    default:
      return <Code2 />;
  }
}