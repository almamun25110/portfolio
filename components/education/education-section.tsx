import Container from "@/components/shared/container";

import { education } from "@/data/education";

import { certifications } from "@/data/certifications";

import EducationCard from "./education-card";

import CertificationCard from "./certification-card";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="py-24"
    >
      <Container>
        {/* Section Header */}

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">
            Education & Certifications
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Learning & Growth
          </h2>

          <p className="mt-4 text-muted-foreground">
            My academic background and professional certifications.
          </p>
        </div>

        {/* Education */}

        <div className="mt-16">
          <h3 className="mb-6 text-2xl font-bold">
            Education
          </h3>

          <div className="grid gap-6">
            {education.map((item) => (
              <EducationCard
                key={item.id}
                education={item}
              />
            ))}
          </div>
        </div>

        {/* Certifications */}

        <div className="mt-20">
          <h3 className="mb-6 text-2xl font-bold">
            Certifications
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {certifications.map(
              (certification) => (
                <CertificationCard
                  key={certification.id}
                  certification={certification}
                />
              )
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}