import Link from "next/link";

const footerLinks = [
  {
    label: "About",
    href: "#about",
  },

  {
    label: "Skills",
    href: "#skills",
  },

  {
    label: "Experience",
    href: "#experience",
  },

  {
    label: "Projects",
    href: "#projects",
  },

  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Footer() {
  const currentYear =
    new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Link
            href="/"
            className="font-bold"
          >
            Al Mamun
          </Link>

          <p className="mt-2 text-sm text-muted-foreground">
            Building modern web experiences.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-4"
        >
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-muted-foreground sm:px-6 lg:px-8">
          © {currentYear} Al Mamun. All rights reserved.
        </div>
      </div>
    </footer>
  );
}