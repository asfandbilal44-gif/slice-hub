"use client";

import { create } from "zustand";
import type { MenuItem } from "@/lib/types";

type ModalState = {
  item: MenuItem | null;
  openItem: (item: MenuItem) => void;
  close: () => void;
};

/** Global item-detail modal state — any card can open it. */
export const useItemModal = create<ModalState>((set) => ({
  item: null,
  openItem: (item) => set({ item }),
  close: () => set({ item: null }),
}));
