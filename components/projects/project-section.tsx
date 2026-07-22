import Container from "@/components/shared/container";

import { projects } from "@/data/projects";

import FilterableProjects from "./filterable-projects";
import SectionHeading from "./section-heading";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ProjectSection() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  return (
    <section
      id="projects"
      className="py-24"
    >
      <Container>
        <SectionHeading
          title="Featured Projects"
          description="A collection of production-ready applications built with modern web technologies."
        />

        <FilterableProjects
          projects={featuredProjects}
        />
        <div className="mt-12 flex justify-center">
        <Button
          variant="outline"
          asChild
        >
        <Link href="/projects">
          View All Projects
        </Link>
        </Button>
        </div>
      </Container>
    </section>
  );
}