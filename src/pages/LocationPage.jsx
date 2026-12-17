import { ExternalLink, MapPin, Navigation, Phone, Clock, Info } from "lucide-react";
import { openingHours, salonInfo } from "../data/salonData";

export function LocationPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="max-w-2xl space-y-2">
        <span className="text-xs uppercase tracking-[0.2em] text-[#C81E24] font-semibold">
          Find Us in Bengaluru
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#161514]">
          Location &amp; Directions
        </h1>
        <p className="text-sm sm:text-base text-[#5C544D]">
          Conveniently located on 50 Feet Main Road in Kumaraswamy Layout 2nd Stage, directly
          above Domino&apos;s Pizza.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Embedded Map */}
        <div className="lg:col-span-7 bg-[#F1EAE0] rounded-2xl overflow-hidden border border-[#E2D8CA]">
          <div className="aspect-[16/11] w-full">
            <iframe
              title="Hairline Family Salon Google Map"
              src={salonInfo.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 bg-[#FAF7F2] border-t border-[#E2D8CA]">
            <div className="text-xs text-[#5C544D]">
              Plus Code: <span className="font-mono-num text-[#161514]">{salonInfo.plusCode}</span>
            </div>
            <a
              href={salonInfo.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#C81E24] hover:bg-[#a9181d] text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" />
              Get Directions on Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Details Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl overflow-hidden border border-[#E2D8CA] bg-[#F1EAE0]">
            <div className="aspect-[16/9] relative">
              <img
                src="/images/hairline-family-salon-exterior-01.jpg"
                alt="Hairline Family Salon storefront above Domino's Pizza"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#161514]/85 text-white">
                Google Maps · Storefront
              </span>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C81E24] shrink-0 mt-1" />
                <p className="text-sm text-[#161514] leading-relaxed">{salonInfo.address}</p>
              </div>
              <div className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#B8924A] shrink-0 mt-0.5" />
                <p className="text-xs text-[#5C544D]">{salonInfo.accessibilityNote}</p>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-[#C81E24]" />
                <a
                  href={salonInfo.phoneHref}
                  className="text-sm font-mono-num font-semibold text-[#161514] hover:text-[#C81E24]"
                >
                  {salonInfo.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="bg-[#161514] text-[#FAF7F2] rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B8924A]">
              <Clock className="w-4 h-4" />
              <span>Opening Hours</span>
            </div>
            <ul className="space-y-1.5 text-sm">
              {openingHours.days.map((d) => (
                <li
                  key={d.day}
                  className="flex items-center justify-between py-1 border-b border-white/10 last:border-0"
                >
                  <span className="text-[#FAF7F2]/80">{d.day}</span>
                  <span className="font-mono-num text-[#B8924A]">{d.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
