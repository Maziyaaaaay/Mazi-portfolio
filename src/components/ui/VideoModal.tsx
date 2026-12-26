"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { asset } from "@/lib/asset";
import { EASE_CINE } from "@/lib/animations";

interface VideoModalProps {
  open: boolean;
  src: string | null;
  /** When set, embeds the YouTube player instead of a file. */
  youtubeId?: string | null;
  title?: string;
  onClose: () => void;
}

export default function VideoModal({
  open,
  src,
  youtubeId,
  title,
  onClose,
}: VideoModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (src || youtubeId) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE_CINE }}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-10"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title ?? "Video player"}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="absolute right-5 top-5 text-cream/70 transition-colors duration-300 hover:text-gold"
          >
            <X size={32} />
          </button>

          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_CINE }}
            className="w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            {title && (
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-gold">
                {title}
              </p>
            )}
            {/* Video only mounts when the modal opens — nothing preloads. */}
            {youtubeId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title={title ?? "Video player"}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="aspect-video max-h-[80vh] w-full rounded-sm bg-black"
              />
            ) : (
              <video
                src={asset(src!)}
                controls
                autoPlay
                playsInline
                className="max-h-[80vh] w-full rounded-sm bg-black"
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
