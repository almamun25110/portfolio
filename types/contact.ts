export interface SocialLink {
  name: string;

  href: string;

  label: string;
}

export interface ContactInfo {
  email: string;

  location: string;

  availability: string;

  socialLinks: SocialLink[];
}