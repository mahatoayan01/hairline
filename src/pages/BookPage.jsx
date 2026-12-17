import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  ShieldAlert,
  User,
} from "lucide-react";
import { openingHours, services, teamMembers } from "../data/salonData";
import { useSalon } from "../context/SalonContext";

const getLocalTodayISO = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

const formatTimeLabel = (hour24, minute) => {
  const period = hour24 >= 12 ? "PM" : "AM";
  const h12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const minStr = String(minute).padStart(2, "0");
  return `${h12}:${minStr} ${period}`;
};

const generateAvailableSlots = (selectedDate) => {
  const slots = [];
  const startMinutes = openingHours.openHour * 60 + openingHours.openMinute;
  // Last appointment start 30 min before closing
  const lastStartMinutes = openingHours.closeHour * 60 + openingHours.closeMinute - 30;

  const now = new Date();
  const isToday = selectedDate === getLocalTodayISO();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  for (let m = startMinutes; m <= lastStartMinutes; m += openingHours.slotIntervalMinutes) {
    const h = Math.floor(m / 60);
    const min = m % 60;
    const isPast = isToday && m <= nowMinutes + 15;
    if (!isPast) {
      slots.push(formatTimeLabel(h, min));
    }
  }
  return slots;
};

export function BookPage() {
  const {
    selectedServiceIds,
    toggleServiceSelection,
    clearSelectedServices,
    addBooking,
  } = useSalon();

  const todayISO = getLocalTodayISO();
  const [date, setDate] = useState(todayISO);
  const availableSlots = useMemo(() => generateAvailableSlots(date), [date]);

  const [timeSlot, setTimeSlot] = useState(() => availableSlots[0] || "");
  const [stylist, setStylist] = useState("Any available");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Demo UPI (No charge)");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const activeTimeSlot = availableSlots.includes(timeSlot)
    ? timeSlot
    : availableSlots[0] || "";

  const chosenServices = services.filter((s) => selectedServiceIds.includes(s.id));
  const demoEstimatedTotal = chosenServices.reduce((sum, s) => sum + (s.demoEstimate || 0), 0);

  const handleDateChange = (nextDate) => {
    setDate(nextDate);
    const nextSlots = generateAvailableSlots(nextDate);
    setTimeSlot(nextSlots[0] || "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (chosenServices.length === 0) {
      setError("Please select at least one service.");
      return;
    }
    if (!activeTimeSlot) {
      setError("No remaining time slots for today. Please choose tomorrow or a future date.");
      return;
    }
    if (!customerName.trim() || !customerPhone.trim()) {
      setError("Please enter your name and mobile number.");
      return;
    }

    const isPayAtSalon = paymentMethod === "Demo Pay at Salon";
    const created = addBooking({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      serviceIds: chosenServices.map((s) => s.id),
      serviceNames: chosenServices.map((s) => s.name),
      stylist,
      date,
      timeSlot: activeTimeSlot,
      status: isPayAtSalon ? "Pending" : "Confirmed",
      demoAmount: demoEstimatedTotal,
      paymentMethod,
      paymentStatus: isPayAtSalon ? "Demo Pending" : "Demo Paid",
      notes: notes.trim(),
    });

    clearSelectedServices();
    setConfirmedBooking(created);
  };

  if (confirmedBooking) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-[#F1EAE0] border border-[#E2D8CA] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-700 shrink-0" />
            <div>
              <span className="text-xs uppercase tracking-widest text-[#C81E24] font-semibold">
                Booking Confirmed (Demo)
              </span>
              <h1 className="font-display text-3xl font-semibold text-[#161514]">
                Thank you, {confirmedBooking.customerName}
              </h1>
            </div>
          </div>

          <div className="bg-[#FAF7F2] rounded-xl border border-[#E2D8CA] p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#5C544D]">Booking ID</span>
              <span className="font-mono-num font-semibold">{confirmedBooking.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C544D]">Date &amp; Time</span>
              <span className="font-mono-num font-semibold">
                {confirmedBooking.date} · {confirmedBooking.timeSlot}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C544D]">Stylist</span>
              <span className="font-semibold">{confirmedBooking.stylist}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C544D]">Services</span>
              <span className="text-right font-medium">
                {confirmedBooking.serviceNames.join(", ")}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#E2D8CA]">
              <span className="text-[#5C544D]">Payment Mode</span>
              <span className="font-semibold text-emerald-700">
                {confirmedBooking.paymentMethod}
              </span>
            </div>
          </div>

          <p className="text-xs text-[#5C544D] bg-[#FAF7F2] border border-[#E2D8CA] rounded-lg p-3">
            This booking is saved in your browser&apos;s <code>localStorage</code> and is now
            visible in the{" "}
            <Link to="/owner-login" className="text-[#C81E24] font-semibold underline">
              Owner Dashboard (Demo)
            </Link>
            . Demo payment only — no money was charged.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setConfirmedBooking(null)}
              className="bg-[#161514] text-[#FAF7F2] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer"
            >
              Book Another Appointment
            </button>
            <Link
              to="/"
              className="border border-[#E2D8CA] bg-[#FAF7F2] text-[#161514] text-xs font-semibold px-6 py-3 rounded-full"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl mb-10 space-y-2">
        <span className="text-xs uppercase tracking-[0.2em] text-[#C81E24] font-semibold">
          Appointment &amp; Demo Checkout
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#161514]">
          Book Your Visit
        </h1>
        <p className="text-sm text-[#5C544D]">
          Select your services, preferred date and time slot (8:30 AM – 9:30 PM), and stylist.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 cols */}
        <div className="lg:col-span-7 space-y-8">
          {/* 1. Services */}
          <div className="bg-[#F1EAE0] border border-[#E2D8CA] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#161514]">
                1. Choose Services
              </h2>
              <span className="text-xs font-mono-num text-[#5C544D]">
                {chosenServices.length} selected
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {services.map((srv) => {
                const checked = selectedServiceIds.includes(srv.id);
                return (
                  <label
                    key={srv.id}
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                      checked
                        ? "bg-[#161514] text-[#FAF7F2] border-[#161514]"
                        : "bg-[#FAF7F2] text-[#161514] border-[#E2D8CA] hover:border-[#B8924A]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleServiceSelection(srv.id)}
                      className="mt-1 accent-[#C81E24]"
                    />
                    <div className="text-xs space-y-0.5">
                      <span className="block font-semibold text-sm">{srv.name}</span>
                      <span className={checked ? "text-[#B8924A]" : "text-[#5C544D]"}>
                        {srv.duration} · {srv.priceLabel}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 2. Date, Time & Stylist */}
          <div className="bg-[#F1EAE0] border border-[#E2D8CA] rounded-2xl p-6 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#161514]">
              2. Date, Time &amp; Stylist
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#161514] mb-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#C81E24]" />
                  Preferred Date
                </label>
                <input
                  type="date"
                  min={todayISO}
                  value={date}
                  onChange={(e) => handleDateChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] text-sm font-mono-num focus:outline-none focus:border-[#C81E24]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#161514] mb-1.5">
                  <User className="w-3.5 h-3.5 text-[#C81E24]" />
                  Stylist Preference
                </label>
                <select
                  value={stylist}
                  onChange={(e) => setStylist(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] text-sm focus:outline-none focus:border-[#C81E24]"
                >
                  <option value="Any available">Any available</option>
                  {teamMembers
                    .filter((m) => !m.id.includes("placeholder"))
                    .map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name} ({m.specialty})
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-[#161514] mb-2">
                <Clock className="w-3.5 h-3.5 text-[#C81E24]" />
                Available Time Slots (8:30 AM – 9:30 PM, past slots hidden)
              </label>
              {availableSlots.length === 0 ? (
                <p className="text-xs text-[#C81E24] bg-[#FAF7F2] p-3 rounded-xl border border-[#C81E24]/30">
                  No more slots left for today. Please choose tomorrow or a future date.
                </p>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 max-h-48 overflow-y-auto pr-1">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`py-2 px-2 rounded-lg text-xs font-mono-num font-medium border transition-colors cursor-pointer ${
                        activeTimeSlot === slot
                          ? "bg-[#C81E24] text-white border-[#C81E24]"
                          : "bg-[#FAF7F2] text-[#161514] border-[#E2D8CA] hover:border-[#161514]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 3. Guest Details */}
          <div className="bg-[#F1EAE0] border border-[#E2D8CA] rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#161514]">
              3. Your Contact Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#161514] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] text-sm focus:outline-none focus:border-[#C81E24]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#161514] mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="10-digit number"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] text-sm focus:outline-none focus:border-[#C81E24]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#161514] mb-1.5">
                Notes (optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any hair length notes, kids haircut, bridal enquiry..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] text-sm focus:outline-none focus:border-[#C81E24]"
              />
            </div>
          </div>
        </div>

        {/* Right 5 cols: Summary & Demo Payment */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 bg-[#161514] text-[#FAF7F2] rounded-2xl p-6 sm:p-7 space-y-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#B8924A]">
              Booking Summary
            </span>
            <h2 className="font-display text-2xl font-semibold mt-1">
              Your Appointment
            </h2>
          </div>

          <div className="space-y-2 text-sm border-y border-white/10 py-4">
            {chosenServices.length === 0 ? (
              <p className="text-[#FAF7F2]/60 text-xs">No services selected yet.</p>
            ) : (
              chosenServices.map((s) => (
                <div key={s.id} className="flex justify-between gap-2">
                  <span>{s.name}</span>
                  <span className="text-xs text-[#B8924A] shrink-0">{s.priceLabel}</span>
                </div>
              ))
            )}
          </div>

          <div className="text-xs space-y-1.5 text-[#FAF7F2]/80">
            <div className="flex justify-between">
              <span>Date</span>
              <span className="font-mono-num text-white">{date}</span>
            </div>
            <div className="flex justify-between">
              <span>Time Slot</span>
              <span className="font-mono-num text-white">{activeTimeSlot || "—"}</span>
            </div>
            <div className="flex justify-between">
              <span>Stylist</span>
              <span className="text-white">{stylist}</span>
            </div>
          </div>

          {/* Demo Payment Box */}
          <div className="bg-white/[0.06] border border-[#B8924A]/40 rounded-xl p-4 space-y-3">
            <div className="flex items-start gap-2 text-xs text-[#B8924A]">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="font-semibold">
                Demo payment, no money is charged. Do not enter real card or UPI details.
              </span>
            </div>

            <div className="space-y-2 text-xs">
              {[
                "Demo UPI (No charge)",
                "Demo Card (No charge)",
                "Demo Pay at Salon",
              ].map((opt) => (
                <label
                  key={opt}
                  className="flex items-center gap-2.5 p-2 rounded-lg bg-white/5 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="demoPayment"
                    value={opt}
                    checked={paymentMethod === opt}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-[#C81E24]"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-xs text-red-300 bg-red-950/60 border border-red-500/40 rounded-lg p-3">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#C81E24] hover:bg-[#a9181d] text-white text-sm font-semibold py-3.5 rounded-full transition-colors cursor-pointer"
          >
            Confirm Demo Booking
          </button>
        </div>
      </form>
    </div>
  );
}
