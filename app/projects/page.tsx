import Container from "@/components/shared/container";

import { projects } from "@/data/projects";

import FilterableProjects from "@/components/projects/filterable-projects";

import SectionHeading from "@/components/projects/section-heading";

export const metadata = {
  title: "Projects | Al Mamun",
  description:
    "Explore my full-stack web development projects and case studies.",
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="py-24">
        <Container>
          <SectionHeading
            title="All Projects"
            description="Explore a collection of full-stack applications, frontend experiences, and backend systems."
          />

          <FilterableProjects
            projects={projects}
          />
        </Container>
      </section>
    </main>
  );
}