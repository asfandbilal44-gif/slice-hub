"use client";

import { siteConfig } from "@/lib/site";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

export function LocationSection() {
  const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(
    siteConfig.address
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    siteConfig.address
  )}`;

  return (
    <section id="location" className="py-12 sm:py-16 bg-cream">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-tomato">
            Find Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
            Visit Slice Hub
          </h2>
          <p className="text-sm text-muted-foreground mt-1.5 max-w-md mx-auto">
            Dine in, pick up, or get it delivered. We&rsquo;re open late every
            day in Rawalpindi.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Info card */}
          <div className="flex flex-col gap-5 bg-white rounded-3xl border border-border p-6 sm:p-8 shadow-card">
            <div className="flex items-start gap-3.5">
              <span className="shrink-0 w-10 h-10 rounded-full bg-yellow/15 flex items-center justify-center">
                <MapPin className="h-5 w-5 text-tomato" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Address
                </p>
                <p className="text-sm font-medium mt-0.5 leading-relaxed">
                  {siteConfig.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="shrink-0 w-10 h-10 rounded-full bg-yellow/15 flex items-center justify-center">
                <Clock className="h-5 w-5 text-tomato" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Hours
                </p>
                <p className="text-sm font-medium mt-0.5">{siteConfig.hours}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Open now · closes {siteConfig.closingTime}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="shrink-0 w-10 h-10 rounded-full bg-yellow/15 flex items-center justify-center">
                <Phone className="h-5 w-5 text-tomato" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Call to order
                </p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-sm font-bold mt-0.5 block hover:text-tomato transition"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="flex gap-2 mt-auto pt-2">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-yellow hover:bg-yellow-dark text-ink font-bold py-3 rounded-full transition shadow-pop"
              >
                <Navigation className="h-4.5 w-4.5" />
                Get Directions
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center justify-center gap-2 bg-ink hover:bg-ink/90 text-white font-bold px-5 py-3 rounded-full transition"
              >
                <Phone className="h-4.5 w-4.5" />
                Call
              </a>
            </div>

            {/* Social row */}
            <div className="flex items-center gap-4 pt-3 border-t border-border">
              <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Follow
              </span>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm font-medium hover:text-tomato transition"
              >
                <InstagramIcon className="h-4 w-4" />
                Instagram
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm font-medium hover:text-tomato transition"
              >
                <FacebookIcon className="h-4 w-4" />
                Facebook
              </a>
            </div>
          </div>

          {/* Map embed */}
          <div className="relative rounded-3xl overflow-hidden border border-border shadow-card min-h-[320px] md:min-h-full">
            <iframe
              title="Slice Hub location map"
              src={mapsEmbed}
              className="absolute inset-0 w-full h-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
