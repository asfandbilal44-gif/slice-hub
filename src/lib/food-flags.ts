// Food intelligence — KFC/FoodPanda style extras, ratings and flags.
// Ratings are deterministic (same slug always gets the same rating),
// so the site stays fast and needs no database changes.

export type Extra = {
  id: string;
  label: string;
  price: number;
};

/** Add-ons offered per category (FoodPanda "Add extras" style). */
const EXTRA_SETS: Record<string, Extra[]> = {
  pizza: [
    { id: "extra-cheese", label: "Extra Cheese", price: 150 },
    { id: "olives", label: "Olives", price: 60 },
    { id: "jalapenos", label: "Jalapenos", price: 60 },
    { id: "dip", label: "Garlic Dip", price: 50 },
    { id: "drink", label: "Cold Drink 300ml", price: 120 },
  ],
  burgers: [
    { id: "extra-cheese", label: "Extra Cheese Slice", price: 60 },
    { id: "extra-patty", label: "Extra Chicken Patty", price: 250 },
    { id: "fries", label: "Regular Fries", price: 150 },
    { id: "dip", label: "Garlic Mayo Dip", price: 50 },
    { id: "drink", label: "Cold Drink 300ml", price: 120 },
  ],
  rolls: [
    { id: "extra-cheese", label: "Extra Cheese", price: 80 },
    { id: "extra-sauce", label: "Extra Sauce", price: 30 },
    { id: "drink", label: "Cold Drink 300ml", price: 120 },
  ],
  shawarma: [
    { id: "extra-cheese", label: "Extra Cheese", price: 80 },
    { id: "extra-sauce", label: "Extra Sauce", price: 30 },
    { id: "drink", label: "Cold Drink 300ml", price: 120 },
  ],
  platters: [
    { id: "dip", label: "Extra Dip", price: 50 },
    { id: "drink", label: "Cold Drink 300ml", price: 120 },
  ],
  pasta: [
    { id: "extra-cheese", label: "Extra Cheese", price: 100 },
    { id: "extra-chicken", label: "Extra Chicken", price: 200 },
    { id: "drink", label: "Cold Drink 300ml", price: 120 },
  ],
  fries: [
    { id: "dip", label: "Extra Dip", price: 50 },
    { id: "drink", label: "Cold Drink 300ml", price: 120 },
  ],
  "fried-chicken": [
    { id: "dip", label: "Dip", price: 50 },
    { id: "fries", label: "Regular Fries", price: 150 },
    { id: "drink", label: "Cold Drink 300ml", price: 120 },
  ],
  drinks: [],
};

export function extrasFor(categorySlug: string): Extra[] {
  return EXTRA_SETS[categorySlug] ?? EXTRA_SETS.burgers;
}

/** Simple deterministic string hash (same everywhere, no randomness). */
function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/** Stable rating + review count per item (4.3 - 4.9 stars, 20-380 reviews). */
export function ratingFor(slug: string): { rating: number; reviews: number } {
  const h = hashStr(slug);
  const rating = 4.3 + (h % 7) * 0.1;
  const reviews = 20 + (h % 37) * 10;
  return { rating: Math.round(rating * 10) / 10, reviews };
}

/** Items shown in the "Popular This Week" rail (FoodPanda popular style). */
export const POPULAR_SLUGS = [
  "chicken-tikka",
  "zinger-burger",
  "chicken-shawarma",
  "crown-crust",
  "loaded-fries",
  "crispy-hot-wings",
  "chicken-supreme",
  "zinger-paratha-roll",
];

/** Items flagged as NEW (in addition to database badges). */
export const NEW_SLUGS = [
  "tower-burger",
  "creamy-crust",
  "loaded-fries",
  "zinger-cheese-paratha-roll",
];

export function isNew(slug: string): boolean {
  return NEW_SLUGS.includes(slug);
}

/** Free delivery threshold used across cart + banners (FoodPanda style). */
export const FREE_DELIVERY_OVER = 1500;

/** Promo codes (KFC/Pizza deal-code style). */
export const PROMO_CODES: Record<
  string,
  { type: "percent" | "flat"; value: number; label: string; minOrder: number }
> = {
  SLICE10: { type: "percent", value: 10, label: "10% off your order", minOrder: 0 },
  WELCOME100: { type: "flat", value: 100, label: "Rs. 100 off", minOrder: 1000 },
  FREEFRIES: { type: "flat", value: 150, label: "Free fries credit", minOrder: 1500 },
};
