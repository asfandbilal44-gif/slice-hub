"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { MenuItem } from "@/lib/types";
import { itemPrice } from "@/lib/types";
import { ratingFor, POPULAR_SLUGS } from "@/lib/food-flags";
import { useCart } from "@/store/cart";
import { useItemModal } from "@/store/modal";
import { formatRs } from "@/lib/site";
import { ChevronLeft, ChevronRight, Plus, Check, Star, Flame } from "lucide-react";

export function PopularNow({ items }: { items: MenuItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * 260, behavior: "smooth" });
  };

  // Keep the curated order, only include items that exist
  const popular = POPULAR_SLUGS.map(
    (slug) => items.find((i) => i.slug === slug)
  ).filter(Boolean) as MenuItem[];

  if (popular.length === 0) return null;

  return (
    <section id="popular" className="py-12 sm:py-16 bg-ink text-white overflow-hidden">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-yellow">
              Most Ordered
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
              Popular This Week
            </h2>
            <p className="text-sm text-white/60 mt-1.5 max-w-md">
              What Rawalpindi is ordering on repeat right now.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll(-1)}
              className="w-10 h-10 rounded-full bg-white/10 border border-white/15 hover:bg-yellow hover:text-ink hover:border-yellow flex items-center justify-center transition"
              aria-label="Scroll popular items left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-10 h-10 rounded-full bg-white/10 border border-white/15 hover:bg-yellow hover:text-ink hover:border-yellow flex items-center justify-center transition"
              aria-label="Scroll popular items right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={ref}
          className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2 -mx-4 px-4"
        >
          {popular.map((item, i) => (
            <PopularCard key={item.id} item={item} rank={i + 1} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PopularCard({
  item,
  rank,
  index,
}: {
  item: MenuItem;
  rank: number;
  index: number;
}) {
  const add = useCart((s) => s.add);
  const openItem = useItemModal((s) => s.openItem);
  const [added, setAdded] = useState(false);
  const { rating } = ratingFor(item.slug);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    add({
      key: `item-${item.slug}`,
      kind: "item",
      slug: item.slug,
      name: item.name,
      size: null,
      price: itemPrice(item),
      qty: 1,
      image: item.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.05, 0.3) }}
      onClick={() => openItem(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && openItem(item)}
      aria-label={`View details for ${item.name}`}
      className="group snap-start shrink-0 w-[200px] sm:w-[220px] cursor-pointer rounded-3xl bg-white/[0.06] border border-white/10 hover:border-yellow/50 overflow-hidden transition-all hover:-translate-y-1.5"
    >
      <div className="relative h-32 sm:h-36 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        {/* Rank ghost number */}
        <span className="absolute -bottom-3 left-2 text-5xl font-extrabold text-white/15 leading-none select-none">
          {rank}
        </span>
        <span className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-black/50 backdrop-blur px-2 py-1 text-[11px] font-bold">
          <Star className="h-3 w-3 fill-yellow text-yellow" />
          {rating.toFixed(1)}
        </span>
        {item.badge === "SPICY" && (
          <span className="absolute top-2.5 left-2.5 w-7 h-7 rounded-full bg-tomato flex items-center justify-center">
            <Flame className="h-3.5 w-3.5 text-white" />
          </span>
        )}
      </div>

      <div className="p-3">
        <h3 className="font-bold text-sm leading-tight line-clamp-1 text-white">
          {item.name}
        </h3>
        <p className="text-[11px] text-white/50 mt-0.5">
          {item.category.name}
        </p>
        <div className="flex items-center justify-between mt-2.5">
          <span className="font-extrabold text-yellow">
            {formatRs(itemPrice(item))}
          </span>
          <button
            onClick={handleQuickAdd}
            className={`flex items-center gap-1 rounded-full font-bold text-xs px-3 py-1.5 transition ${
              added
                ? "bg-wa text-white"
                : "bg-yellow hover:bg-yellow-dark text-ink"
            }`}
            aria-label={`Quick add ${item.name}`}
          >
            {added ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
