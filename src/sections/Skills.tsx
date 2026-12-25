import { SectionHeading } from "@/components/ui/SectionHeading";

const groups = [
  { title: "Backend", items: ["Node.js", "NestJS", "Express", "REST", "Socket.io", "JWT / Passport"] },
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML / CSS"] },
  {
    title: "Databases and ORMs",
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQL", "Prisma", "Knex.js", "Sequelize", "Mongoose"],
  },
  { title: "Tools", items: ["Git / GitHub", "Docker", "CI/CD", "Jest"] },
  { title: "Familiar with", items: ["GraphQL", "Redis", "OAuth", "RabbitMQ", "AWS"] },
  { title: "Languages", items: ["Uzbek (native)", "English (B1)", "Russian (basic)"] },
];

export const Skills = () => (
  <section id="skills" className="py-16 md:py-20">
    <div className="mx-auto max-w-6xl px-6">
      <SectionHeading title="Skills" />
      <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.title}>
            <dt className="font-display text-xl font-semibold">{group.title}</dt>
            <dd translate={group.title === "Languages" ? undefined : "no"} className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="rounded-md bg-accent px-2.5 py-1 text-sm font-medium">
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
