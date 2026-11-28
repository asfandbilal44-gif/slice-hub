"use client";

import { siteConfig } from "@/lib/site";
import { MapPin, Clock, Phone, Navigation, Instagram, Facebook } from "lucide-react";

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
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm font-medium hover:text-tomato transition"
              >
                <Facebook className="h-4 w-4" />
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
