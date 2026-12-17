import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  CalendarCheck,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { BrandMark } from "./BrandMark";
import { openingHours, salonInfo } from "../data/salonData";
import { useSalon } from "../context/SalonContext";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/location", label: "Location" },
  { to: "/contact", label: "Contact" },
  { to: "/owner-login", label: "Owner" },
];

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { selectedServiceIds } = useSalon();
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#161514] overflow-x-hidden">
      {/* Slim Top Utility Strip */}
      <div className="bg-[#161514] text-[#FAF7F2] text-xs py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#FAF7F2]/85">
              <MapPin className="w-3.5 h-3.5 text-[#B8924A] shrink-0" />
              <span className="truncate max-w-[260px] sm:max-w-none">
                50 Feet Main Rd, Kumaraswamy Layout, Bengaluru
              </span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#FAF7F2]/80">
              <Clock className="w-3.5 h-3.5 text-[#B8924A]" />
              {openingHours.summary}
            </span>
          </div>
          <a
            href={salonInfo.phoneHref}
            className="inline-flex items-center gap-1.5 font-mono-num text-[#FAF7F2] hover:text-[#B8924A] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#C81E24]" />
            {salonInfo.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E2D8CA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link to="/" onClick={() => setMobileOpen(false)} className="shrink-0">
            <BrandMark />
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-colors pb-1 border-b-2 ${
                    isActive
                      ? "text-[#C81E24] border-[#C81E24]"
                      : "text-[#161514]/80 border-transparent hover:text-[#161514]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center gap-2 bg-[#161514] hover:bg-[#C81E24] text-[#FAF7F2] text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Visit</span>
              {selectedServiceIds.length > 0 && (
                <span className="ml-0.5 bg-[#C81E24] text-white text-[11px] font-mono-num px-1.5 py-0.5 rounded-full leading-none">
                  {selectedServiceIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg border border-[#E2D8CA] text-[#161514] hover:bg-[#F1EAE0]"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E2D8CA] bg-[#FAF7F2] px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? "bg-[#161514] text-[#FAF7F2]"
                      : "text-[#161514] hover:bg-[#F1EAE0]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/book"
              onClick={() => setMobileOpen(false)}
              className="block text-center bg-[#C81E24] text-white text-sm font-semibold px-4 py-3 rounded-full mt-2"
            >
              Book Appointment{" "}
              {selectedServiceIds.length > 0 ? `(${selectedServiceIds.length} selected)` : ""}
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 sm:pb-0">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#161514] text-[#FAF7F2] pt-14 pb-24 sm:pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <BrandMark darkBg />
            <p className="text-sm text-[#FAF7F2]/75 leading-relaxed">
              {salonInfo.subTagline}
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-[#B8924A] border border-[#B8924A]/30 rounded-full px-3 py-1">
              <span>★ {salonInfo.rating}</span>
              <span className="text-white/40">|</span>
              <span>{salonInfo.reviewCount} Google Reviews</span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-[#FAF7F2] mb-3">
              Visit the Studio
            </h3>
            <p className="text-sm text-[#FAF7F2]/75 leading-relaxed mb-3">
              {salonInfo.address}
            </p>
            <p className="text-xs text-[#FAF7F2]/55">{salonInfo.accessibilityNote}</p>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-[#FAF7F2] mb-3">
              Hours &amp; Contact
            </h3>
            <p className="text-sm text-[#FAF7F2]/85 mb-1">Monday – Sunday</p>
            <p className="text-sm font-mono-num text-[#B8924A] mb-4">8:30 AM – 9:30 PM</p>
            <div className="space-y-2 text-sm">
              <a
                href={salonInfo.phoneHref}
                className="flex items-center gap-2 text-[#FAF7F2]/80 hover:text-white"
              >
                <Phone className="w-4 h-4 text-[#C81E24]" />
                {salonInfo.phoneDisplay}
              </a>
              <a
                href={salonInfo.socialLinks.whatsapp.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-[#FAF7F2]/80 hover:text-white"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-[#FAF7F2] mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF7F2]/75">
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services &amp; Categories
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-white transition-colors">
                  Book Appointment (Demo)
                </Link>
              </li>
              <li>
                <Link to="/location" className="hover:text-white transition-colors">
                  Directions &amp; Map
                </Link>
              </li>
              <li>
                <Link
                  to="/owner-login"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B8924A]" />
                  Owner Dashboard (Demo)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF7F2]/55">
          <p>© {new Date().getFullYear()} Hairline Family Salon, Bengaluru. Demo website.</p>
          <p>Demo payments &amp; sample placeholders are clearly marked.</p>
        </div>
      </footer>

      {/* Floating WhatsApp & Call Buttons (Desktop + Mobile above sticky bar) */}
      <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col gap-2.5">
        <a
          href={salonInfo.phoneHref}
          aria-label="Call Hairline Family Salon"
          className="w-11 h-11 rounded-full bg-[#161514] text-[#FAF7F2] border border-white/15 shadow-lg flex items-center justify-center hover:bg-[#C81E24] transition-colors"
          title={`Call ${salonInfo.phoneDisplay}`}
        >
          <Phone className="w-4 h-4" />
        </a>
        <a
          href={salonInfo.socialLinks.whatsapp.url}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-11 h-11 rounded-full bg-emerald-600 text-white shadow-lg flex items-center justify-center hover:bg-emerald-700 transition-colors"
          title="WhatsApp Hairline Family Salon"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>

      {/* Sticky Mobile "Book Now" Bar */}
      {location.pathname !== "/book" && (
        <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E2D8CA] px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="text-xs leading-tight">
            <span className="block font-semibold text-[#161514]">Hairline Family Salon</span>
            <span className="text-[#5C544D]">Open 8:30 AM – 9:30 PM</span>
          </div>
          <Link
            to="/book"
            className="bg-[#C81E24] text-white text-xs font-semibold px-4 py-2.5 rounded-full inline-flex items-center gap-1.5 shrink-0"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            Book Now {selectedServiceIds.length > 0 ? `(${selectedServiceIds.length})` : ""}
          </Link>
        </div>
      )}
    </div>
  );
}
