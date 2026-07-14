import Image from "next/image";

export default function HeroImage() {
  return (
    <div className="flex justify-center">
      <Image
        src="/developer.svg"
        alt="Developer Illustration"
        width={520}
        height={520}
        priority
      />
    </div>
  );
}