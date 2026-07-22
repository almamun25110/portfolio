import Container from "@/components/shared/container";

import ExperienceTimeline from "./experience-timeline";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">
            My Journey
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Experience
          </h2>

          <p className="mt-4 text-muted-foreground">
            My professional journey and the experiences that shaped my development career.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <ExperienceTimeline />
        </div>
      </Container>
    </section>
  );
}