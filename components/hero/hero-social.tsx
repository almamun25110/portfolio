import Link from "next/link";
// import { Github, Linkedin, Mail } from "lucide-react";
import { Mail } from "lucide-react";

export default function HeroSocial() {
  return (
    <div className="mt-8 flex items-center gap-5">
      {/* <Link href="https://github.com/yourusername">
        <Github className="h-5 w-5" />
      </Link>

      <Link href="https://linkedin.com/in/yourusername">
        <Linkedin className="h-5 w-5" />
      </Link> */}

      <Link href="mailto:you@example.com">
        <Mail className="h-5 w-5" />
      </Link>
    </div>
  );
}