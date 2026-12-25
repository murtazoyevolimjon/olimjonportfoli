import { cn } from "@/lib/utils";

export const SectionHeading = ({ title, className }: { title: string; className?: string }) => (
  <h2 className={cn("mb-10 font-display text-4xl font-semibold tracking-tight md:text-5xl", className)}>
    {title}
  </h2>
);
