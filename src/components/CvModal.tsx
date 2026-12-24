"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

export const CV_URL = "/Olimjon_Murtazoyev_CV.pdf";
export const CV_FILENAME = "Olimjon_Murtazoyev_CV.pdf";

type Props = { open: boolean; onClose: () => void };

export const CvModal = ({ open, onClose }: Props) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Esc bilan yopish, orqa fon scroll bo'lmasligi va fokusni oyna ichida ushlash
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const items = dialogRef.current?.querySelectorAll<HTMLElement>("[data-dialog-action]");
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !dialogRef.current?.contains(active);
      if (e.shiftKey && (active === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-2 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume"
        >
          <motion.div
            className="flex h-full w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-primary/20 bg-background shadow-2xl"
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
              <span className="font-semibold">Resume — Olimjon Murtazoyev</span>
              <div className="flex items-center gap-2">
                <a
                  href={CV_URL}
                  download={CV_FILENAME}
                  data-dialog-action
                  className={buttonClasses("primary", "sm")}
                >
                  <Download size={16} className="mr-1.5" />
                  <span>Download</span>
                </a>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open in new tab"
                  title="Open in new tab"
                  data-dialog-action
                  className={buttonClasses("ghost", "sm")}
                >
                  <ExternalLink size={16} />
                </a>
                <button
                  ref={closeRef}
                  data-dialog-action
                  onClick={onClose}
                  aria-label="Close"
                  className={buttonClasses("ghost", "sm")}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Telefonlarda brauzer PDF'ni ichkarida ko'rsatmasligi mumkin —
                shuning uchun ostida zaxira havola bor */}
            <object data={`${CV_URL}#view=FitH`} type="application/pdf" className="h-full w-full flex-1">
              <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                <p className="text-muted-foreground">
                  Your browser can&apos;t show the PDF here.
                </p>
                <a href={CV_URL} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "md")}>
                  <ExternalLink size={16} className="mr-2" />
                  <span>Open resume</span>
                </a>
              </div>
            </object>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
