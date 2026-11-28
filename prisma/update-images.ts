import { db } from "../src/lib/db";

/**
 * Patches product images in the database:
 *  - Replaces 9 broken Unsplash IDs with working ones
 *  - Replaces the 4 soft-drink items + drinks category with realistic
 *    brand drink photos (Coca-Cola, Pepsi, Sprite)
 *
 * Run with:  npx tsx prisma/update-images.ts
 * (or:       bun run prisma/update-images.ts)
 */

const u = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

// Working Unsplash IDs (verified 200 OK) to replace broken ones
const PIZZA_A = "photo-1513104890138-7c749659a591";
const PIZZA_B = "photo-1565299624946-b28f40a0ae38";
const PIZZA_C = "photo-1571997478779-2adcbbe9ab2f";
const PIZZA_D = "photo-1593560708920-61dd98c46a4e";
const ROLL_IMG = "photo-1626242108323-cc46c98acdea";
const SHAWARMA_IMG = "photo-1629450748686-c86699b710ac";
const WINGS_IMG = "photo-1608032077018-c9aad9565d29";

// Brand drink photos (OSS-hosted, verified reachable)
const COKE_CAN = "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/9ce794118be7.png";
const PEPSI_BOTTLE = "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/84b53e09bc1f.jpg";
const SPRITE_BOTTLE = "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/2ffe6353b417.jpeg";
const COKE_LARGE = "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/0a73037fc490.jpg";
const DRINKS_CAT = "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/0698119c1238.jpg";

// slug -> new image URL
const itemImages: Record<string, string> = {
  // Broken pizza images
  "chicken-supreme": u(PIZZA_C),
  "kabab-stuffer": u(PIZZA_D),
  "chicken-tandoori": u(PIZZA_A),
  "crown-crust": u(PIZZA_B),
  // Broken roll images
  "2-malai-boti-rolls": u(ROLL_IMG),
  "chicken-cheese-paratha-roll": u(ROLL_IMG),
  "zinger-paratha-roll": u(ROLL_IMG),
  "chicken-paratha-roll": u(ROLL_IMG),
  // Broken shawarma images
  "chicken-cheese-shawarma": u(SHAWARMA_IMG),
  "zinger-shawarma": u(SHAWARMA_IMG),
  // Broken wings image
  "peri-peri-wings": u(WINGS_IMG),
  // Drinks -> brand photos
  "300ml-soft-drink": COKE_CAN,
  "500ml-soft-drink": PEPSI_BOTTLE,
  "1-liter-soft-drink": SPRITE_BOTTLE,
  "1-5-liter-soft-drink": COKE_LARGE,
};

const dealImages: Record<string, string> = {
  "deal-8": u(PIZZA_B), // was using broken crown-crust image
};

async function main() {
  console.log("Updating product images...");

  let itemCount = 0;
  for (const [slug, image] of Object.entries(itemImages)) {
    await db.menuItem.update({ where: { slug }, data: { image } });
    itemCount++;
  }
  console.log(`Updated ${itemCount} menu items`);

  let dealCount = 0;
  for (const [slug, image] of Object.entries(dealImages)) {
    await db.deal.update({ where: { slug }, data: { image } });
    dealCount++;
  }
  console.log(`Updated ${dealCount} deals`);

  // Drinks category image
  await db.category.update({
    where: { slug: "drinks" },
    data: { image: DRINKS_CAT },
  });
  console.log("Updated drinks category");

  console.log("Done! All images patched.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
