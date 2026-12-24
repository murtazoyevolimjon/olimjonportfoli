"use client";

import { useEffect, useState, type ComponentType } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/BrandIcons";
import { EMAIL, contactUrls } from "@/lib/site";
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";

type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: ComponentType<{ size?: number }>;
  note?: string;
  external?: boolean;
};

const links: ContactLink[] = [
  {
    label: "Telegram",
    value: "@Olimjon_Otabekovich",
    href: contactUrls.telegram,
    icon: Send,
    note: "Fastest reply",
    external: true,
  },
  { label: "Email", value: EMAIL, href: contactUrls.email, icon: Mail },
  { label: "Phone", value: "+998 88 579 03 09", href: contactUrls.phone, icon: Phone },
  {
    label: "Instagram",
    value: "@murtazoyev0limjon",
    href: contactUrls.instagram,
    icon: InstagramIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Olimjon Murtazoyev",
    href: contactUrls.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: "GitHub",
    value: "murtazoyevolimjon",
    href: contactUrls.github,
    icon: GitHubIcon,
    external: true,
  },
];

const actionClasses =
  "inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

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
    <div className="relative z-10 mt-3 flex flex-wrap gap-2">
      <button type="button" onClick={copy} className={actionClasses}>
        {status === "copied" ? <Check size={14} /> : <Copy size={14} />}
        <span aria-live="polite">
          {status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Copy"}
        </span>
      </button>
      <a href={contactUrls.gmail} target="_blank" rel="noopener noreferrer" className={actionClasses}>
        <Mail size={14} />
        <span>Open Gmail</span>
      </a>
    </div>
  );
};

export const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a project in mind or want to collaborate? Feel free to reach out!"
        />

        <div className="mx-auto max-w-4xl space-y-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center text-muted-foreground"
          >
            I&apos;m based in Samarkand, Uzbekistan, currently looking for new opportunities, and my inbox is always open.
            Whether you have a question or just want to say hi, I&apos;ll get back to you as soon as I can.
          </motion.p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {links.map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative flex items-center gap-3 rounded-xl border border-primary/10 bg-background/50 p-4 backdrop-blur transition-[translate,border-color,box-shadow] hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 sm:gap-4 sm:p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon size={22} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <span>{link.label}</span>
                      {link.note && (
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                          {link.note}
                        </span>
                      )}
                    </p>
                    {/* after:inset-0 makes the whole card clickable */}
                    <a
                      href={link.href}
                      aria-label={`${link.label}: ${link.value}`}
                      className="text-[13px] font-medium [overflow-wrap:anywhere] after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring sm:text-base"
                      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {link.value}
                    </a>
                    {link.label === "Email" && <EmailActions />}
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="hidden shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary sm:block"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
