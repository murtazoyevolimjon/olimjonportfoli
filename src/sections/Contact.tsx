"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Mail, Phone, Send } from "lucide-react";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/BrandIcons";
import { EMAIL, contactUrls } from "@/lib/site";

const links = [
  { label: "Phone", value: "+998 88 579 03 09", href: contactUrls.phone, icon: Phone },
  { label: "LinkedIn", value: "Olimjon Murtazoyev", href: contactUrls.linkedin, icon: LinkedInIcon, external: true },
  { label: "GitHub", value: "murtazoyevolimjon", href: contactUrls.github, icon: GitHubIcon, external: true },
  { label: "Instagram", value: "@murtazoyev0limjon", href: contactUrls.instagram, icon: InstagramIcon, external: true },
];

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const action = `inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/50 px-4 text-sm font-semibold transition-colors hover:bg-white/10 ${focus}`;

/** mailto: does nothing when no mail app is set up, so offer two ways around it */
const EmailActions = () => {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="mt-3 flex flex-wrap gap-3">
      <button type="button" onClick={copy} className={action}>
        {status === "copied" ? <Check size={16} /> : <Copy size={16} />}
        <span aria-live="polite">
          {status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Copy email"}
        </span>
      </button>
      <a href={contactUrls.gmail} target="_blank" rel="noopener noreferrer" className={action}>
        <Mail size={16} />
        Open Gmail
      </a>
    </div>
  );
};

export const Contact = () => (
  <section id="contact" className="bg-brand py-16 text-white md:py-20">
    <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">Contact</h2>
        <p className="mt-4 max-w-md text-lg text-blue-50">
          I&apos;m based in Samarkand, Uzbekistan. Telegram gets the fastest reply.
        </p>
        <a
          href={contactUrls.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-7 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 font-semibold text-brand transition-colors hover:bg-blue-50 ${focus}`}
        >
          <Send size={18} />
          Message on Telegram
        </a>
        <div className="mt-8">
          <a
            href={contactUrls.email}
            className={`rounded text-[15px] font-medium [overflow-wrap:anywhere] underline-offset-4 hover:underline sm:text-lg ${focus}`}
          >
            {EMAIL}
          </a>
          <EmailActions />
        </div>
      </div>

      <ul className="divide-y divide-white/20 self-center">
        {links.map(({ label, value, href, icon: Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              className={`flex items-center gap-4 rounded py-4 underline-offset-4 hover:underline ${focus}`}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon size={20} />
              <span className="w-20 shrink-0 text-sm text-blue-100">{label}</span>
              <span className="min-w-0 font-medium [overflow-wrap:anywhere]">{value}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
