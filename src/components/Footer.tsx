import { Mail, Phone, Send } from "lucide-react";
import Link from "next/link";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/BrandIcons";
import { contactUrls } from "@/lib/site";

const socials = [
  { label: "Telegram", href: contactUrls.telegram, icon: Send, external: true },
  { label: "Instagram", href: contactUrls.instagram, icon: InstagramIcon, external: true },
  { label: "LinkedIn", href: contactUrls.linkedin, icon: LinkedInIcon, external: true },
  { label: "GitHub", href: contactUrls.github, icon: GitHubIcon, external: true },
  { label: "Email", href: contactUrls.email, icon: Mail, external: false },
  { label: "Phone", href: contactUrls.phone, icon: Phone, external: false },
];

export const Footer = () => {
  return (
    <footer className="border-t py-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tighter">
              <span className="text-gradient">OM.</span>
            </h3>
            <p className="text-sm text-muted-foreground">
              Building scalable and interactive web applications with passion and precision.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <nav aria-label="Footer" className="flex flex-col space-y-2 text-sm text-muted-foreground">
              <Link href="#about" className="hover:text-primary">About</Link>
              <Link href="#experience" className="hover:text-primary">Experience</Link>
              <Link href="#projects" className="hover:text-primary">Projects</Link>
              <Link href="#contact" className="hover:text-primary">Contact</Link>
            </nav>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Connect</h4>
            <div className="-ml-2 flex flex-wrap">
              {socials.map(({ label, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  className="p-2 transition-colors hover:text-primary"
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Olimjon Murtazoyev. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
