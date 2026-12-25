"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { ArrowDown, FileText, Send } from "lucide-react";
import { CvModal } from "@/components/CvModal";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { contactUrls } from "@/lib/site";

const facts = [
  { value: "450+", label: "students managed in EduCRM" },
  { value: "124", label: "universities listed on StudyNext" },
  { value: "~20", label: "students in my Frontend course" },
];

const socials = [
  { label: "Telegram", href: contactUrls.telegram, icon: Send },
  { label: "GitHub", href: contactUrls.github, icon: GitHubIcon },
  { label: "LinkedIn", href: contactUrls.linkedin, icon: LinkedInIcon },
];

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export const Hero = () => {
  const [cvOpen, setCvOpen] = useState(false);
  const closeCv = useCallback(() => setCvOpen(false), []);

  return (
    <section className="overflow-hidden bg-brand text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-28 pb-14 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:pt-32 lg:pb-16">
        <div>
          <h1 translate="no" className="font-display text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl">
            Olimjon Murtazoyev
          </h1>
          <p className="mt-4 font-display text-2xl text-blue-100">Full-Stack Developer</p>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-blue-50">
            I build products for education with <span translate="no">Node.js, React / Next.js</span> and <span translate="no">PostgreSQL</span>.
            Two of them are live: EduCRM and StudyNext.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className={`inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 font-semibold text-brand transition-colors hover:bg-blue-50 ${focus}`}
            >
              View projects
              <ArrowDown size={18} />
            </a>
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className={`inline-flex h-12 items-center gap-2 rounded-lg border border-white/50 px-6 font-semibold transition-colors hover:bg-white/10 ${focus}`}
            >
              <FileText size={18} />
              View CV
            </button>
          </div>

          <div className="mt-6 -ml-3 flex">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className={`rounded-lg p-3 text-blue-100 transition-colors hover:bg-white/10 hover:text-white ${focus}`}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* The real products, bleeding off the right edge on wide screens */}
        <div className="lg:-mr-16 xl:-mr-28">
          <a
            href="https://educrm.dev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open EduCRM"
            className={`hero-shot ml-auto block w-[94%] overflow-hidden rounded-xl shadow-2xl shadow-blue-950/60 lg:w-full ${focus}`}
          >
            <Image
              src="/projects/educrm.jpg"
              alt="EduCRM home page with its sign-in form"
              width={1440}
              height={900}
              priority
              sizes="(max-width: 1024px) 94vw, 680px"
              className="aspect-[1440/790] w-full object-cover object-top"
            />
          </a>
          <a
            href="https://studynext.uz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open StudyNext"
            className={`hero-shot hero-shot-late relative -mt-[13%] block w-[58%] overflow-hidden rounded-xl shadow-2xl ring-4 shadow-blue-950/60 ring-brand lg:-ml-8 ${focus}`}
          >
            <Image
              src="/projects/studynext.jpg"
              alt="StudyNext university finder"
              width={1440}
              height={900}
              priority
              sizes="(max-width: 1024px) 58vw, 400px"
              className="aspect-[1440/790] w-full object-cover object-top"
            />
          </a>
        </div>
      </div>

      <div className="bg-brand-deep">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 gap-4 px-6 py-6 sm:gap-8">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
              <dd className="font-display text-3xl font-semibold sm:text-4xl">{fact.value}</dd>
              <dt className="order-last max-w-40 text-[13px] leading-snug text-blue-100 sm:text-sm">
                {fact.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>

      <CvModal open={cvOpen} onClose={closeCv} />
    </section>
  );
};
