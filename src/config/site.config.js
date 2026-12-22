/**
 * Shyam Brothers — Central Site Configuration
 * ---------------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH for client handover.
 * Update phone, email, GST, address, social links, or Google Review URL here
 * and every page, header, footer, WhatsApp builder, and RFQ desk updates.
 */

export const SITE_CONFIG = {
  brand: {
    name: "Shyam Brothers",
    legalName: "Shyam Brothers",
    shortName: "Shyam DI",
    tagline: "Engineered Ductile Iron Water Infrastructure",
    domain: "https://shyambrotherdipipes.in",
    established: 2017,
    owner: "Shubham Tiwari",
    gstin: "09AFCPT1332F1ZN",
    logoDark: "public/brand/logo.svg",
    logoLight: "public/brand/logo-light.svg",
    favicon: "public/brand/favicon.svg"
  },

  contact: {
    phonePrimary: "+91 98390 29798",
    phoneHref: "+919839029798",
    phoneSecondary: "+91 79434 36822",
    whatsappNumber: "919839029798",
    email: "sales@shyambrotherdipipes.in",
    addressLine: "Latouche Road / Rawatpur Area, Kanpur, Uttar Pradesh — 208001",
    city: "Kanpur",
    state: "Uttar Pradesh",
    pincode: "208001",
    hours: "Mon – Sat · 9:30 AM – 7:30 PM IST",
    mapsUrl: "https://maps.google.com/?q=Latouche+Road+Kanpur+208001",
    /* Replace with exact Google Business Profile short review URL after launch */
    googleReviewUrl: "https://www.google.com/search?q=Shyam+Brothers+DI+Pipes+Kanpur"
  },

  features: {
    bilingualToggle: true,
    commandPalette: true,
    quoteBasket: true,
    showSampleReviewBadges: true
  },

  nav: [
    { id: "home", label: { en: "Home", hi: "होम" }, href: "index.html" },
    { id: "products", label: { en: "Catalog", hi: "कैटलॉग" }, href: "pages/products.html" },
    { id: "engineer", label: { en: "Calculator", hi: "कैलकुलेटर" }, href: "pages/engineer.html" },
    { id: "about", label: { en: "Company", hi: "कंपनी" }, href: "pages/about.html" },
    { id: "contact", label: { en: "Get Price", hi: "रेट जानें" }, href: "pages/contact.html" }
  ]
};
