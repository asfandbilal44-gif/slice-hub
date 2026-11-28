"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type RecentState = {
  slugs: string[];
  push: (slug: string) => void;
  clear: () => void;
};

/** Recently viewed items — persisted in localStorage (FoodPanda style). */
export const useRecent = create<RecentState>()(
  persist(
    (set) => ({
      slugs: [],
      push: (slug) =>
        set((s) => ({
          slugs: [slug, ...s.slugs.filter((x) => x !== slug)].slice(0, 10),
        })),
      clear: () => set({ slugs: [] }),
    }),
    { name: "slicehub-recent", skipHydration: true }
  )
);
