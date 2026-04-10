import { ResumeData } from "@/types";

export const resume: ResumeData = {
  name: "Your Name",
  headline: "Full Stack Web Developer",
  summary: "I build performant, accessible web applications from front to back. Experienced with modern JavaScript frameworks, database design, API architecture, and deployment infrastructure. Passionate about clean code, great UX, and shipping products that solve real problems.",
  skills: [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Vue.js"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Python", "Go", "tRPC", "GraphQL", "REST APIs"],
    },
    {
      category: "Database",
      items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Drizzle"],
    },
    {
      category: "Infrastructure",
      items: ["Docker", "AWS", "Vercel", "CI/CD", "GitHub Actions", "Terraform"],
    },
  ],
  experience: [
    {
      title: "Senior Full Stack Developer",
      organization: "Tech Company Inc.",
      period: "2023 - Present",
      description: "Leading development of customer-facing features across the full stack. Architected migration from monolith to microservices. Mentoring junior developers and establishing coding standards.",
      technologies: ["Next.js", "PostgreSQL", "GraphQL", "Docker"],
    },
    {
      title: "Full Stack Developer",
      organization: "StartupXYZ",
      period: "2021 - 2023",
      description: "Built the core product from scratch including authentication, payment processing, real-time collaboration features, and admin dashboard. Grew platform from 0 to 10k+ users.",
      technologies: ["React", "Node.js", "MongoDB", "Redis", "Socket.io"],
    },
    {
      title: "Frontend Developer",
      organization: "Digital Agency",
      period: "2019 - 2021",
      description: "Developed responsive web applications for clients across e-commerce, healthcare, and education sectors. Focused on performance optimization and accessibility.",
      technologies: ["React", "TypeScript", "SCSS", "WordPress"],
    },
  ],
  education: [
    {
      title: "B.S. Computer Science",
      organization: "University Name",
      period: "2015 - 2019",
      description: "Focus on software engineering, algorithms, and web technologies.",
    },
  ],
};
