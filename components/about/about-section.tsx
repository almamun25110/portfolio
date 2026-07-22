import Container from "@/components/shared/container";

import AboutContent from "./about-content";
import AboutImage from "./about-image";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 py-24"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <AboutImage />

          <AboutContent />
        </div>
      </Container>
    </section>
  );
}