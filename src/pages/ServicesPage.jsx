import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarCheck, Check, Clock, Plus, Search } from "lucide-react";
import { serviceCategories, services } from "../data/salonData";
import { useSalon } from "../context/SalonContext";

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [query, setQuery] = useState("");
  const { selectedServiceIds, toggleServiceSelection } = useSalon();

  const filtered = services.filter((srv) => {
    const matchesCat = selectedCategory === "all" || srv.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      srv.name.toLowerCase().includes(q) ||
      srv.description.toLowerCase().includes(q) ||
      srv.audience.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E2D8CA] pb-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-[#C81E24] font-semibold">
            Unisex &amp; Bridal Service Menu
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#161514]">
            Services &amp; Treatments
          </h1>
          <p className="text-sm sm:text-base text-[#5C544D]">
            Showing services offered at Hairline Family Salon. Estimated durations are editable in{" "}
            <code className="text-xs bg-[#F1EAE0] px-1.5 py-0.5 rounded">
              src/data/salonData.js
            </code>
            .
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[#5C544D] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search haircut, smoothening, facial..."
            aria-label="Search services"
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F1EAE0] border border-[#E2D8CA] text-sm text-[#161514] placeholder:text-[#5C544D] focus:outline-none focus:border-[#C81E24]"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service Categories">
        {serviceCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              selectedCategory === cat.id
                ? "bg-[#161514] text-[#FAF7F2]"
                : "bg-[#F1EAE0] text-[#5C544D] hover:text-[#161514]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Service Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-[#F1EAE0] rounded-2xl p-10 text-center space-y-3 border border-[#E2D8CA]">
          <p className="font-display text-2xl font-semibold text-[#161514]">
            No matching services found
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setQuery("");
            }}
            className="text-xs font-semibold text-[#C81E24] hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((srv) => {
            const isAdded = selectedServiceIds.includes(srv.id);
            return (
              <article
                key={srv.id}
                className="bg-[#F1EAE0] rounded-2xl overflow-hidden border border-[#E2D8CA] flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] relative overflow-hidden bg-[#FAF7F2]">
                    <img
                      src={srv.image}
                      alt={srv.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#161514]/85 text-[#FAF7F2]">
                      {srv.sourceLabel}
                    </span>
                    <span className="absolute top-3 right-3 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FAF7F2]/90 text-[#161514]">
                      {srv.audience}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <h2 className="font-display text-2xl font-semibold text-[#161514]">
                      {srv.name}
                    </h2>
                    <p className="text-sm text-[#5C544D] leading-relaxed">
                      {srv.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#E2D8CA] flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-[#161514]">{srv.priceLabel}</p>
                    <p className="text-[11px] text-[#5C544D] inline-flex items-center gap-1 font-mono-num">
                      <Clock className="w-3 h-3 text-[#B8924A]" />
                      {srv.duration}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleServiceSelection(srv.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full transition-colors cursor-pointer ${
                      isAdded
                        ? "bg-[#C81E24] text-white"
                        : "bg-[#161514] hover:bg-[#C81E24] text-[#FAF7F2]"
                    }`}
                  >
                    {isAdded ? (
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
              </article>
            );
          })}
        </div>
      )}

      {/* Selected Services Banner */}
      {selectedServiceIds.length > 0 && (
        <div className="bg-[#161514] text-[#FAF7F2] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CalendarCheck className="w-5 h-5 text-[#B8924A] shrink-0" />
            <div>
              <p className="font-semibold text-sm sm:text-base">
                {selectedServiceIds.length} service
                {selectedServiceIds.length > 1 ? "s" : ""} selected for your appointment
              </p>
              <p className="text-xs text-[#FAF7F2]/70">
                Choose your date, time slot, and stylist next.
              </p>
            </div>
          </div>
          <Link
            to="/book"
            className="w-full sm:w-auto text-center bg-[#C81E24] hover:bg-[#a9181d] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Continue to Booking →
          </Link>
        </div>
      )}
    </div>
  );
}
