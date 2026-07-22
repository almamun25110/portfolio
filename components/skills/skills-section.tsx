import Container from "@/components/shared/container";

import { skills } from "@/data/skills";

import { skillCategories } from "@/data/skill-categories";

import type { SkillCategory } from "@/types/skill";

import SkillCategoryComponent from "./skill-category";

const categoryOrder: SkillCategory[] = [
  "frontend",
  "backend",
  "database",
  "tools",
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-24"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">
            My Skills
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Technologies I Work With
          </h2>

          <p className="mt-4 text-muted-foreground">
            A collection of technologies and tools I use to build modern full-stack applications.
          </p>
        </div>

        <div className="mt-16 space-y-16">
          {categoryOrder.map((category) => {
            const categorySkills = skills.filter(
              (skill) =>
                skill.category === category
            );

            const categoryConfig =
              skillCategories[category];

            return (
              <SkillCategoryComponent
                key={category}
                title={categoryConfig.label}
                description={
                  categoryConfig.description
                }
                skills={categorySkills}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}