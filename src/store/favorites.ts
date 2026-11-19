"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavState = {
  ids: string[];
  toggle: (slug: string) => void;
  has: (slug: string) => boolean;
  count: () => number;
  clear: () => void;
};

/** Favourites / wishlist — persisted in localStorage (FoodPanda style). */
export const useFavorites = create<FavState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (slug) =>
        set((s) => ({
          ids: s.ids.includes(slug)
            ? s.ids.filter((x) => x !== slug)
            : [...s.ids, slug],
        })),
      has: (slug) => get().ids.includes(slug),
      count: () => get().ids.length,
      clear: () => set({ ids: [] }),
    }),
    { name: "slicehub-favs", skipHydration: true }
  )
);
