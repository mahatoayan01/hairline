import { createContext, useContext, useEffect, useState } from "react";
import { initialSampleBookings, services } from "../data/salonData";

const BOOKINGS_STORAGE_KEY = "hairline_demo_bookings_v1";
const OWNER_AUTH_KEY = "hairline_demo_owner_auth_v1";

const SalonContext = createContext(null);

export function SalonProvider({ children }) {
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);
  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial sample bookings
    }
    return initialSampleBookings;
  });

  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState(() => {
    try {
      return localStorage.getItem(OWNER_AUTH_KEY) === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(OWNER_AUTH_KEY, isOwnerLoggedIn ? "true" : "false");
    } catch {
      // Ignore storage quota errors
    }
  }, [isOwnerLoggedIn]);

  const toggleServiceSelection = (serviceId) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  };

  const addServiceToBooking = (serviceId) => {
    setSelectedServiceIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
  };

  const clearSelectedServices = () => setSelectedServiceIds([]);

  const selectedServices = services.filter((s) => selectedServiceIds.includes(s.id));

  const addBooking = (bookingPayload) => {
    const newBooking = {
      id: `HL-${Date.now().toString().slice(-6)}`,
      isSample: false,
      createdAt: new Date().toISOString(),
      ...bookingPayload,
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (bookingId, nextStatus) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        let paymentStatus = b.paymentStatus;
        if (nextStatus === "Cancelled") paymentStatus = "Demo Cancelled";
        else if (nextStatus === "Completed" && b.paymentStatus === "Demo Pending") {
          paymentStatus = "Demo Paid (Settled)";
        }
        return { ...b, status: nextStatus, paymentStatus };
      })
    );
  };

  const resetDemoBookings = () => {
    setBookings(initialSampleBookings);
  };

  return (
    <SalonContext.Provider
      value={{
        selectedServiceIds,
        selectedServices,
        toggleServiceSelection,
        addServiceToBooking,
        clearSelectedServices,
        bookings,
        addBooking,
        updateBookingStatus,
        resetDemoBookings,
        isOwnerLoggedIn,
        setIsOwnerLoggedIn,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
}

export function useSalon() {
  const ctx = useContext(SalonContext);
  if (!ctx) throw new Error("useSalon must be used inside SalonProvider");
  return ctx;
}
