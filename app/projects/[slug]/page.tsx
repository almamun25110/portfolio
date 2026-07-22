import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { projects } from "@/data/projects";
import Container from "@/components/shared/container";
import TechBadge from "@/components/projects/tech-badge";
import { Button } from "@/components/ui/button";

import CaseStudySection from "@/components/projects/case-study-section";
import ProjectFeatures from "@/components/projects/project-features";
import ProjectChallenges from "@/components/projects/project-challenges";
import ProjectLessons from "@/components/projects/project-lessons";

interface ProjectDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Al Mamun`,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailsPage({
  params,
}: ProjectDetailsPageProps) {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main>
      <section className="py-20">
        <Container>
          {/* Back Link */}

          <Link
            href="/#projects"
            className="mb-10 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />

            Back to Projects
          </Link>

          {/* Header */}

          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-medium text-primary">
              {project.category}
            </p>

            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              {project.title}
            </h1>

            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              {project.description}
            </p>
          </div>

          {/* Image */}

          <div className="relative mt-12 aspect-video overflow-hidden rounded-2xl border">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>

          {/* Technologies */}

          <div className="mt-12">
            <h2 className="text-2xl font-bold">
              Technologies
            </h2>

            <div className="mt-5 flex flex-wrap gap-3">
              {project.technologies.map((technology) => (
                <TechBadge
                  key={technology}
                  label={technology}
                />
              ))}
            </div>
          </div>

          {/* Project Links */}

          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="mr-2 h-4 w-4" />

                Live Demo
              </a>
            </Button>

            <Button
              variant="outline"
              asChild
            >
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub className="mr-2 h-4 w-4" />

                View GitHub
              </a>
            </Button>
          </div>
          {/* Case Study Content */}

          <div className="mt-16">
            <CaseStudySection title="Project Overview">
              <p>{project.overview}</p>
            </CaseStudySection>

            <CaseStudySection title="The Problem">
              <p>{project.problem}</p>
            </CaseStudySection>

            <CaseStudySection title="The Solution">
              <p>{project.solution}</p>
            </CaseStudySection>

            <CaseStudySection title="Key Features">
             <ProjectFeatures
                features={project.features}
              />
            </CaseStudySection>

            <CaseStudySection title="Technical Architecture">
              <p>{project.architecture}</p>
             </CaseStudySection>

            <CaseStudySection title="Challenges & Solutions">
             <ProjectChallenges
               challenges={project.challenges}
              />
            </CaseStudySection>

            <CaseStudySection title="Lessons Learned">
            <ProjectLessons
             lessons={project.lessonsLearned}
            />
            </CaseStudySection>
          </div>
        </Container>
      </section>
    </main>
  );
}