import Container from "@/components/shared/container";

import ContactInfo from "./contact-info";

import ContactForm from "./contact-form";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 py-24"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <ContactInfo />

          <div
            className="
              rounded-2xl
              border
              bg-card
              p-6
              sm:p-8
            "
          >
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}