import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroButtons() {
  return (
    <div className="mt-8 flex flex-wrap gap-4">
      <Button asChild size="lg">
        <Link href="/projects">View Projects</Link>
      </Button>

      <Button asChild variant="outline" size="lg">
        <Link href="/contact">Contact Me</Link>
      </Button>
    </div>
  );
}