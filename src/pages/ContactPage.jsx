import { useState } from "react";
import { CheckCircle2, Instagram, MessageCircle, Phone, CreditCard, MapPin } from "lucide-react";
import { openingHours, salonInfo } from "../data/salonData";

export function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", topic: "General Enquiry", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="max-w-2xl space-y-2">
        <span className="text-xs uppercase tracking-[0.2em] text-[#C81E24] font-semibold">
          Get in Touch
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#161514]">
          Contact Hairline Family Salon
        </h1>
        <p className="text-sm sm:text-base text-[#5C544D]">
          Call or WhatsApp us directly for bridal consultations, group family bookings, or exact
          service quotes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Direct Channels */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#F1EAE0] border border-[#E2D8CA] rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#161514]">
              Direct Channels
            </h2>
            <a
              href={salonInfo.phoneHref}
              className="flex items-center justify-between p-4 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] hover:border-[#C81E24] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#C81E24]" />
                <div>
                  <span className="block text-xs text-[#5C544D]">Phone</span>
                  <span className="font-mono-num text-sm font-semibold text-[#161514]">
                    {salonInfo.phoneDisplay}
                  </span>
                </div>
              </div>
              <span className="text-xs font-semibold text-[#C81E24]">Call Now</span>
            </a>

            <a
              href={salonInfo.socialLinks.whatsapp.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-4 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] hover:border-emerald-600 transition-colors"
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-emerald-600" />
                <div>
                  <span className="block text-xs text-[#5C544D]">WhatsApp</span>
                  <span className="text-sm font-semibold text-[#161514]">
                    Chat with Reception
                  </span>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-700">Message →</span>
            </a>

            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#5C544D]">
                <Instagram className="w-4 h-4 text-[#C81E24]" />
                <span>Social Links (Editable Placeholders)</span>
              </div>
              <p className="text-xs text-[#161514]">{salonInfo.socialLinks.instagram.handle}</p>
              <p className="text-xs text-[#5C544D]">{salonInfo.socialLinks.facebook.label}</p>
            </div>
          </div>

          <div className="bg-[#161514] text-[#FAF7F2] rounded-2xl p-6 space-y-4">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#B8924A] shrink-0 mt-1" />
              <p className="text-xs text-[#FAF7F2]/80 leading-relaxed">{salonInfo.address}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <CreditCard className="w-4 h-4 text-[#B8924A] shrink-0 mt-0.5" />
              <div className="text-xs text-[#FAF7F2]/80">
                <span className="block font-semibold text-[#FAF7F2] mb-1">
                  Accepted In-Salon Payments
                </span>
                {salonInfo.paymentMethods.join(" · ")}
              </div>
            </div>
            <p className="text-xs font-mono-num text-[#B8924A]">{openingHours.summary}</p>
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="lg:col-span-7 bg-[#F1EAE0] border border-[#E2D8CA] rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
              <h2 className="font-display text-3xl font-semibold text-[#161514]">
                Enquiry Recorded (Demo)
              </h2>
              <p className="text-sm text-[#5C544D] max-w-md mx-auto">
                Thank you, {form.name}. Because this is a static demo website, no email or SMS was
                sent. For immediate assistance, please call{" "}
                <a href={salonInfo.phoneHref} className="font-semibold text-[#C81E24] underline">
                  {salonInfo.phoneDisplay}
                </a>{" "}
                or message us on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", phone: "", topic: "General Enquiry", message: "" });
                }}
                className="text-xs font-semibold px-5 py-2.5 rounded-full bg-[#161514] text-white cursor-pointer"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#161514]">
                Send an Enquiry
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#161514] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] text-sm focus:outline-none focus:border-[#C81E24]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#161514] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] text-sm focus:outline-none focus:border-[#C81E24]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#161514] mb-1.5">
                  Topic
                </label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] text-sm focus:outline-none focus:border-[#C81E24]"
                >
                  <option>General Enquiry</option>
                  <option>Bridal Studio Consultation</option>
                  <option>Hair Smoothening / Colour Quote</option>
                  <option>Family / Group Visit</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#161514] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share preferred date, service, or questions..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] text-sm focus:outline-none focus:border-[#C81E24]"
                />
              </div>

              <button
                type="submit"
                className="bg-[#161514] hover:bg-[#C81E24] text-[#FAF7F2] text-sm font-semibold px-7 py-3 rounded-full transition-colors cursor-pointer"
              >
                Submit Enquiry (Demo)
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
