import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Plus,
  Sparkles,
  Star,
} from "lucide-react";
import {
  audienceSegments,
  beforeAfterPlaceholders,
  customerReviews,
  faqs,
  galleryItems,
  instagramPlaceholders,
  openingHours,
  packages,
  salonInfo,
  serviceCategories,
  services,
  teamMembers,
} from "../data/salonData";
import { useSalon } from "../context/SalonContext";

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState("hair");
  const filteredServices = services.filter((s) => s.category === activeCategory);
  const [previewServiceId, setPreviewServiceId] = useState(filteredServices[0]?.id || services[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const { selectedServiceIds, toggleServiceSelection } = useSalon();

  const currentPreview =
    services.find((s) => s.id === previewServiceId) || filteredServices[0] || services[0];

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const firstInCat = services.find((s) => s.category === catId);
    if (firstInCat) setPreviewServiceId(firstInCat.id);
  };

  return (
    <div>
      {/* ====================================================================
          1. ASYMMETRIC ARCHED HERO (Non-template editorial split)
      ==================================================================== */}
      <section className="relative pt-8 pb-16 sm:pt-12 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 cols */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-[#5C544D] font-medium">
              <span className="inline-block w-6 h-[1px] bg-[#C81E24]" />
              <span>Kumaraswamy Layout · Bengaluru</span>
              <span className="text-[#B8924A]">•</span>
              <span>Unisex &amp; Bridal Studio</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-semibold leading-[1.05] tracking-tight text-[#161514]">
              Crafted Hair, Skin &amp;{" "}
              <em className="italic font-medium text-[#C81E24]">Bridal Care</em> for
              the Whole Family.
            </h1>

            <p className="text-base sm:text-lg text-[#5C544D] max-w-xl leading-relaxed">
              {salonInfo.subTagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/book"
                className="inline-flex items-center gap-2.5 bg-[#161514] hover:bg-[#C81E24] text-[#FAF7F2] text-sm font-semibold px-7 py-3.5 rounded-full transition-colors shadow-sm"
              >
                Book an Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#161514] hover:text-[#C81E24] px-3 py-2 border-b border-[#161514]/30 hover:border-[#C81E24] transition-colors"
              >
                Explore All Services
              </Link>
            </div>

            {/* Grounded Google Maps Trust Strip */}
            <div className="pt-4 border-t border-[#E2D8CA] grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-xl">
              <div>
                <div className="flex items-center gap-1.5 font-mono-num text-lg font-semibold text-[#161514]">
                  <span>{salonInfo.rating}</span>
                  <Star className="w-4 h-4 fill-[#B8924A] text-[#B8924A]" />
                </div>
                <p className="text-xs text-[#5C544D]">
                  {salonInfo.reviewCount} Google Reviews
                </p>
              </div>
              <div>
                <p className="font-mono-num text-sm sm:text-base font-semibold text-[#161514]">
                  8:30 AM – 9:30 PM
                </p>
                <p className="text-xs text-[#5C544D]">Open All 7 Days</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-sm font-semibold text-[#161514]">Above Domino&apos;s</p>
                <p className="text-xs text-[#5C544D]">50 Feet Main Rd, 1st Flr</p>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Gold-framed arched salon interior + rotating stamp */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px]">
              {/* Rotating circular studio badge */}
              <div
                className="hidden sm:flex absolute -top-5 -left-6 z-20 w-24 h-24 rounded-full bg-[#FAF7F2] border border-[#B8924A]/60 shadow-md items-center justify-center p-2"
                aria-hidden="true"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full animate-slow-spin">
                  <defs>
                    <path
                      id="hlCirclePath"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    />
                  </defs>
                  <text className="fill-[#161514] text-[8.3px] uppercase tracking-[2.4px] font-semibold">
                    <textPath href="#hlCirclePath">
                      HAIRLINE • BENGALURU • FAMILY SALON •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute font-display text-lg font-bold text-[#C81E24]">
                  HL
                </span>
              </div>

              {/* Arched Frame */}
              <div className="rounded-t-[200px] rounded-b-2xl overflow-hidden border-2 border-[#B8924A]/70 bg-[#F1EAE0] shadow-xl aspect-[4/5]">
                <img
                  src="/images/hairline-family-salon-interior-2024.jpg"
                  alt="Hairline Family Salon 2024 renovated interior with gold-framed backlit mirrors"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Studio Card */}
              <div className="absolute -bottom-5 left-4 right-4 sm:left-6 sm:right-6 bg-[#161514] text-[#FAF7F2] p-4 rounded-xl shadow-lg border border-white/10 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#B8924A] block">
                    Google Maps Photo · 2024 Interior
                  </span>
                  <p className="font-display text-base sm:text-lg font-medium">
                    Natural Light &amp; Gold-Mirror Studio
                  </p>
                </div>
                <Link
                  to="/location"
                  className="shrink-0 text-xs font-medium px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#C81E24] transition-colors"
                >
                  Visit Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. UNISEX & FAMILY AUDIENCE SPLIT ("WHO WE SERVE")
      ==================================================================== */}
      <section className="py-16 sm:py-20 bg-[#F1EAE0] border-y border-[#E2D8CA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#C81E24] font-semibold">
                Verified Unisex &amp; Family Parlour
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#161514] mt-2">
                Tailored Spaces for Women, Men &amp; Kids
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {salonInfo.reviewTopics.slice(0, 5).map((topic) => (
                <span
                  key={topic.label}
                  className="text-xs bg-[#FAF7F2] border border-[#E2D8CA] text-[#5C544D] px-3 py-1 rounded-full"
                >
                  {topic.label}{" "}
                  <span className="font-mono-num text-[#161514] font-medium">
                    ({topic.count})
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {audienceSegments.map((seg, idx) => (
              <div
                key={seg.id}
                className={`rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col ${
                  idx === 1
                    ? "bg-[#161514] text-[#FAF7F2] border-[#161514]"
                    : "bg-[#FAF7F2] text-[#161514] border-[#E2D8CA]"
                }`}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={seg.image}
                    alt={seg.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#161514]/80 text-[#FAF7F2] backdrop-blur-sm">
                    {seg.sourceLabel}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{seg.title}</h3>
                    <p
                      className={`text-xs uppercase tracking-wider mt-1 ${
                        idx === 1 ? "text-[#B8924A]" : "text-[#C81E24]"
                      }`}
                    >
                      {seg.subtitle}
                    </p>
                    <p
                      className={`text-sm mt-3 leading-relaxed ${
                        idx === 1 ? "text-[#FAF7F2]/80" : "text-[#5C544D]"
                      }`}
                    >
                      {seg.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-current/10 flex flex-wrap gap-2">
                    {seg.highlights.map((h) => (
                      <span
                        key={h}
                        className={`text-[11px] px-2.5 py-1 rounded-md ${
                          idx === 1
                            ? "bg-white/10 text-[#FAF7F2]/90"
                            : "bg-[#F1EAE0] text-[#161514]"
                        }`}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. EDITORIAL SERVICE INDEX (Tabular menu + sticky arched preview)
      ==================================================================== */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#C81E24] font-semibold">
              Service Menu
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#161514] mt-2">
              Curated Treatments &amp; Grooming
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E24] hover:underline"
          >
            View full Services page &amp; filters
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {serviceCategories
            .filter((c) => c.id !== "all")
            .map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-[#161514] text-[#FAF7F2]"
                    : "bg-[#F1EAE0] text-[#5C544D] hover:text-[#161514]"
                }`}
              >
                {cat.label}
              </button>
            ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 cols: Hairline-divided service rows */}
          <div className="lg:col-span-7 divide-y divide-[#E2D8CA] border-y border-[#E2D8CA]">
            {filteredServices.map((srv) => {
              const isSelected = selectedServiceIds.includes(srv.id);
              const isPreviewed = currentPreview.id === srv.id;
              return (
                <div
                  key={srv.id}
                  onMouseEnter={() => setPreviewServiceId(srv.id)}
                  onClick={() => setPreviewServiceId(srv.id)}
                  className={`py-5 px-3 sm:px-4 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer ${
                    isPreviewed ? "bg-[#F1EAE0]/70" : "hover:bg-[#F1EAE0]/40"
                  }`}
                >
                  <div className="space-y-1 max-w-lg">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#161514]">
                        {srv.name}
                      </h3>
                      <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#FAF7F2] border border-[#E2D8CA] text-[#5C544D]">
                        {srv.audience}
                      </span>
                    </div>
                    <p className="text-sm text-[#5C544D]">{srv.description}</p>
                    <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#5C544D]">
                      <span className="inline-flex items-center gap-1 font-mono-num">
                        <Clock className="w-3.5 h-3.5 text-[#B8924A]" />
                        {srv.duration}
                      </span>
                      <span className="font-medium text-[#161514]">{srv.priceLabel}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleServiceSelection(srv.id);
                    }}
                    className={`shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#C81E24] text-white"
                        : "bg-[#161514] hover:bg-[#C81E24] text-[#FAF7F2]"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        Add to booking
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right 5 cols: Sticky Arched Service Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="bg-[#F1EAE0] p-5 rounded-2xl border border-[#E2D8CA]">
              <div className="rounded-t-[140px] rounded-b-xl overflow-hidden aspect-[4/3] bg-[#FAF7F2] relative">
                <img
                  src={currentPreview.image}
                  alt={currentPreview.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 left-3 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#161514]/85 text-[#FAF7F2]">
                  {currentPreview.sourceLabel}
                </span>
              </div>
              <div className="pt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-xl font-semibold text-[#161514]">
                    {currentPreview.name}
                  </p>
                  <p className="text-xs text-[#5C544D]">{currentPreview.priceLabel}</p>
                </div>
                <Link
                  to="/book"
                  className="text-xs font-semibold text-[#C81E24] hover:underline shrink-0"
                >
                  Proceed to Book →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. STUDIO GALLERY & BEFORE/AFTER PLACEHOLDERS
      ==================================================================== */}
      <section className="py-16 sm:py-20 bg-[#F1EAE0] border-y border-[#E2D8CA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C81E24] font-semibold">
              Real Salon Photos
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#161514] mt-2">
              Inside Hairline Family Salon
            </h2>
            <p className="text-sm text-[#5C544D] mt-2">
              Every photo in this gallery comes directly from the Hairline Family Salon Google Maps listing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryItems.map((item) => (
              <figure
                key={item.id}
                className="bg-[#FAF7F2] rounded-2xl overflow-hidden border border-[#E2D8CA] flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider font-medium px-2.5 py-1 rounded-full bg-[#161514]/80 text-[#FAF7F2]">
                    {item.tag}
                  </span>
                </div>
                <figcaption className="p-4 space-y-1">
                  <h3 className="font-display text-lg font-semibold text-[#161514]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5C544D] leading-relaxed">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Before / After Placeholders */}
          <div className="pt-4">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h3 className="font-display text-2xl font-semibold text-[#161514]">
                Before &amp; After Transformations{" "}
                <span className="text-sm font-sans font-normal text-[#5C544D]">
                  (Editable Placeholders)
                </span>
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {beforeAfterPlaceholders.map((pair) => (
                <div
                  key={pair.id}
                  className="bg-[#FAF7F2] rounded-2xl border border-[#E2D8CA] p-4 space-y-3"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <div className="aspect-[4/3] rounded-xl border-2 border-dashed border-[#B8924A]/50 bg-[#F1EAE0] flex flex-col items-center justify-center p-4 text-center">
                      <Sparkles className="w-5 h-5 text-[#B8924A] mb-1.5" />
                      <span className="text-xs font-medium text-[#161514]">
                        {pair.beforeLabel}
                      </span>
                    </div>
                    <div className="aspect-[4/3] rounded-xl overflow-hidden relative">
                      <img
                        src={pair.afterImage}
                        alt={pair.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-2 left-2 text-[10px] px-2 py-0.5 rounded bg-[#161514]/85 text-white">
                        {pair.afterLabel}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold text-[#161514]">
                      {pair.title}
                    </p>
                    <p className="text-xs text-[#5C544D]">{pair.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. PACKAGES & OFFERS (Dark Charcoal Obsidian Band)
      ==================================================================== */}
      <section className="py-16 sm:py-24 bg-[#161514] text-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-[#B8924A] font-semibold">
              Curated Combos &amp; Bridal Studio
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">
              Bridal, Groom &amp; Family Packages
            </h2>
            <p className="text-sm text-[#FAF7F2]/75 mt-2">
              Customised to hair length and occasion. Placeholder package rates can be updated in{" "}
              <code className="text-[#B8924A]">src/data/salonData.js</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 flex flex-col justify-between space-y-6 hover:border-[#B8924A]/60 transition-colors"
              >
                <div className="space-y-3">
                  <span className="inline-block text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#C81E24]/20 text-[#FAF7F2] border border-[#C81E24]/40">
                    {pkg.badge}
                  </span>
                  <h3 className="font-display text-2xl font-semibold">{pkg.title}</h3>
                  <p className="text-xs text-[#B8924A]">{pkg.audience}</p>
                  <p className="text-sm font-semibold text-[#FAF7F2] pt-1">
                    {pkg.priceLabel}
                  </p>
                  <ul className="space-y-2 pt-2 text-sm text-[#FAF7F2]/80">
                    {pkg.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#B8924A] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <p className="text-[11px] text-[#FAF7F2]/60">{pkg.note}</p>
                  <Link
                    to="/book"
                    className="block text-center bg-[#FAF7F2] hover:bg-[#C81E24] text-[#161514] hover:text-white text-xs font-semibold py-2.5 rounded-full transition-colors"
                  >
                    Enquire / Book Slot
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. MEET THE TEAM (Monogram Badges — No Fake Stock Faces)
      ==================================================================== */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase tracking-[0.2em] text-[#C81E24] font-semibold">
            The Team
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#161514] mt-2">
            Stylists Named by Our Clients
          </h2>
          <p className="text-sm text-[#5C544D] mt-2">
            Team members recognized by name in Hairline Family Salon&apos;s Google Maps reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl bg-[#F1EAE0] border border-[#E2D8CA] p-5 space-y-3"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-[#161514] text-[#FAF7F2] border border-[#B8924A] flex items-center justify-center font-display text-lg font-semibold shrink-0">
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#161514] leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-xs text-[#C81E24] font-medium">{member.role}</p>
                </div>
              </div>
              <p className="text-xs font-medium text-[#161514]">{member.specialty}</p>
              <p className="text-xs text-[#5C544D] leading-relaxed">{member.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          7. VERBATIM GOOGLE MAPS REVIEWS
      ==================================================================== */}
      <section className="py-16 sm:py-20 bg-[#F1EAE0] border-y border-[#E2D8CA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#C81E24] font-semibold">
                Verified Google Maps Reviews
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#161514] mt-2">
                {salonInfo.rating}★ Across {salonInfo.reviewCount} Reviews
              </h2>
            </div>
            <a
              href={salonInfo.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#161514] hover:text-[#C81E24]"
            >
              Read all reviews on Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {customerReviews.map((rev) => (
              <article
                key={rev.id}
                className="bg-[#FAF7F2] rounded-2xl border border-[#E2D8CA] p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#B8924A] text-[#B8924A]"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#5C544D]">{rev.date}</span>
                  </div>
                  <p className="text-sm text-[#161514] leading-relaxed">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E2D8CA]">
                  <p className="text-xs font-semibold text-[#161514]">{rev.author}</p>
                  <p className="text-[11px] text-[#5C544D]">{rev.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          8. INSTAGRAM PLACEHOLDERS + FAQ + QUICK LOCATION
      ==================================================================== */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Instagram Placeholder Section */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#C81E24] font-semibold">
                Social Feed (Placeholder)
              </span>
              <h2 className="font-display text-3xl font-semibold text-[#161514] mt-1">
                Studio Moments on Instagram
              </h2>
              <p className="text-xs text-[#5C544D] mt-1">
                {salonInfo.socialLinks.instagram.handle}
              </p>
            </div>
            <a
              href={salonInfo.socialLinks.instagram.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full border border-[#E2D8CA] hover:bg-[#F1EAE0]"
            >
              <Instagram className="w-4 h-4 text-[#C81E24]" />
              Connect Instagram Account
            </a>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {instagramPlaceholders.map((post) => (
              <div
                key={post.id}
                className="rounded-xl overflow-hidden border border-[#E2D8CA] bg-[#F1EAE0]"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.caption}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  {post.isSampleImage && (
                    <span className="absolute top-2 left-2 text-[10px] px-2 py-0.5 rounded bg-[#161514]/85 text-white">
                      Sample image
                    </span>
                  )}
                </div>
                <p className="p-3 text-xs text-[#5C544D] line-clamp-2">{post.caption}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ + Opening Hours Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C81E24] font-semibold">
              Good to Know
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#161514]">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[#E2D8CA] border-y border-[#E2D8CA]">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left font-medium text-[#161514] cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-[#C81E24]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="text-sm text-[#5C544D] mt-2 leading-relaxed">{faq.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#161514] text-[#FAF7F2] rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-[#B8924A] text-xs uppercase tracking-widest">
              <MapPin className="w-4 h-4" />
              <span>Opening Hours &amp; Walk-ins</span>
            </div>
            <h3 className="font-display text-2xl font-semibold">
              Open Every Day in Kumaraswamy Layout
            </h3>
            <ul className="space-y-2 text-sm">
              {openingHours.days.map((d) => (
                <li
                  key={d.day}
                  className="flex items-center justify-between py-1 border-b border-white/10"
                >
                  <span className="text-[#FAF7F2]/80">{d.day}</span>
                  <span className="font-mono-num text-[#B8924A]">{d.hours}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/book"
                className="flex-1 text-center bg-[#C81E24] hover:bg-[#a9181d] text-white text-xs font-semibold py-3 px-4 rounded-full transition-colors"
              >
                Book Appointment
              </Link>
              <Link
                to="/location"
                className="flex-1 text-center bg-white/10 hover:bg-white/20 text-white text-xs font-semibold py-3 px-4 rounded-full transition-colors"
              >
                Directions &amp; Map
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
