export const siteConfig = {
  name: "Slice Hub",
  tagline: "Where Every Slice Starts a Story",
  heroHeadline: ["GOOD FOOD.", "GOOD MOOD."],
  heroSubtitle:
    "Delicious pizzas, burgers, shawarma and more — now just a WhatsApp away! Freshly prepared, 100% halal, delivered fast in Rawalpindi.",
  phone: "0317-9214756",
  phoneIntl: "923179214756",
  address: "New Chakra Road, Khaliq Daad Plaza, Near Iqbal Masjid, Rawalpindi",
  hours: "02:00 PM – 01:30 AM, Every Day",
  closingTime: "01:30 AM",
  city: "Rawalpindi",
  rating: "4.8",
  reviewCount: "50+",
  social: {
    instagram: "https://instagram.com/slicehub.pk",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com/@slicehubpk",
    maps: "https://maps.google.com/?q=New+Chakra+Road+Rawalpindi",
  },
  poweredBy: "Neptabolt Technologies",
} as const;

export function waLink(message: string) {
  return `https://wa.me/${siteConfig.phoneIntl}?text=${encodeURIComponent(message)}`;
}

export function formatRs(amount: number) {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}
