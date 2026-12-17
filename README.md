# Hairline Family Salon & Bridal Studio — Demo Website

A modern, responsive static web application for **Hairline Family Salon** (Kumaraswamy Layout, Bengaluru), built with **React + Vite + Tailwind CSS + React Router**.

## Features
- **Grounded Salon Data**: All editable content—contact info, opening hours, services, packages, team, real Google Maps reviews, gallery, FAQ, sample bookings, and demo owner credentials—lives in [`src/data/salonData.js`](src/data/salonData.js).
- **Pages**: Home, Services (with category filters & search), Location (with embedded map & directions), Contact, Book Appointment / Demo Checkout, Owner Login (demo), and Owner Dashboard.
- **Booking & Demo Payment**: Multi-service cart, date picker, time-slot generator constrained to opening hours (`8:30 AM – 9:30 PM`, no past slots), stylist selection (`Any available` or named team members), and a clearly labeled **Demo Payment** flow.
- **Owner Dashboard (Demo)**: Persists new bookings and status updates (`Pending`, `Confirmed`, `Completed`, `Cancelled`) in `localStorage` on the same browser.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

For static hosts that use `404.html` fallback (e.g., GitHub Pages), copy `dist/index.html` to `dist/404.html` after building:

```powershell
Copy-Item dist\index.html dist\404.html
```

## Deployment
- **Vercel**: Configured via `vercel.json` rewrites to `/index.html`.
- **Netlify**: Configured via `public/_redirects` (`/* /index.html 200`).
- **GitHub Pages / Other Static Hosts**: Use the `dist/404.html` copy generated after `npm run build`.
