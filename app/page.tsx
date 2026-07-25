import AboutSection from "@/components/about/about-section";
import ContactSection from "@/components/contact/contact-section";
import EducationSection from "@/components/education/education-section";
import ExperienceSection from "@/components/experience/experience-section";
import Hero from "@/components/hero/hero";
import ProjectSection from "@/components/projects/project-section";
import SkillsSection from "@/components/skills/skills-section";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <ProjectSection />
      <ContactSection />
    </main>
  );
}