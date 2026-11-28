"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { MenuItem } from "@/lib/types";
import { itemPrice } from "@/lib/types";
import { ratingFor } from "@/lib/food-flags";
import { useRecent } from "@/store/recent";
import { useItemModal } from "@/store/modal";
import { formatRs } from "@/lib/site";
import { ChevronLeft, ChevronRight, Star, Clock } from "lucide-react";

export function RecentlyViewed({ items }: { items: MenuItem[] }) {
  const [mounted, setMounted] = useState(false);
  const slugs = useRecent((s) => s.slugs);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    void useRecent.persist.rehydrate();
  }, []);

  const scroll = (dir: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * 260, behavior: "smooth" });
  };

  if (!mounted) return null;

  const recent = slugs
    .map((slug) => items.find((i) => i.slug === slug))
    .filter(Boolean) as MenuItem[];

  if (recent.length === 0) return null;

  return (
    <section className="py-10 sm:py-12 bg-white border-y border-border">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-tomato">
              Pick up where you left off
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1 flex items-center gap-2">
              Recently Viewed
              <Clock className="h-5 w-5 text-muted-foreground" />
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll(-1)}
              className="w-9 h-9 rounded-full bg-cream border border-border hover:bg-ink hover:text-white flex items-center justify-center transition"
              aria-label="Scroll recently viewed left"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-9 h-9 rounded-full bg-cream border border-border hover:bg-ink hover:text-white flex items-center justify-center transition"
              aria-label="Scroll recently viewed right"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={ref}
          className="flex gap-3 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2 -mx-4 px-4"
        >
          {recent.map((item, i) => (
            <RecentCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function RecentCard({ item, index }: { item: MenuItem; index: number }) {
  const openItem = useItemModal((s) => s.openItem);
  const { rating } = ratingFor(item.slug);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.04, 0.2) }}
      onClick={() => openItem(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && openItem(item)}
      aria-label={`View details for ${item.name}`}
      className="group snap-start shrink-0 w-[180px] sm:w-[200px] cursor-pointer rounded-2xl bg-cream border border-border hover:border-yellow hover:shadow-card overflow-hidden transition-all hover:-translate-y-1"
    >
      <div className="relative h-28 sm:h-32 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-1.5 py-0.5 text-[10px] font-bold shadow-sm">
          <Star className="h-2.5 w-2.5 fill-yellow text-yellow" />
          {rating.toFixed(1)}
        </span>
      </div>
      <div className="p-2.5">
        <h3 className="font-bold text-xs sm:text-sm leading-tight line-clamp-2">
          {item.name}
        </h3>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          {item.category.name}
        </p>
        <p className="font-extrabold text-sm mt-1.5 text-tomato">
          {formatRs(itemPrice(item))}
        </p>
      </div>
    </motion.div>
  );
}
