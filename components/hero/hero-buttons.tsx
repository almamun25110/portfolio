import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroButtons() {
  return (
    <div className="mt-8 flex flex-wrap gap-5">
      <Button asChild size="lg" variant="outline"
       >
        <Link href="/projects"
          className="flex items-center justify-center"
        >
          <span className="rounded-full
            border border-border 
            bg-muted 
            px-4 
            py-2 
            font-medium 
            text-muted-foreground 
            transition-all 
            duration-300
            hover:bg-primary 
            hover:text-primary-foreground"
          >
          View Projects
          </span>
          </Link>
      </Button>

      <Button asChild variant="outline" size="lg"
      >
        <Link href="/contact"
          className="flex items-center justify-center"
        >
          <span className="rounded-full
            border border-border 
            bg-muted 
            px-4 
            py-2 
            font-medium 
            text-muted-foreground 
            transition-all 
            duration-300 
            hover:bg-primary 
            hover:text-primary-foreground"
          >
          Contact Me
          </span>
        </Link>
      </Button>
    </div>
  );
} 