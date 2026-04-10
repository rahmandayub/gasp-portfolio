const techColorMap: Record<string, string> = {
  "Next.js": "bg-yellow",
  React: "bg-yellow",
  "Tailwind CSS": "bg-yellow",
  Vue: "bg-yellow",
  TypeScript: "bg-blue",
  "Node.js": "bg-blue",
  Go: "bg-blue",
  Python: "bg-blue",
  GraphQL: "bg-blue",
  "REST APIs": "bg-blue",
  PostgreSQL: "bg-red",
  MongoDB: "bg-red",
  Redis: "bg-red",
  Prisma: "bg-red",
  Docker: "bg-green",
  AWS: "bg-green",
  Vercel: "bg-green",
  "CI/CD": "bg-green",
  "GitHub Actions": "bg-green",
  Terraform: "bg-green",
  "Socket.io": "bg-pink",
  D3: "bg-pink",
  GSAP: "bg-pink",
};

interface BrutalistBadgeProps {
  tech: string;
}

export function BrutalistBadge({ tech }: BrutalistBadgeProps) {
  const colorClass = techColorMap[tech] || "bg-pink";

  return (
    <span
      className={`inline-block ${colorClass} border-2 border-black font-mono text-xs font-medium px-2.5 py-1`}
    >
      {tech}
    </span>
  );
}
