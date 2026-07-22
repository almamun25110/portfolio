import type { Experience } from "@/types/experience";

export const experiences: Experience[] = [
  {
    id: "full-stack-developer",

    company: "Company Name",

    role: "Full-Stack Web Developer",

    location: "Remote",

    startDate: "2024",

    endDate: "Present",

    description:
      "Building modern and scalable full-stack web applications for real-world users.",

    responsibilities: [
      "Developed responsive user interfaces using React and Next.js.",

      "Built secure and scalable backend APIs.",

      "Designed database schemas and implemented CRUD operations.",

      "Improved application performance and user experience.",
    ],

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
    ],
  },

  {
    id: "frontend-developer",

    company: "Previous Company",

    role: "Frontend Developer",

    location: "Remote",

    startDate: "2023",

    endDate: "2024",

    description:
      "Focused on building modern and responsive frontend experiences.",

    responsibilities: [
      "Built reusable React components.",

      "Created responsive layouts using Tailwind CSS.",

      "Integrated frontend applications with REST APIs.",

      "Collaborated with designers and backend developers.",
    ],

    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "REST API",
    ],
  },
];