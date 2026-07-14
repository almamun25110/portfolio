import Container from "@/components/shared/container";
import HeroContent from "./hero-content";
import HeroImage from "./hero-image";

export default function Hero() {
  return (
    <section className="
      relative
      overflow-hidden
      py-32"
    >
      <Container>
        <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-[120px]" >
          <HeroContent />
          <HeroImage />
        </div>
      </Container>
    </section>
  );
}