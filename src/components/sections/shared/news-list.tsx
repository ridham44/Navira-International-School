"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { NewsCard } from "@/components/sections/shared/news-card";
import { news, type NewsItem } from "@/content/school";
import { cn } from "@/lib/utils";

const categories: ("All" | NewsItem["category"])[] = ["All", "Announcement", "Event", "Article", "Achievement"];

export function NewsList() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const items = filter === "All" ? news : news.filter((n) => n.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter news" className="flex flex-wrap gap-2">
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
            {c === "All" ? "All updates" : `${c}s`}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((n) => (
            <motion.li
              layout
              key={n.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45 }}
            >
              <NewsCard item={n} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {items.length === 0 && (
        <p className="mt-12 rounded-2xl border border-dashed border-midnight/15 p-10 text-center text-haze">
          No {filter.toLowerCase()}s have been published yet. Achievements will be shared here as our students earn them.
        </p>
      )}
    </div>
  );
}
