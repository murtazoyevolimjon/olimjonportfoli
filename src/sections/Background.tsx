import { SectionHeading } from "@/components/ui/SectionHeading";

const timeline = [
  {
    period: "Jun 2026 – Present",
    title: "Frontend Developer",
    place: "IT Center, training center",
    description:
      "Teach an 8-month Frontend course to ~20 students aged 15+. Designed the full curriculum; students finish with a deployed project on Vercel.",
  },
  {
    period: "Sep 2025 – Apr 2026",
    title: "Full Stack bootcamp, Node.js + React.js",
    place: "Najot Ta'lim",
    description: "Foundation + Result programs, completed with a certificate.",
  },
  {
    period: "2023 – 2028 (expected)",
    title: "B.Sc. Computer Engineering",
    place: "Sharof Rashidov Samarkand State University",
    description: "Extramural 5-year program, studied alongside work.",
  },
];

export const Background = () => (
  <section id="experience" className="bg-muted py-16 md:py-20">
    <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <div>
        <SectionHeading title="Experience and education" className="mb-5" />
        <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
          I write the backend and the interface, and I teach what I use. Most of my work is
          REST APIs, role-based access and relational database design.
        </p>
      </div>

      <ol className="divide-y">
        {timeline.map((item) => (
          <li key={item.title} className="grid gap-1 py-6 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <p className="text-sm font-medium text-primary sm:pt-1">{item.period}</p>
            <div>
              <h3 className="font-display text-xl font-semibold">{item.title}</h3>
              <p className="mt-0.5 text-muted-foreground">{item.place}</p>
              <p className="mt-2 leading-relaxed">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
