import { Truck, MapPin, Clock } from "lucide-react";

export function DeliveryStrip() {
  return (
    <div className="bg-yellow text-ink border-b border-yellow-dark/20">
      <div className="container mx-auto max-w-6xl px-4 h-8 flex items-center justify-center gap-2 sm:gap-5 text-[10px] sm:text-xs font-bold uppercase tracking-wide">
        <span className="flex items-center gap-1.5 whitespace-nowrap">
          <Truck className="h-3.5 w-3.5" />
          Free delivery over Rs.1,500
        </span>
        <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-ink/30" />
        <span className="hidden sm:flex items-center gap-1.5 whitespace-nowrap">
          <MapPin className="h-3.5 w-3.5" />
          Rawalpindi
        </span>
        <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-ink/30" />
        <span className="flex items-center gap-1.5 whitespace-nowrap">
          <Clock className="h-3.5 w-3.5" />
          30-40 min
        </span>
      </div>
    </div>
  );
}
