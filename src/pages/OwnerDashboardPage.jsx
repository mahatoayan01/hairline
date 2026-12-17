import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  IndianRupee,
  LogOut,
  RotateCcw,
  ShieldAlert,
  Users,
} from "lucide-react";
import { useSalon } from "../context/SalonContext";

const STATUS_OPTIONS = ["Pending", "Confirmed", "Completed", "Cancelled"];

const getLocalTodayISO = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

export function OwnerDashboardPage() {
  const {
    bookings,
    updateBookingStatus,
    resetDemoBookings,
    isOwnerLoggedIn,
    setIsOwnerLoggedIn,
  } = useSalon();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    if (!isOwnerLoggedIn) {
      navigate("/owner-login", { replace: true });
    }
  }, [isOwnerLoggedIn, navigate]);

  if (!isOwnerLoggedIn) return null;

  const todayISO = getLocalTodayISO();
  const todaysBookings = bookings.filter((b) => b.date === todayISO);

  const nonCancelled = bookings.filter((b) => b.status !== "Cancelled");
  const totalDemoRevenue = nonCancelled.reduce((sum, b) => sum + (b.demoAmount || 0), 0);
  const todaysDemoRevenue = todaysBookings
    .filter((b) => b.status !== "Cancelled")
    .reduce((sum, b) => sum + (b.demoAmount || 0), 0);

  const filteredBookings =
    statusFilter === "All"
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);

  const handleLogout = () => {
    setIsOwnerLoggedIn(false);
    navigate("/owner-login");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2D8CA] pb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#C81E24] font-semibold">
            Demo Owner Portal
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#161514]">
            Hairline Family Salon — Dashboard
          </h1>
          <p className="text-xs text-[#5C544D] mt-1 inline-flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-[#B8924A]" />
            Demo only: sample amounts &amp; bookings are stored in your browser&apos;s localStorage.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={resetDemoBookings}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full border border-[#E2D8CA] bg-[#F1EAE0] hover:bg-[#E2D8CA] text-[#161514] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Sample Data
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-[#161514] hover:bg-[#C81E24] text-white cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Log Out
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#161514] text-[#FAF7F2] rounded-2xl p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-[#B8924A]">
            <span>Today&apos;s Appointments</span>
            <Calendar className="w-4 h-4" />
          </div>
          <p className="font-mono-num text-3xl font-semibold">{todaysBookings.length}</p>
          <p className="text-[11px] text-[#FAF7F2]/60">Dated {todayISO}</p>
        </div>

        <div className="bg-[#F1EAE0] border border-[#E2D8CA] rounded-2xl p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-[#5C544D]">
            <span>Today&apos;s Demo Revenue</span>
            <IndianRupee className="w-4 h-4 text-[#C81E24]" />
          </div>
          <p className="font-mono-num text-3xl font-semibold text-[#161514]">
            ₹{todaysDemoRevenue.toLocaleString("en-IN")}
          </p>
          <p className="text-[11px] text-[#5C544D]">Sample estimate (demo only)</p>
        </div>

        <div className="bg-[#F1EAE0] border border-[#E2D8CA] rounded-2xl p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-[#5C544D]">
            <span>Total Online Bookings</span>
            <Users className="w-4 h-4 text-[#B8924A]" />
          </div>
          <p className="font-mono-num text-3xl font-semibold text-[#161514]">
            {bookings.length}
          </p>
          <p className="text-[11px] text-[#5C544D]">Includes sample + new bookings</p>
        </div>

        <div className="bg-[#F1EAE0] border border-[#E2D8CA] rounded-2xl p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-[#5C544D]">
            <span>Total Demo Revenue</span>
            <IndianRupee className="w-4 h-4 text-[#C81E24]" />
          </div>
          <p className="font-mono-num text-3xl font-semibold text-[#161514]">
            ₹{totalDemoRevenue.toLocaleString("en-IN")}
          </p>
          <p className="text-[11px] text-[#5C544D]">Excludes cancelled bookings</p>
        </div>
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {["All", ...STATUS_OPTIONS].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
              statusFilter === st
                ? "bg-[#161514] text-white"
                : "bg-[#F1EAE0] text-[#5C544D] hover:text-[#161514]"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Bookings & Payment History Table */}
      <div className="bg-[#FAF7F2] border border-[#E2D8CA] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#F1EAE0] border-b border-[#E2D8CA] text-[#5C544D] text-xs uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Booking</th>
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4">Services</th>
                <th className="py-3.5 px-4">Date &amp; Slot</th>
                <th className="py-3.5 px-4">Stylist</th>
                <th className="py-3.5 px-4">Demo Payment</th>
                <th className="py-3.5 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2D8CA]">
              {filteredBookings.map((b) => (
                <tr key={b.id} className="hover:bg-[#F1EAE0]/40">
                  <td className="py-3.5 px-4 align-top">
                    <span className="font-mono-num font-semibold text-[#161514] block">
                      {b.id}
                    </span>
                    {b.isSample && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F1EAE0] text-[#5C544D]">
                        Sample
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 align-top">
                    <span className="font-semibold text-[#161514] block">
                      {b.customerName}
                    </span>
                    <span className="font-mono-num text-xs text-[#5C544D]">
                      {b.customerPhone}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 align-top max-w-[220px]">
                    <span className="text-xs text-[#161514]">
                      {b.serviceNames.join(", ")}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 align-top font-mono-num text-xs">
                    <span className="block text-[#161514]">{b.date}</span>
                    <span className="text-[#5C544D]">{b.timeSlot}</span>
                  </td>
                  <td className="py-3.5 px-4 align-top text-xs text-[#161514]">
                    {b.stylist}
                  </td>
                  <td className="py-3.5 px-4 align-top text-xs">
                    <span className="font-mono-num font-semibold text-[#161514] block">
                      ₹{(b.demoAmount || 0).toLocaleString("en-IN")} (Demo)
                    </span>
                    <span className="text-[#5C544D]">
                      {b.paymentMethod} · {b.paymentStatus}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 align-top">
                    <select
                      aria-label={`Status for ${b.id}`}
                      value={b.status}
                      onChange={(e) => updateBookingStatus(b.id, e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg border border-[#E2D8CA] bg-[#FAF7F2] text-xs font-semibold text-[#161514] focus:outline-none focus:border-[#C81E24]"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
