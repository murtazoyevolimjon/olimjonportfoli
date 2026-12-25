import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";

const projects = [
  {
    title: "EduCRM",
    role: "Creator & Full-Stack Developer, 2026",
    description:
      "Live platform for learning centers with 450+ students and 20+ teachers. Attendance with automatic Telegram notices to parents, debt tracking and cashbox reports in Excel / PDF.",
    image: "/projects/educrm.jpg",
    tech: ["Node.js", "React / Next.js", "PostgreSQL"],
    demo: "https://educrm.dev",
  },
  {
    title: "StudyNext",
    role: "Frontend Developer, team of 2, 2026",
    description:
      "Directory of 124 universities across all 14 regions of Uzbekistan, with a score-based finder that shows grant and contract options.",
    image: "/projects/studynext.jpg",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    demo: "https://studynext.uz",
  },
  {
    title: "Training-center CRM",
    role: "Backend Developer, 2025",
    description:
      "Modular backend for an education center: students, courses, payments and attendance work independently and link where needed.",
    image: "/projects/crm.jpg",
    tech: ["NestJS", "PostgreSQL", "Prisma", "JWT"],
    demo: "https://crm-frontend-beta-inky.vercel.app/login",
    github: "https://github.com/murtazoyevolimjon/crm-backend",
  },
];

const linkClasses =
  "inline-flex items-center gap-1.5 rounded py-2 font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const Projects = () => (
  <section id="projects" className="py-16 md:py-20">
    <div className="mx-auto max-w-6xl px-6">
      <SectionHeading title="Projects" />

      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="group flex flex-col">
            <div className="overflow-hidden rounded-xl border">
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                width={1440}
                height={900}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>
            <h3 translate="no" className="mt-5 font-display text-2xl font-semibold">{project.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{project.role}</p>
            <p className="mt-3 leading-relaxed">{project.description}</p>
            <p translate="no" className="mt-3 text-sm text-muted-foreground">{project.tech.join(", ")}</p>
            <div className="mt-auto flex gap-6 pt-3">
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}: live site`}
                className={linkClasses}
              >
                Live site
                <ArrowUpRight size={18} />
              </a>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title}: source code`}
                  className={linkClasses}
                >
                  <GitHubIcon size={16} />
                  Code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
