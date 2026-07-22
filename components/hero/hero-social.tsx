import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function HeroSocial() {
  return (
    <div className="mt-8 flex items-center gap-5">
      <Link href="https://github.com/yourusername">
        <FaGithub className="h-5 w-5" />
      </Link>

      <Link href="https://linkedin.com/in/yourusername">
        <FaLinkedin className="h-5 w-5" />
      </Link>

      <Link href="mailto:you@example.com">
        <Mail className="h-5 w-5" />
      </Link>
    </div>
  );
}