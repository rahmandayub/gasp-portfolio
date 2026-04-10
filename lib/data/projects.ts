import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    description: "Full-featured online store with cart, payments, and admin dashboard.",
    longDescription: `Built a complete e-commerce solution with product catalog, shopping cart, Stripe payment integration, and an admin dashboard for inventory management. Features include user authentication, order tracking, real-time stock updates, and a responsive checkout flow.

The platform handles 10k+ daily transactions with optimized database queries and caching. Admin features include product CRUD, order management, sales analytics, and customer communication tools.`,
    technologies: ["Next.js", "PostgreSQL", "Prisma", "Stripe", "tRPC", "Tailwind CSS"],
    githubUrl: "https://github.com/example/ecommerce",
    liveUrl: "https://ecommerce-demo.example.com",
    images: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    ],
    featured: true,
  },
  {
    slug: "task-management-app",
    title: "Task Management SaaS",
    description: "Collaborative task board with real-time updates and team features.",
    longDescription: `A project management tool inspired by Trello and Linear. Supports Kanban boards, timeline views, team assignments, and real-time collaboration via WebSockets.

Key features include drag-and-drop task management, custom fields, automated notifications, role-based access control, and integration with GitHub and Slack. Built with performance in mind — handles 100+ concurrent users per workspace.`,
    technologies: ["React", "Node.js", "Redis", "Socket.io", "MongoDB", "Docker"],
    githubUrl: "https://github.com/example/task-app",
    liveUrl: "https://task-app.example.com",
    images: [
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&h=500&fit=crop",
    ],
    featured: true,
  },
  {
    slug: "analytics-dashboard",
    title: "Analytics Dashboard",
    description: "Real-time data visualization with custom chart widgets.",
    longDescription: `A business intelligence dashboard providing real-time analytics for e-commerce businesses. Features customizable chart widgets, date range filtering, export to CSV/PDF, and automated email reports.

The backend processes millions of events daily using a streaming pipeline. The frontend uses virtualized lists and memoization for smooth performance with large datasets.`,
    technologies: ["Next.js", "D3.js", "ClickHouse", "GraphQL", "Apollo", "Redis"],
    githubUrl: "https://github.com/example/analytics",
    liveUrl: "https://analytics.example.com",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    ],
    featured: true,
  },
  {
    slug: "portfolio-cms",
    title: "Headless CMS for Creatives",
    description: "Content management system designed for creative portfolios.",
    longDescription: `A headless CMS built for designers, photographers, and artists who need to showcase their work beautifully. Features include drag-and-drop portfolio builder, image optimization with CDN, custom domains, and SEO tools.

The media library supports bulk uploads, automatic image optimization, and lazy loading. Integration with popular platforms like Behance, Dribbble, and Instagram for automatic content syncing.`,
    technologies: ["Remix", "Sanity", "Cloudinary", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/example/cms",
    liveUrl: "https://cms.example.com",
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=500&fit=crop",
    ],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getAllTechnologies(): string[] {
  const techs = new Set<string>();
  projects.forEach((p) => p.technologies.forEach((t) => techs.add(t)));
  return Array.from(techs).sort();
}
