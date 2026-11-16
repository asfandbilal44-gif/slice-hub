import type { Metadata } from "next";
import { Poppins, Pacifico } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { CartProvider } from "@/components/cart/cart-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const pacifico = Pacifico({
  variable: "--font-pacifico",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Slice Hub | Pizza & Fast Food in Rawalpindi",
  description:
    "Premium pizza, burgers, shawarma and fast food in Rawalpindi. Freshly prepared, 100% halal, and delivered fast. Order directly on WhatsApp.",
  keywords: [
    "Slice Hub",
    "SliceHub",
    "pizza Rawalpindi",
    "fast food Rawalpindi",
    "burger delivery Rawalpindi",
    "shawarma Rawalpindi",
    "WhatsApp order food",
    "zinger burger Rawalpindi",
    "best pizza in rawalpindi",
  ],
  authors: [{ name: "Slice Hub" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Slice Hub | Pizza & Fast Food in Rawalpindi",
    description:
      "Premium pizza, burgers, shawarma and fast food in Rawalpindi. Freshly prepared, 100% halal, and delivered fast. Order directly on WhatsApp.",
    url: "https://slicehubpizza.vercel.app",
    siteName: "Slice Hub",
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Slice Hub | Pizza & Fast Food in Rawalpindi",
    description:
      "Premium pizza, burgers, shawarma and fast food in Rawalpindi. Order on WhatsApp.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${pacifico.variable} antialiased bg-background text-foreground`}
      >
        <CartProvider>{children}</CartProvider>
        <Toaster />
      </body>
    </html>
  );
}
