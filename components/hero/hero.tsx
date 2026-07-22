import Container from "@/components/shared/container";
import HeroContent from "./hero-content";
import HeroImage from "./hero-image";

export default function Hero() {
  return (
    <section className="
      relative
      overflow-hidden
      py-24 lg:py-36
    ">
      <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-[120px]"></div>
      <div className="absolute bottom-10 right-20 h-72 w-72 rounded-full bg-violet-500/20 blur-[120px]"></div>
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <HeroContent />
          <HeroImage />
        </div>
      </Container>
    </section>
  );
}