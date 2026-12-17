// ============================================================================
// HAIRLINE FAMILY SALON — CENTRALIZED EDITABLE DATA FILE
// Update all salon details, services, prices, hours, team, reviews,
// image paths, sample bookings, and demo owner credentials here.
// ============================================================================

const todayISO = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

const offsetDateISO = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

export const salonInfo = {
  name: "Hairline Family Salon",
  studioTag: "Hairline Family Salon & Bridal Studio",
  tagline: "Thoughtful hair, skin & bridal care for the whole family.",
  subTagline:
    "Unisex beauty parlour & family salon in Kumaraswamy Layout, Bengaluru — naturally lit, welcoming, and open every day.",
  city: "Bengaluru",
  neighborhood: "Kumaraswamy Layout",
  address:
    "1st Floor, Vyasaraya, Ballad Road, 1823, 50 Feet Main Rd, above Domino's Pizza, Kumaraswamy Layout 2nd Stage, Kumaraswamy Layout, Bengaluru, Karnataka 560111",
  shortAddress:
    "1st Floor, above Domino's Pizza, 50 Feet Main Rd, Kumaraswamy Layout 2nd Stage, Bengaluru 560111",
  plusCode: "WH45+MP Bengaluru, Karnataka",
  phoneDisplay: "097311 75250",
  phoneHref: "tel:+919731175250",
  whatsappNumber: "919731175250",
  emailPlaceholder: "hello@hairlinefamilysalon.in (Editable placeholder)",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hairline%20Family%20Salon&query_place_id=ChIJoXO_Wsw_rjsRRUwDWjVLRdE",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Hairline+Family+Salon+Kumaraswamy+Layout+Bengaluru&output=embed",
  rating: 4.7,
  reviewCount: 818,
  reviewBreakdown: [
    { stars: 5, count: 706 },
    { stars: 4, count: 48 },
    { stars: 3, count: 6 },
    { stars: 2, count: 9 },
    { stars: 1, count: 49 },
  ],
  accessibilityNote:
    "Located on the 1st floor above Domino's Pizza (stair access; no wheelchair-accessible entrance listed on Google Maps).",
  amenities: [
    "Unisex & Family Friendly",
    "Good for Kids",
    "Natural Daylight Interior",
    "On-site Services",
    "Restroom Available",
  ],
  paymentMethods: [
    "Credit & Debit Cards",
    "Google Pay / UPI",
    "NFC Mobile Payments",
    "Cash",
  ],
  reviewTopics: [
    { label: "Polite staff", count: 30 },
    { label: "Hair spa", count: 24 },
    { label: "Affordability", count: 18 },
    { label: "Experienced staff", count: 14 },
    { label: "Hair colour", count: 10 },
    { label: "Family salon", count: 7 },
    { label: "Beard trim", count: 6 },
    { label: "Hair smoothening", count: 2 },
    { label: "Dandruff treatment", count: 2 },
    { label: "Eyebrow threading", count: 2 },
  ],
  socialLinks: {
    instagram: {
      handle: "@hairlinefamilysalon.blr (Placeholder — update with real handle)",
      url: "https://www.instagram.com/",
      isPlaceholder: true,
    },
    facebook: {
      label: "Facebook Page (Placeholder — update if available)",
      url: "https://www.facebook.com/",
      isPlaceholder: true,
    },
    whatsapp: {
      label: "WhatsApp 097311 75250",
      url: "https://wa.me/919731175250?text=Hello%20Hairline%20Family%20Salon%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.",
      isPlaceholder: false,
    },
  },
};

export const openingHours = {
  summary: "Open Daily · 8:30 AM – 9:30 PM",
  openHour: 8,
  openMinute: 30,
  closeHour: 21,
  closeMinute: 30,
  slotIntervalMinutes: 30,
  days: [
    { day: "Monday", hours: "8:30 AM – 9:30 PM", isOpen: true },
    { day: "Tuesday", hours: "8:30 AM – 9:30 PM", isOpen: true },
    { day: "Wednesday", hours: "8:30 AM – 9:30 PM", isOpen: true },
    { day: "Thursday", hours: "8:30 AM – 9:30 PM", isOpen: true },
    { day: "Friday", hours: "8:30 AM – 9:30 PM", isOpen: true },
    { day: "Saturday", hours: "8:30 AM – 9:30 PM", isOpen: true },
    { day: "Sunday", hours: "8:30 AM – 9:30 PM", isOpen: true },
  ],
};

export const audienceSegments = [
  {
    id: "women-bridal",
    title: "Women & Bridal Studio",
    subtitle: "Hair styling, smoothening, facials, waxing, nails & bridal prep",
    description:
      "Dedicated bridal & beauty studio care featuring hair smoothening, keratin, dimensional colour, eyebrow threading, manicure, pedicure, and relaxing skin rituals.",
    highlights: ["Bridal Studio Backdrop", "Hair Smoothening & Keratin", "Facials & De-Tan"],
    image: "/images/hairline-family-salon-smoothening-01.jpg",
    imageAlt: "Hair smoothening result in front of the Hairline Family Salon & Bridal Studio backdrop",
    isSampleImage: false,
    sourceLabel: "Google Maps salon photo",
  },
  {
    id: "mens-grooming",
    title: "Men's Grooming & Beard",
    subtitle: "Precision haircuts, beard trims, de-tan & scalp care",
    description:
      "Clean, attentive cuts and beard styling in a naturally lit space—trusted by regular clients for consistent consultations, facials, and dandruff care.",
    highlights: ["Tailored Haircuts", "Beard Trim & Shaping", "De-Tan & Dandruff Care"],
    image: "/images/hairline-family-salon-mens-grooming-sample.jpg",
    imageAlt: "Sample image representing men's haircut and beard grooming craft",
    isSampleImage: true,
    sourceLabel: "Sample image",
  },
  {
    id: "kids-family",
    title: "Kids & Family Visits",
    subtitle: "Listed as Good for Kids & Family Salon on Google Maps",
    description:
      "Warm, polite staff who make children, parents, and elders comfortable—whether it is a quick trim or a full family grooming afternoon.",
    highlights: ["Good for Kids", "Polite & Patient Staff", "Open 8:30 AM – 9:30 PM"],
    image: "/images/hairline-family-salon-interior-2024.jpg",
    imageAlt: "Renovated 2024 Hairline Family Salon interior with gold-framed mirrors and styling chairs",
    isSampleImage: false,
    sourceLabel: "Google Maps salon photo",
  },
];

// Only categories supported by verified Google Maps listing & customer reviews
export const serviceCategories = [
  { id: "all", label: "All Services" },
  { id: "hair", label: "Hair" },
  { id: "mens-grooming", label: "Men's Grooming" },
  { id: "skin", label: "Skin" },
  { id: "nails", label: "Nails & Brows" },
  { id: "waxing-spa", label: "Waxing & Spa" },
  { id: "bridal", label: "Bridal" },
];

export const services = [
  {
    id: "haircut-styling",
    category: "hair",
    name: "Haircut, Shampoo & Conditioning",
    audience: "Unisex & Kids",
    description:
      "Consultation-led haircut with relaxing wash and conditioning tailored to your hair texture and daily routine.",
    duration: "45 min (est. — editable)",
    durationMinutes: 45,
    priceLabel: "Price on request",
    demoEstimate: 450,
    image: "/images/hairline-family-salon-hair-collage-01.jpg",
    imageAlt: "Hairline Family Salon hair styling and haircut transformations collage",
    isSampleImage: false,
    sourceLabel: "Google Maps salon photo",
  },
  {
    id: "hair-smoothening",
    category: "hair",
    name: "Hair Smoothening & Keratin Treatment",
    audience: "Women & Men",
    description:
      "Frizz-control smoothening and keratin care for soft, manageable, naturally glossy hair.",
    duration: "150 min (est. — editable)",
    durationMinutes: 150,
    priceLabel: "Price on request",
    demoEstimate: 3500,
    image: "/images/hairline-family-salon-smoothening-01.jpg",
    imageAlt: "Smooth, glossy hair after smoothening treatment at Hairline Family Salon",
    isSampleImage: false,
    sourceLabel: "Google Maps salon photo",
  },
  {
    id: "hair-colour",
    category: "hair",
    name: "Hair Colour & Highlights",
    audience: "Unisex",
    description:
      "Root touch-ups, global colour, and dimensional highlights matched to your natural undertone.",
    duration: "90 min (est. — editable)",
    durationMinutes: 90,
    priceLabel: "Price on request",
    demoEstimate: 2200,
    image: "/images/hairline-family-salon-hair-colour-sample.jpg",
    imageAlt: "Sample image showing glossy dimensional chestnut hair colour",
    isSampleImage: true,
    sourceLabel: "Sample image",
  },
  {
    id: "hair-spa-dandruff",
    category: "hair",
    name: "Hair Spa & Dandruff Treatment",
    audience: "Unisex",
    description:
      "Nourishing scalp and strand therapy with soothing massage; also available as a targeted anti-dandruff ritual.",
    duration: "60 min (est. — editable)",
    durationMinutes: 60,
    priceLabel: "Price on request",
    demoEstimate: 1100,
    image: "/images/hairline-family-salon-hair-spa-sample.jpg",
    imageAlt: "Sample image of hair spa towels, botanical serum, and scalp care setup",
    isSampleImage: true,
    sourceLabel: "Sample image",
  },
  {
    id: "mens-cut-beard",
    category: "mens-grooming",
    name: "Men's Haircut & Beard Trim",
    audience: "Men",
    description:
      "Precision scissor or fade haircut paired with clean beard shaping and neck finish.",
    duration: "40 min (est. — editable)",
    durationMinutes: 40,
    priceLabel: "Price on request",
    demoEstimate: 400,
    image: "/images/hairline-family-salon-mens-grooming-sample.jpg",
    imageAlt: "Sample image of men's haircut and beard grooming tools in a modern salon",
    isSampleImage: true,
    sourceLabel: "Sample image",
  },
  {
    id: "facial-detan",
    category: "skin",
    name: "Facial & De-Tan Treatment",
    audience: "Unisex",
    description:
      "Deep-cleansing facial and gentle de-tan care designed to refresh dull skin and restore an even glow.",
    duration: "60 min (est. — editable)",
    durationMinutes: 60,
    priceLabel: "Price on request",
    demoEstimate: 1400,
    image: "/images/hairline-family-salon-facial-detan-sample.jpg",
    imageAlt: "Sample image of skincare bowls, botanical mask, and facial towels",
    isSampleImage: true,
    sourceLabel: "Sample image",
  },
  {
    id: "eyebrow-threading",
    category: "nails",
    name: "Eyebrow Threading & Beautification",
    audience: "Women & Men",
    description:
      "Clean, gentle eyebrow shaping and facial threading for balanced natural definition.",
    duration: "15 min (est. — editable)",
    durationMinutes: 15,
    priceLabel: "Price on request",
    demoEstimate: 100,
    image: "/images/hairline-family-salon-eyebrows-nails-01.jpg",
    imageAlt: "Eyebrow threading and nail care results from Hairline Family Salon",
    isSampleImage: false,
    sourceLabel: "Google Maps salon photo",
  },
  {
    id: "manicure-pedicure",
    category: "nails",
    name: "Manicure & Pedicure",
    audience: "Unisex",
    description:
      "Hygienic cuticle care, exfoliation, nail shaping, massage, and polish finish.",
    duration: "60 min (est. — editable)",
    durationMinutes: 60,
    priceLabel: "Price on request",
    demoEstimate: 950,
    image: "/images/hairline-family-salon-pedicure-waxing-sample.jpg",
    imageAlt: "Sample image of calm spa pedicure basin with rose petals and cream towels",
    isSampleImage: true,
    sourceLabel: "Sample image",
  },
  {
    id: "waxing-spa",
    category: "waxing-spa",
    name: "Waxing & Relaxing Spa Services",
    audience: "Women & Men",
    description:
      "Gentle waxing sessions and calming body/head spa add-ons in a clean, private setting.",
    duration: "45 min (est. — editable)",
    durationMinutes: 45,
    priceLabel: "Price on request",
    demoEstimate: 800,
    image: "/images/hairline-family-salon-pedicure-waxing-sample.jpg",
    imageAlt: "Sample image of clean spa towels and warm stone care station",
    isSampleImage: true,
    sourceLabel: "Sample image",
  },
  {
    id: "bridal-studio",
    category: "bridal",
    name: "Bridal Studio Hair & Makeup",
    audience: "Bridal",
    description:
      "Complete bridal & pre-bridal hair styling, saree/dupatta draping, and occasion makeup tailored to your ceremony lighting.",
    duration: "180 min (est. — editable)",
    durationMinutes: 180,
    priceLabel: "Price on request",
    demoEstimate: 8500,
    image: "/images/hairline-family-salon-bridal-sample.jpg",
    imageAlt: "Sample image of Indian bridal vanity with jasmine gajra, gold pins, and brushes",
    isSampleImage: true,
    sourceLabel: "Sample image",
  },
];

export const packages = [
  {
    id: "pkg-bridal",
    badge: "Bridal Studio (Editable)",
    title: "Bridal & Pre-Bridal Ritual",
    audience: "Brides & Family",
    priceLabel: "Price on request",
    note: "Customised after in-salon consultation. Edit package pricing in salonData.js.",
    includes: [
      "Bridal hair styling & floral setting",
      "Pre-bridal facial & de-tan session",
      "Manicure, pedicure & eyebrow threading",
      "Trial consultation with senior stylist",
    ],
  },
  {
    id: "pkg-refresh",
    badge: "Popular Multi-Service",
    title: "Complete Hair & Skin Refresh",
    audience: "Women & Men",
    priceLabel: "Reviews report ₹1,500 – ₹5,000+ depending on treatments",
    note: "Reflects multi-service visits shared in verified Google Maps reviews.",
    includes: [
      "Haircut, shampoo & conditioning",
      "Hair spa or smoothening consultation",
      "Facial / de-tan & eyebrow threading",
      "Manicure or pedicure add-on",
    ],
  },
  {
    id: "pkg-groom",
    badge: "Groom & Family (Editable)",
    title: "Groom & Family Grooming",
    audience: "Men, Kids & Family",
    priceLabel: "Price on request",
    note: "Ideal for wedding families and weekend visits. Edit details in salonData.js.",
    includes: [
      "Men's haircut & beard trim",
      "De-tan facial & anti-dandruff scalp spa",
      "Kids' gentle haircut option",
      "Coordinated group appointment slots",
    ],
  },
];

export const galleryItems = [
  {
    id: "gal-interior-2024",
    title: "2024 Renovated Styling Floor",
    caption:
      "Gold-framed backlit mirrors, charcoal ceiling, and bright red salon trolleys under warm & natural light.",
    image: "/images/hairline-family-salon-interior-2024.jpg",
    alt: "Hairline Family Salon 2024 renovated interior with gold-framed mirrors",
    isSampleImage: false,
    tag: "Google Maps · Interior",
  },
  {
    id: "gal-exterior",
    title: "50 Feet Main Rd Storefront",
    caption:
      "1st Floor above Domino's Pizza in Kumaraswamy Layout with the signature HL red-and-white backlit sign.",
    image: "/images/hairline-family-salon-exterior-01.jpg",
    alt: "Hairline Family Salon exterior signboard above Domino's Pizza",
    isSampleImage: false,
    tag: "Google Maps · Exterior",
  },
  {
    id: "gal-smoothening",
    title: "Smoothening & Bridal Backdrop",
    caption:
      "Fresh hair smoothening finish photographed in front of the #HAIRLINE Family Salon & Bridal Studio wall.",
    image: "/images/hairline-family-salon-smoothening-01.jpg",
    alt: "Hair smoothening result in front of the Hairline Bridal Studio backdrop",
    isSampleImage: false,
    tag: "Google Maps · Real Client Work",
  },
  {
    id: "gal-hair-collage",
    title: "Cuts, Layers & Texture Work",
    caption: "Owner-shared hair styling and smoothening transformations.",
    image: "/images/hairline-family-salon-hair-collage-01.jpg",
    alt: "Hairline Family Salon owner-uploaded hair transformation collage",
    isSampleImage: false,
    tag: "Google Maps · Owner Photo",
  },
  {
    id: "gal-brows-nails",
    title: "Eyebrow Threading & Nail Care",
    caption: "Precision brow shaping and manicure finishes from the studio.",
    image: "/images/hairline-family-salon-eyebrows-nails-01.jpg",
    alt: "Eyebrow threading and nail care collage from Hairline Family Salon",
    isSampleImage: false,
    tag: "Google Maps · Owner Photo",
  },
  {
    id: "gal-interior-2019",
    title: "Calm Care Corners",
    caption: "Earlier studio view showing the serene Zen mural and spacious seating.",
    image: "/images/hairline-family-salon-interior-2019.jpg",
    alt: "Hairline Family Salon interior with Zen wall mural",
    isSampleImage: false,
    tag: "Google Maps · Interior",
  },
];

// Clearly marked placeholder for Before/After comparison pairs (replace with real pairs when available)
export const beforeAfterPlaceholders = [
  {
    id: "ba-1",
    title: "Hair Smoothening & Frizz Control (Placeholder)",
    note: "Before/After pair placeholder — upload real client before & after photos here.",
    beforeLabel: "Before photo (placeholder)",
    afterImage: "/images/hairline-family-salon-smoothening-01.jpg",
    afterLabel: "Real salon after-result (Google Maps)",
  },
  {
    id: "ba-2",
    title: "Bridal Hair & Makeup Transformation (Placeholder)",
    note: "Before/After pair placeholder — upload real bridal before & after photos here.",
    beforeLabel: "Before photo (placeholder)",
    afterImage: "/images/hairline-family-salon-bridal-sample.jpg",
    afterLabel: "Sample image (placeholder)",
  },
];

// Team names verified from Google Maps customer reviews; neutral monogram badges used (no stock faces)
export const teamMembers = [
  {
    id: "naveen",
    name: "Naveen (Naveenkumar)",
    initials: "NK",
    role: "Owner & Senior Hair Stylist",
    specialty: "Haircuts, Hair Spa & Colour",
    note: "Frequently praised in Google Maps reviews for attentive haircuts, spa, and colour consultations.",
  },
  {
    id: "vidya",
    name: "Vidya",
    initials: "VD",
    role: "Owner & Studio Lead",
    specialty: "Family & Bridal Coordination",
    note: "Co-owner named on the Google Maps profile.",
  },
  {
    id: "megha",
    name: "Megha",
    initials: "MG",
    role: "Skin & Beauty Specialist",
    specialty: "Facials, De-Tan, Eyebrows & Pedicure",
    note: "Recommended in reviews for attention to detail on facials, de-tan treatments, eyebrows, and pedicures.",
  },
  {
    id: "varsha",
    name: "Varsha",
    initials: "VS",
    role: "Brow & Beauty Stylist",
    specialty: "Eyebrow Threading & Grooming",
    note: "Highlighted by clients in recent Google Maps reviews for eyebrow shaping.",
  },
  {
    id: "jasmine",
    name: "Jasmine",
    initials: "JS",
    role: "All-Round Beauty Stylist",
    specialty: "Hair, Skin & Care Services",
    note: "Praised in recent customer reviews for friendly, thorough service.",
  },
  {
    id: "ikram",
    name: "Ikram",
    initials: "IK",
    role: "Hair & Grooming Stylist",
    specialty: "Haircuts & Beard Styling",
    note: "Mentioned by name in Google Maps customer reviews.",
  },
  {
    id: "stylist-placeholder",
    name: "Stylist 7 (Editable Placeholder)",
    initials: "HL",
    role: "Add Team Member",
    specialty: "Editable in src/data/salonData.js",
    note: "Use this slot to add another stylist or bridal artist.",
  },
];

// Verbatim customer reviews from Google Maps (Hairline Family Salon, Kumaraswamy Layout)
export const customerReviews = [
  {
    id: "rev-1",
    author: "Deepak Shebani",
    meta: "Local Guide · 68 reviews",
    rating: 5,
    date: "3 months ago",
    text: "Had a great experience with the facial, de-tan treatment, and haircut. Everything was done professionally, and I’m really happy with the results. Special thanks to Miss Megha for her excellent service, attention to detail, and friendly nature. Highly recommended!",
  },
  {
    id: "rev-2",
    author: "Tejaswini S",
    meta: "Local Guide · 11 reviews",
    rating: 5,
    date: "a week ago",
    text: "I had a great experience, from the service to the polite staff, especially Naveen for my haircut, Varsha for my eyebrows, and Jasmine for everything else. I recommend this place if anyone wants to look good.",
  },
  {
    id: "rev-3",
    author: "Merlin Jasmin Merlin Jasmin",
    meta: "Google Review · ₹4,500–5,000",
    rating: 5,
    date: "a week ago",
    text: "I had a wonderful experience at Hairline Salon The staff were very friendly professional and welcoming The service was excellent and I really loved the way they treated me with care and patience. The salon has a lovely atmosphere and I am very happy with the overall experience Highly recommended ❤️",
  },
  {
    id: "rev-4",
    author: "vasanth s",
    meta: "Local Guide · 329 reviews",
    rating: 5,
    date: "2 years ago",
    text: "Excellent service and commendable job by staff. From being greeted, asking what you want, providing suggestions and getting the job done with satisfaction is what you experience in this Saloon. Saloon is well lit with a lot of natural lighting so that you get to know how you really look rather than too much artificial light that makes you feel good looking indoors. Located on the main road is another advantage of this saloon.",
  },
  {
    id: "rev-5",
    author: "Apoorva Kamath",
    meta: "Local Guide · ₹1,500–2,000",
    rating: 5,
    date: "Edited a week ago",
    text: "I got eyebrows and pedicure done. Megha had done an amazing job. Really great service!! Overall really good service!! Would recommend it!",
  },
  {
    id: "rev-6",
    author: "Himaja G",
    meta: "Google Review · ₹5,000+",
    rating: 5,
    date: "a week ago",
    text: "Exceptional service by Naveenkumar!! Very happy with the haircut, spa and hair colour!!",
  },
  {
    id: "rev-7",
    author: "Sinchana S Hegde",
    meta: "Google Review · 7 reviews",
    rating: 5,
    date: "a month ago",
    text: "Very good service. Got my smoothening done here. Affordable and made my hair feel smooth and good",
  },
  {
    id: "rev-8",
    author: "Raksha S",
    meta: "Google Review · 4 reviews",
    rating: 5,
    date: "2 weeks ago",
    text: "It was just a super experience and the staffs here treat you soo well and good.",
  },
];

// Instagram feed placeholders (no official Instagram link was listed on Google Maps)
export const instagramPlaceholders = [
  {
    id: "ig-1",
    caption: "Fresh smoothening finish at #HAIRLINE Bridal & Family Studio (Placeholder post)",
    image: "/images/hairline-family-salon-smoothening-01.jpg",
    isSampleImage: false,
  },
  {
    id: "ig-2",
    caption: "Inside our newly renovated Kumaraswamy Layout studio (Placeholder post)",
    image: "/images/hairline-family-salon-interior-2024.jpg",
    isSampleImage: false,
  },
  {
    id: "ig-3",
    caption: "Eyebrow threading & manicure studio highlights (Placeholder post)",
    image: "/images/hairline-family-salon-eyebrows-nails-01.jpg",
    isSampleImage: false,
  },
  {
    id: "ig-4",
    caption: "Bridal prep & floral hair setting inspiration (Sample image placeholder)",
    image: "/images/hairline-family-salon-bridal-sample.jpg",
    isSampleImage: true,
  },
];

export const faqs = [
  {
    q: "Where is Hairline Family Salon located?",
    a: "We are on the 1st Floor above Domino's Pizza on 50 Feet Main Road, Kumaraswamy Layout 2nd Stage, Bengaluru 560111. Please note entry is via stairs (no wheelchair-accessible entrance is listed on Google Maps).",
  },
  {
    q: "What are your opening hours?",
    a: "We are open all 7 days of the week, Monday through Sunday, from 8:30 AM to 9:30 PM.",
  },
  {
    q: "Do you serve men, women, and children?",
    a: "Yes. Hairline Family Salon is a unisex family salon marked as Good for Kids on Google Maps, offering haircuts, beard trims, hair spa, smoothening, facials, waxing, manicure, pedicure, and bridal studio services.",
  },
  {
    q: "How does pricing work for hair and beauty treatments?",
    a: "Final pricing depends on hair length, density, and chosen products. Verified Google Maps reviews note multi-service visits typically range from ₹1,500–₹2,000 for brows & pedicure up to ₹4,500–₹5,000+ for full hair colour, spa, and facial packages. Call 097311 75250 or ask at reception for an exact quote.",
  },
  {
    q: "What payment methods do you accept at the salon?",
    a: "At the salon reception we accept Credit Cards, Debit Cards, Google Pay / UPI, NFC mobile payments, and Cash. Online checkout on this demo website is a demo only and does not charge real money.",
  },
];

// ============================================================================
// OWNER DEMO CREDENTIALS & PRELOADED SAMPLE BOOKINGS (DEMO ONLY)
// ============================================================================
export const demoOwnerCredentials = {
  email: "owner@hairline.demo",
  passcode: "hairline2026",
  disclaimer:
    "Demo login only — client-side simulation stored in your browser's localStorage. Not real authentication or security.",
};

export const initialSampleBookings = [
  {
    id: "HL-DEMO-1001",
    isSample: true,
    customerName: "Ananya R. (Sample)",
    customerPhone: "98450 00001",
    serviceIds: ["hair-smoothening"],
    serviceNames: ["Hair Smoothening & Keratin Treatment"],
    stylist: "Naveen (Naveenkumar)",
    date: todayISO(),
    timeSlot: "11:00 AM",
    status: "Confirmed",
    demoAmount: 3500,
    paymentMethod: "Demo UPI (No charge)",
    paymentStatus: "Demo Paid",
    createdAt: new Date().toISOString(),
  },
  {
    id: "HL-DEMO-1002",
    isSample: true,
    customerName: "Karthik M. (Sample)",
    customerPhone: "98450 00002",
    serviceIds: ["mens-cut-beard", "facial-detan"],
    serviceNames: ["Men's Haircut & Beard Trim", "Facial & De-Tan Treatment"],
    stylist: "Ikram",
    date: todayISO(),
    timeSlot: "04:30 PM",
    status: "Pending",
    demoAmount: 1800,
    paymentMethod: "Demo Pay at Salon",
    paymentStatus: "Demo Pending",
    createdAt: new Date().toISOString(),
  },
  {
    id: "HL-DEMO-1003",
    isSample: true,
    customerName: "Divya K. (Sample)",
    customerPhone: "98450 00003",
    serviceIds: ["eyebrow-threading", "manicure-pedicure"],
    serviceNames: ["Eyebrow Threading & Beautification", "Manicure & Pedicure"],
    stylist: "Megha",
    date: todayISO(),
    timeSlot: "06:00 PM",
    status: "Completed",
    demoAmount: 1050,
    paymentMethod: "Demo Card (No charge)",
    paymentStatus: "Demo Paid",
    createdAt: new Date().toISOString(),
  },
  {
    id: "HL-DEMO-1004",
    isSample: true,
    customerName: "Shruti & Family (Sample)",
    customerPhone: "98450 00004",
    serviceIds: ["haircut-styling", "hair-spa-dandruff"],
    serviceNames: ["Haircut, Shampoo & Conditioning", "Hair Spa & Dandruff Treatment"],
    stylist: "Any available",
    date: offsetDateISO(1),
    timeSlot: "12:30 PM",
    status: "Confirmed",
    demoAmount: 1550,
    paymentMethod: "Demo UPI (No charge)",
    paymentStatus: "Demo Paid",
    createdAt: new Date().toISOString(),
  },
  {
    id: "HL-DEMO-1005",
    isSample: true,
    customerName: "Rohan S. (Sample)",
    customerPhone: "98450 00005",
    serviceIds: ["mens-cut-beard"],
    serviceNames: ["Men's Haircut & Beard Trim"],
    stylist: "Any available",
    date: offsetDateISO(-1),
    timeSlot: "05:00 PM",
    status: "Cancelled",
    demoAmount: 400,
    paymentMethod: "Demo Pay at Salon",
    paymentStatus: "Demo Cancelled",
    createdAt: new Date().toISOString(),
  },
];
