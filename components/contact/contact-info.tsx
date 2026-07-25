import {
  Mail,
  MapPin,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { contactInfo } from "@/data/contact";

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-primary">
          Get In Touch
        </p>

        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Let's Work Together
        </h2>

        <p className="mt-4 leading-7 text-muted-foreground">
          Have a project in mind or want to discuss an opportunity?
          Feel free to reach out. I'd love to hear from you.
        </p>
      </div>

      <div className="space-y-5">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Mail className="h-5 w-5" />
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Email
            </p>

            <a
              href={`mailto:${contactInfo.email}`}
              className="font-medium hover:text-primary"
            >
              {contactInfo.email}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <MapPin className="h-5 w-5" />
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Location
            </p>

            <p className="font-medium">
              {contactInfo.location}
            </p>
          </div>
        </div>
      </div>

      <div>
        <p className="text-sm text-muted-foreground">
          Connect with me
        </p>

        <div className="mt-4 flex gap-3">
          {contactInfo.socialLinks.map((social) => {
            const Icon =
              social.name === "FaGitHub"
                ? FaGithub
                : FaLinkedin;

            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-lg
                  border
                  transition-colors
                  hover:bg-primary
                  hover:text-primary-foreground
                "
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}