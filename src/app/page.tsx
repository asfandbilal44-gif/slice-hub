import { db } from "@/lib/db";
import { TopBar } from "@/components/site/top-bar";
import { DeliveryStrip } from "@/components/site/delivery-strip";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/sections/hero";
import { CategoryCarousel } from "@/components/sections/category-carousel";
import { PopularNow } from "@/components/sections/popular";
import { DealsGrid } from "@/components/sections/deals-grid";
import { SignatureMenu } from "@/components/sections/signature-menu";
import { FullMenu } from "@/components/sections/full-menu";
import { RecentlyViewed } from "@/components/sections/recently-viewed";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Testimonials } from "@/components/sections/testimonials";
import { LocationSection } from "@/components/sections/location";
import { ItemModal } from "@/components/menu/item-modal";
import type { Deal, MenuItem, Category } from "@/lib/types";
import { ArrowRight } from "lucide-react";

export const instant = false;

const SIGNATURE_SLUGS = [
  "chicken-tikka",
  "chicken-supreme",
  "zinger-burger",
  "chicken-paratha-roll",
  "chicken-shawarma",
  "crown-crust",
];

export default async function Home() {
  const [categories, allItems, deals] = await Promise.all([
    db.category.findMany({ orderBy: { sortOrder: "asc" } }),
    db.menuItem.findMany({
      orderBy: [{ sortOrder: "asc" }],
      include: { category: true },
    }),
    db.deal.findMany({
      orderBy: [{ sortOrder: "asc" }],
      include: { items: true },
    }),
  ]);

  const signatureItems = SIGNATURE_SLUGS.map((slug) =>
    allItems.find((i) => i.slug === slug)
  ).filter(Boolean) as MenuItem[];

  const comboDeals = deals.filter((d) => d.section === "combo") as Deal[];
  const choiceDeals = deals.filter((d) => d.section === "choice") as Deal[];
  const previewDeals = comboDeals.slice(0, 6);
  const categoriesTyped = categories as Category[];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopBar />
      <DeliveryStrip />
      <Header />

      <main className="flex-1">
        <Hero />
        <CategoryCarousel categories={categoriesTyped} />

        {/* Popular This Week — KFC/FoodPanda style most-ordered rail */}
        <PopularNow items={allItems as MenuItem[]} />

        {/* Today's Best Deals — preview (GRID, not full-width) */}
        <section id="deals" className="py-12 sm:py-16 bg-white">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-tomato">
                  Limited Time
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
                  Today&apos;s Best Deals
                </h2>
                <p className="text-sm text-muted-foreground mt-1.5 max-w-md">
                  Great value combos, refreshed regularly. Add a few to the same bag.
                </p>
              </div>
              <a
                href="#all-deals"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-tomato hover:gap-2.5 transition-all whitespace-nowrap"
              >
                View all deals <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <DealsGrid deals={previewDeals} />
            <div className="mt-6 text-center sm:hidden">
              <a
                href="#all-deals"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-tomato"
              >
                View all deals <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Signature fan favourites */}
        <SignatureMenu items={signatureItems} />

        {/* Full menu with search + tabs */}
        <FullMenu items={allItems as MenuItem[]} categories={categoriesTyped} />

        {/* Recently viewed — only appears after a user opens an item (localStorage) */}
        <RecentlyViewed items={allItems as MenuItem[]} />

        {/* All deals (combos + choice box) */}
        <section id="all-deals" className="py-12 sm:py-16 bg-cream">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="text-center mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-tomato">
                Combos
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
                All Deals &amp; Choice Boxes
              </h2>
              <p className="text-sm text-muted-foreground mt-1.5 max-w-md mx-auto">
                Combo meals and choice boxes. Add a few to the same order.
              </p>
            </div>

            <h3 className="font-bold text-lg mb-4">Perfect Combos</h3>
            <DealsGrid deals={comboDeals} />

            <h3 className="font-bold text-lg mt-10 mb-2">
              Slice Hub Choice Box
            </h3>
            <p className="text-sm text-muted-foreground mb-4 max-w-xl">
              One favourite, fries, a few wings or nuggets, dip and a cold drink.
            </p>
            <DealsGrid deals={choiceDeals} />
          </div>
        </section>

        <CtaBanner />
        <Testimonials />

        {/* Find Us — Google Map embed + address + directions */}
        <LocationSection />
      </main>

      <Footer />

      {/* Item detail modal (sizes, extras, quantity) */}
      <ItemModal />
    </div>
  );
}
