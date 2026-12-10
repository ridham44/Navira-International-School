"use client";

import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { useLayoutEffect, useMemo, useState } from "react";

import { media, type MediaKey } from "@/lib/media";
import { cn } from "@/lib/utils";

export type GalleryItem = { image: MediaKey; title: string; category: string };

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.category)))], [items]);
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const visible = filter === "All" ? items : items.filter((i) => i.category === filter);

  // Close the lightbox if the page is hidden by a navigation.
  useLayoutEffect(() => () => setOpen(null), []);

  const step = (d: 1 | -1) => setOpen((o) => (o === null ? o : (o + d + visible.length) % visible.length));
  const current = open !== null ? visible[open] : null;

  return (
    <div>
      <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={cn(
              "h-10 rounded-full border px-5 font-display text-sm transition-all",
              filter === c ? "border-midnight bg-midnight text-ivory" : "border-midnight/12 text-midnight hover:border-midnight/40",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {visible.map((it, i) => {
            const m = media[it.image];
            const ratio = typeof m.src === "string" ? 4 / 3 : m.src.width / m.src.height;
            return (
              <motion.li
                layout
                key={`${it.image}-${it.title}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="mb-5 break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block w-full overflow-hidden rounded-[1.5rem] bg-mist text-left"
                  style={{ aspectRatio: ratio }}
                  aria-label={`Open image: ${it.title}`}
                >
                  <Image
                    src={m.src}
                    alt={m.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-orbit)] group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span>
                      <span className="eyebrow block text-gold-soft">{it.category}</span>
                      <span className="mt-1 block font-display font-semibold text-ivory">{it.title}</span>
                    </span>
                    <span className="grid size-9 place-items-center rounded-full bg-ivory text-midnight">
                      <Plus className="size-4" />
                    </span>
                  </span>
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      <Dialog.Root open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-navy/92 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center p-4 outline-none sm:p-10"
          >
            {current && (
              <>
                <Dialog.Title className="sr-only">{current.title}</Dialog.Title>
                <div className="relative h-[72vh] w-full max-w-6xl">
                  <Image
                    key={current.image}
                    src={media[current.image].src}
                    alt={media[current.image].alt}
                    fill
                    sizes="100vw"
                    className="animate-in object-contain fade-in-0 zoom-in-95"
                  />
                </div>
                <div className="mt-6 flex w-full max-w-6xl items-center justify-between gap-4 text-ivory">
                  <div>
                    <p className="eyebrow text-gold-soft">{current.category}</p>
                    <p className="mt-1 font-display text-lg font-semibold">{current.title}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="mr-2 text-sm text-ivory/60 tabular-nums">
                      {(open ?? 0) + 1} / {visible.length}
                    </span>
                    <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="grid size-11 place-items-center rounded-full border border-white/20 hover:border-gold">
                      <ChevronLeft className="size-5" />
                    </button>
                    <button type="button" onClick={() => step(1)} aria-label="Next image" className="grid size-11 place-items-center rounded-full border border-white/20 hover:border-gold">
                      <ChevronRight className="size-5" />
                    </button>
                    <Dialog.Close aria-label="Close" className="grid size-11 place-items-center rounded-full bg-ivory text-midnight">
                      <Plus className="size-5 rotate-45" />
                    </Dialog.Close>
                  </div>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
