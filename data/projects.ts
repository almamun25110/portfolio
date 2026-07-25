import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: 1,
    slug: "ai-saas-platform",
    title: "AI SaaS Platform",
    shortDescription: "Modern AI application powered by OpenAI.",
    description:
      "A production-ready AI SaaS platform built with Next.js, TypeScript and MongoDB.",

    image: "/projects/ai-saas.jpg",

    technologies: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "OpenAI",
    ],

    githubUrl: "https://github.com/yourusername/ai-saas",

    liveUrl: "https://ai.yoursite.com",

    featured: true,
    category: "full-stack",

    createdAt: "2026",

     overview:
      "AI SaaS Platform is a full-stack application designed to provide users with an intelligent AI-powered workspace. The platform combines authentication, AI interaction, user management and a scalable backend architecture.",

    problem:
      "Many users need access to AI tools but existing solutions often provide a poor user experience, limited customization and disconnected workflows. The goal was to build a centralized platform where users could interact with AI through a clean and intuitive interface.",

    solution:
      "I built a modern full-stack SaaS application with a responsive interface, secure authentication, AI-powered features and a scalable database architecture. The application separates the frontend, business logic and data layer to make future development easier.",

     features: [
      {
        title: "AI Chat",
        description:
          "Users can interact with an AI assistant through a clean conversational interface.",
      },

      {
        title: "Authentication",
        description:
          "Secure user authentication protects private user data and application features.",
      },

      {
        title: "Dashboard",
        description:
          "Users can manage their account and access application features from a centralized dashboard.",
      },

      {
        title: "Responsive UI",
        description:
          "The application works smoothly across desktop, tablet and mobile devices.",
      },
    ], 
    architecture:
      "The application uses Next.js for the frontend and server-side functionality. MongoDB is used for data persistence, while the AI integration handles intelligent user interactions. The system follows a modular architecture that separates UI components, business logic and data access.",

    challenges: [
      {
        challenge:
          "Managing asynchronous AI responses efficiently.",

        solution:
          "The application uses a structured request and response flow to handle AI interactions and provide a smooth user experience.",
      },

      {
        challenge:
          "Keeping user data secure.",

        solution:
          "Authentication and protected server-side operations are used to prevent unauthorized access to private data.",
      },
    ],
     lessonsLearned: [
      "How to structure a scalable Next.js application.",
      "How to integrate AI functionality into a full-stack application.",
      "How to separate reusable UI components from business logic.",
      "How to design a project for future scalability.",
    ],
  },

  {
    id: 2,
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    shortDescription: "Complete online shopping experience.",
    description:
      "Modern ecommerce application with Stripe payments and dashboard.",

    image: "/projects/ecommerce.jpg",

    technologies: [
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "Stripe",
    ],

    githubUrl: "https://github.com/yourusername/ecommerce",

    liveUrl: "https://shop.yoursite.com",

    featured: true,
    category: "full-stack",

    createdAt: "2026",
     overview:
      "A modern ecommerce platform designed to provide a complete online shopping experience.",

    problem:
      "Small businesses need a simple but powerful ecommerce platform where customers can discover products, manage their cart and complete payments.",

    solution:
      "The platform provides product browsing, authentication, shopping cart functionality and secure online payments.",

    features: [
      {
        title: "Product Management",
        description:
          "Products can be managed through a structured system.",
      },

      {
        title: "Shopping Cart",
        description:
          "Users can add products and manage their cart before checkout.",
      },

      {
        title: "Online Payments",
        description:
          "The platform integrates secure online payment functionality.",
      },
    ],

    architecture:
      "The application uses Next.js for the application layer, PostgreSQL for persistent data storage and Prisma as the database ORM.",

    challenges: [
      {
        challenge:
          "Managing product and cart data.",

        solution:
          "A structured database schema was designed to keep product and order data organized.",
      },
    ],

    lessonsLearned: [
      "How to design ecommerce data structures.",
      "How to integrate payment functionality.",
      "How to create scalable full-stack features.",
    ],
  },

   {
    id: 3,
    slug: "portfolio-website",
    title: "Portfolio Website",
    shortDescription: "Personal portfolio to showcase projects and skills.",
    description:
      "A personal portfolio website built with Next.js and Tailwind CSS to showcase projects, skills and experience.",

    image: "/projects/portfolio.jpg",

    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],

    githubUrl: "https://github.com/yourusername/portfolio",

    liveUrl: "https://yourname.com/portfolio",

    featured: true,
    category: "full-stack",

    createdAt: "2026",
     overview:
      "A modern portfolio website designed to showcase projects, skills and experience.",

    problem:
      "Individuals need a professional online presence to display their work and attract opportunities.",
    solution:
      "The platform provides a clean, responsive interface to showcase projects and skills effectively.",

    features: [
      {
        title: "Project Showcase",
        description:
          "Users can display their projects with detailed descriptions and images.",
      },

      {
        title: "Skills Display",
        description:
          "Users can showcase their skills and expertise in a structured manner.",
      },
    ],

    architecture:
      "The application uses Next.js for the application layer, PostgreSQL for persistent data storage and Prisma as the database ORM.",

    challenges: [
      {
        challenge:
          "Managing project and skill data.",

        solution:
          "A structured database schema was designed to keep project and skill data organized.",
      },
    ],

    lessonsLearned: [
      "How to design portfolio data structures.",
      "How to create a responsive UI.",
      "How to build a scalable full-stack application.",
    ],
  },
];