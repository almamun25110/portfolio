import Link from "next/link";

import Container from "@/components/shared/container";

import DesktopNav from "./desktop-nav";
import MobileNav from "./mobile-nav";
import ThemeToggle from "./theme-toggle";

import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight"
          >
            Al Mamun
          </Link>

          <DesktopNav />

          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />

            <Button asChild>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            </Button>
          </div>

          <MobileNav />
        </div>
      </Container>
    </header>
  );
}