"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/constants/navigation";

export default function MobileNav() {
  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open Menu"
          >
            <Menu />
          </Button>
        </SheetTrigger>

        <SheetContent side="right">
          <div className="mt-10 flex flex-col gap-6">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-lg font-medium"
              >
                {item.title}
              </Link>
            ))}

            <Button className="mt-6">
              Resume
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}