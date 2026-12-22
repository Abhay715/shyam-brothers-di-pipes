/**
 * Shyam Brothers — Structured Engineering & Catalog Dataset
 * Contains IS 8329 pipe specifications, cinematic reel scenes, cross-section
 * layers, dispatch hub corridors, DI vs HDPE comparator constants, FAQs & reviews.
 */

export const HERO_SCENES = [
  {
    id: "stockyard",
    image: "public/images/hero-pipes.jpg",
    chapter: "01 / SUPPLY",
    title: {
      en: 'Engineered for <span class="hl">100-Year Water</span> Infrastructure.',
      hi: '<span class="hl">100 साल चलने वाली</span> जल इन्फ्रास्ट्रक्चर पाइपलाइन।'
    },
    subtitle: {
      en: "High-pressure IS 8329 Ductile Iron (DI) Spun Pipes, Double Flanged Risers & IS 9523 Fittings dispatched from Kanpur across Uttar Pradesh & India.",
      hi: "कानपुर से पूरे उत्तर प्रदेश और भारत में IS 8329 DI स्पन पाइप, डबल फ्लैंज्ड राइज़र और IS 9523 फिटिंग्स की तेज़ और GST सत्यापित सप्लाई।"
    },
    telemetry: [
      { label: "Standard", value: "IS 8329:2000" },
      { label: "Diameter", value: "DN 80 – 1000+" },
      { label: "Design Life", value: "100+ Years" }
    ]
  },
  {
    id: "foundry",
    image: "public/images/product-di-pipes.jpg",
    filter: "contrast(1.12) brightness(0.62) saturate(0.92)",
    chapter: "02 / METALLURGY",
    title: {
      en: 'Centrifugal <span class="hl">Ductile Strength</span>. Built for Surge.',
      hi: 'सेंट्रीफ्यूगल <span class="hl">डक्टाइल मज़बूती</span>। हर प्रेशर के लिए तैयार।'
    },
    subtitle: {
      en: "Spheroidal graphite microstructure absorbs water hammer, seismic shifts, and heavy highway loads where brittle plastics fail.",
      hi: "स्फेरोइडल ग्रेफाइट संरचना वॉटर हैमर, भारी ट्रैफिक और हाई-प्रेशर पंपिंग में बेमिसाल मज़बूती देती है।"
    },
    telemetry: [
      { label: "Tensile Min", value: "420 MPa" },
      { label: "Test Pressure", value: "Up to 40 bar" },
      { label: "Elongation", value: "≥ 10%" }
    ]
  },
  {
    id: "tunnel",
    image: "public/images/product-fittings.jpg",
    filter: "contrast(1.16) brightness(0.58) hue-rotate(190deg) saturate(1.15)",
    chapter: "03 / HYDRAULICS",
    title: {
      en: 'Mirror-Smooth <span class="hl">Flow Efficiency</span>. Lower Pumping Cost.',
      hi: 'बेहतर <span class="hl">फ्लो एफिशिएंसी</span>। कम बिजली और पंपिंग खर्च।'
    },
    subtitle: {
      en: "Centrifugally applied cement mortar lining delivers a Hazen-Williams C-factor of ~140 and larger internal bore for decades of energy savings.",
      hi: "सीमेंट मोर्टार लाइनिंग (C ≈ 140) दशकों तक पानी की शुद्धता और पंपिंग ऊर्जा की बचत सुनिश्चित करती है।"
    },
    telemetry: [
      { label: "Hazen C-Factor", value: "C ≈ 140" },
      { label: "Int. Lining", value: "Cement Mortar" },
      { label: "Corrosion Coat", value: "Zinc + Bitumen" }
    ]
  },
  {
    id: "aerial",
    image: "public/images/infra-project.jpg",
    filter: "contrast(1.08) brightness(0.76) saturate(1.08)",
    chapter: "04 / MISSION INDIA",
    title: {
      en: 'Powering <span class="hl">Jal Jeevan Mission</span> &amp; AMRUT 2.0.',
      hi: '<span class="hl">जल जीवन मिशन</span> और AMRUT 2.0 के लिए विश्वसनीय सप्लाई।'
    },
    subtitle: {
      en: "Consolidated GST billing, matched IS 9523 fittings, gaskets, and TPIA documentation — one dependable desk in Kanpur since 2017.",
      hi: "सिंगल GST बिलिंग, मैच्ड IS 9523 फिटिंग्स, गैस्केट और TPIA डॉक्यूमेंटेशन — 2017 से आपका भरोसेमंद पार्टनर।"
    },
    telemetry: [
      { label: "Hub Location", value: "Kanpur, UP" },
      { label: "Quote SLA", value: "Within 2 Hrs" },
      { label: "GSTIN", value: "09AFCPT1332F1ZN" }
    ]
  }
];

/* IS 8329:2000 Centrifugally Cast DI Pipe Master Engineering Table */
export const IS8329_TABLE = [
  { dn: 80,   de: 98,   k7Wall: 5.0, k7KgM: 10.3, k9Wall: 6.0, k9KgM: 12.2, stdLen: 5.5, wpK9: 40, maxPer16T: 210 },
  { dn: 100,  de: 118,  k7Wall: 5.0, k7KgM: 12.5, k9Wall: 6.0, k9KgM: 15.1, stdLen: 5.5, wpK9: 40, maxPer16T: 170 },
  { dn: 150,  de: 170,  k7Wall: 5.0, k7KgM: 18.3, k9Wall: 6.3, k9KgM: 22.8, stdLen: 5.5, wpK9: 40, maxPer16T: 112 },
  { dn: 200,  de: 222,  k7Wall: 5.0, k7KgM: 24.0, k9Wall: 6.4, k9KgM: 30.6, stdLen: 5.5, wpK9: 40, maxPer16T: 84 },
  { dn: 250,  de: 274,  k7Wall: 5.3, k7KgM: 31.3, k9Wall: 6.8, k9KgM: 40.2, stdLen: 5.5, wpK9: 40, maxPer16T: 64 },
  { dn: 300,  de: 326,  k7Wall: 5.6, k7KgM: 39.7, k9Wall: 7.2, k9KgM: 50.8, stdLen: 5.5, wpK9: 40, maxPer16T: 50 },
  { dn: 350,  de: 378,  k7Wall: 6.0, k7KgM: 49.0, k9Wall: 7.7, k9KgM: 63.1, stdLen: 5.5, wpK9: 32, maxPer16T: 40 },
  { dn: 400,  de: 429,  k7Wall: 6.3, k7KgM: 58.6, k9Wall: 8.1, k9KgM: 74.5, stdLen: 5.5, wpK9: 32, maxPer16T: 34 },
  { dn: 450,  de: 480,  k7Wall: 6.6, k7KgM: 68.8, k9Wall: 8.6, k9KgM: 88.2, stdLen: 5.5, wpK9: 32, maxPer16T: 28 },
  { dn: 500,  de: 532,  k7Wall: 7.0, k7KgM: 88.0, k9Wall: 9.0, k9KgM: 113.0, stdLen: 5.5, wpK9: 32, maxPer16T: 22 },
  { dn: 600,  de: 635,  k7Wall: 7.7, k7KgM: 115.0, k9Wall: 9.9, k9KgM: 148.0, stdLen: 5.5, wpK9: 32, maxPer16T: 17 },
  { dn: 700,  de: 738,  k7Wall: 8.4, k7KgM: 145.0, k9Wall: 10.8, k9KgM: 186.0, stdLen: 6.0, wpK9: 25, maxPer16T: 12 },
  { dn: 800,  de: 842,  k7Wall: 9.1, k7KgM: 179.0, k9Wall: 11.7, k9KgM: 229.0, stdLen: 6.0, wpK9: 25, maxPer16T: 10 },
  { dn: 900,  de: 945,  k7Wall: 9.8, k7KgM: 216.0, k9Wall: 12.6, k9KgM: 277.0, stdLen: 6.0, wpK9: 25, maxPer16T: 8 },
  { dn: 1000, de: 1048, k7Wall: 10.5, k7KgM: 256.0, k9Wall: 13.5, k9KgM: 329.0, stdLen: 6.0, wpK9: 25, maxPer16T: 7 }
];

/* Interactive DI Pipe Cross-Section Layer Inspector (Saint-Gobain PAM inspired) */
export const PIPE_LAYERS = [
  {
    id: "bitumen",
    name: "Outer Bitumen / Epoxy Seal",
    spec: "≥ 70 µm finishing coat",
    color: "#1e293b",
    summary: "Black bituminous paint or blue fusion-bonded epoxy forms the outer moisture & chemical barrier against acidic groundwater and transport abrasion.",
    benefit: "Blocks soil-moisture ingress & UV weathering"
  },
  {
    id: "zinc",
    name: "Metallic Zinc Sacrificial Layer",
    spec: "130 – 200 g/m² sprayed Zn",
    color: "#38bdf8",
    summary: "Flame-sprayed pure metallic zinc reacts electrochemically with soil to self-heal micro-scratches, delivering galvanic cathodic protection.",
    benefit: "Prevents pitting corrosion for 100+ years"
  },
  {
    id: "core",
    name: "Spheroidal Graphite DI Core",
    spec: "IS 8329 · Min 420 MPa tensile",
    color: "#f59e0b",
    summary: "Centrifugally cast Ductile Iron barrel with nodular graphite gives steel-like strength with cast-iron corrosion longevity and ≥10% elongation.",
    benefit: "Resists water hammer, impact & heavy road loads"
  },
  {
    id: "cement",
    name: "Cement Mortar Internal Lining",
    spec: "3 – 6 mm spun lining · C ≈ 140",
    color: "#cbd5e1",
    summary: "Smooth alkaline OPC/PSC cement mortar lining stops internal tuberculation and keeps potable water fresh while minimizing friction loss.",
    benefit: "Up to 25% lower lifetime pumping power cost"
  }
];

/* Dispatch Hub Corridor Network (Kanpur → Key UP & North India Cities) */
export const DISPATCH_CITIES = [
  { id: "kanpur",     name: "Kanpur (Hub)",  x: 42, y: 56, km: 0,   eta: "Same-day",  note: "Central stockyard · Latouche Rd / Rawatpur" },
  { id: "unnao",      name: "Unnao",         x: 49, y: 52, km: 28,  eta: "2–3 hrs",   note: "Express local truck dispatch" },
  { id: "lucknow",    name: "Lucknow",       x: 56, y: 43, km: 88,  eta: "4–6 hrs",   note: "Daily Jal Nigam / AMRUT corridor" },
  { id: "jhansi",     name: "Jhansi",        x: 28, y: 80, km: 228, eta: "1 day",     note: "Bundelkhand JJM supply route" },
  { id: "prayagraj",  name: "Prayagraj",     x: 68, y: 69, km: 205, eta: "1 day",     note: "NH-19 bulk multi-axle route" },
  { id: "varanasi",   name: "Varanasi",      x: 84, y: 66, km: 330, eta: "1–2 days",  note: "Eastern UP project dispatches" },
  { id: "agra",       name: "Agra",          x: 16, y: 44, km: 285, eta: "1–2 days",  note: "Western UP & Expressway link" },
  { id: "gorakhpur",  name: "Gorakhpur",     x: 82, y: 26, km: 356, eta: "1–2 days",  note: "Purvanchal water grid supply" },
  { id: "ncr",        name: "Delhi NCR",     x: 14, y: 18, km: 495, eta: "2 days",    note: "Full 25T trailer corridor" }
];

export const PRODUCTS = [
  {
    id: "di-k9-spun",
    category: "DI Pipes",
    standard: "IS 8329",
    title: "DI Spun Pipe — Class K9",
    shortDesc: "Heavy-duty centrifugally cast Ductile Iron pressure pipes for municipal water transmission, pumping mains & trunk lines.",
    dnRange: "DN 80 – DN 1000+",
    coating: "Zinc + Bitumen / Cement Mortar",
    joint: "Push-on (Tyton) Socket & Spigot",
    length: "5.5m / 6.0m",
    image: "public/images/product-di-pipes.jpg",
    stock: "Ready Stock",
    applications: ["Jal Jeevan Mission Pumping Mains", "AMRUT 2.0 Urban Trunk Lines", "Industrial Water Supply"],
    highlights: ["100+ year expected service life", "Hydrostatic & tensile tested per IS 8329", "TPIA inspection documentation support"]
  },
  {
    id: "di-k7-spun",
    category: "DI Pipes",
    standard: "IS 8329",
    title: "DI Spun Pipe — Class K7",
    shortDesc: "Cost-optimized Ductile Iron pipes built for gravity distribution networks, sewerage lines & lower pressure zones.",
    dnRange: "DN 80 – DN 1000",
    coating: "Zinc + Bitumen / Cement Mortar",
    joint: "Push-on (Tyton) Socket & Spigot",
    length: "5.5m / 6.0m",
    image: "public/images/hero-pipes.jpg",
    stock: "Ready Stock",
    applications: ["Gravity Water Distribution", "Municipal Sewerage Networks", "Township & Smart City Lines"],
    highlights: ["Optimized wall thickness lowers BOQ cost", "Smooth cement mortar interior (C ≈ 140)", "Fast push-on site jointing"]
  },
  {
    id: "di-double-flanged",
    category: "Flanged Pipes",
    standard: "IS 8329 / IS 1538",
    title: "DI Double Flanged Pipe",
    shortDesc: "Precision-drilled flanged pipes for vertical risers, pump house headers, overhead tanks (OHT) & WTP/STP manifolds.",
    dnRange: "DN 80 – DN 800",
    coating: "Epoxy / Bitumen Exterior",
    joint: "PN10 / PN16 Drilled Flanges",
    length: "1.0m – 5.5m (Custom)",
    image: "public/images/product-di-pipes.jpg",
    stock: "Ready Stock",
    applications: ["Pump Houses & STP/WTP Plants", "OHT Vertical Risers", "Bridge & Culvert Crossings"],
    highlights: ["Custom cut-lengths with bolted flanges", "Zero-leakage face alignment", "IS 1538 / EN 1092-2 drilling"]
  },
  {
    id: "di-mj-collars",
    category: "DI Fittings",
    standard: "IS 9523",
    title: "DI Mechanical Joint (MJ) Collars",
    shortDesc: "Heavy-duty MJ collars supplied complete with EPDM/SBR rubber gaskets and GI nut-bolt kits for fast joining & repairs.",
    dnRange: "DN 80 – DN 800",
    coating: "Black Bitumen / Blue Epoxy",
    joint: "Mechanical Joint (Bolted)",
    length: "Standard IS 9523",
    image: "public/images/product-fittings.jpg",
    stock: "Ready Stock",
    applications: ["Rapid Pipeline Repairs", "Plain-End DI Pipe Joining", "High-Vibration Utility Lines"],
    highlights: ["Generous angular deflection", "Complete rubber gasket & fastener kit", "Anti-corrosion epoxy option"]
  },
  {
    id: "di-bends-tees",
    category: "DI Fittings",
    standard: "IS 9523",
    title: "DI Bends, Tees & Reducers",
    shortDesc: "Complete range of 90°/45°/22.5°/11.25° bends, all-flanged tees, concentric tapers & end caps matched to K9/K7 pressure.",
    dnRange: "DN 80 – DN 1000",
    coating: "Fusion Bonded Epoxy / Bitumen",
    joint: "Socket / Double Flanged / MJ",
    length: "Standard IS 9523",
    image: "public/images/product-fittings.jpg",
    stock: "Ready Stock",
    applications: ["Urban Distribution Branches", "Directional Changes", "Diameter Transition Nodes"],
    highlights: ["Kesoram & BIS-compliant sourcing", "Matched K9/K7 pressure class", "Hydro-tested leak-proof bodies"]
  },
  {
    id: "di-flanged-spigot-socket",
    category: "DI Fittings",
    standard: "IS 9523",
    title: "DI Flanged Spigots & Sockets",
    shortDesc: "Transition fittings tying push-on DI pipelines cleanly into sluice valves, butterfly valves, air valves & flow meters.",
    dnRange: "DN 80 – DN 600",
    coating: "Black Bitumen / Epoxy",
    joint: "Flange × Spigot / Socket",
    length: "Standard IS 9523",
    image: "public/images/product-fittings.jpg",
    stock: "Ready Stock",
    applications: ["Valve Chambers", "Bulk Water Meter Tie-Ins", "Pumping Station Headers"],
    highlights: ["Precision-drilled bolt circles", "Direct drop-in valve fitment", "Bulk project pricing"]
  },
  {
    id: "ci-pipes",
    category: "CI & Utility",
    standard: "IS 1536 / IS 1537",
    title: "Cast Iron (CI) Flanged & Round Pipes",
    shortDesc: "Heavy Cast Iron double flanged & socket-spigot pipes suited for legacy municipal replacements & industrial drainage.",
    dnRange: "DN 80 – DN 600",
    coating: "Bituminous Dip Coating",
    joint: "Flanged / Rubber Ring",
    length: "Standard Lengths",
    image: "public/images/hero-pipes.jpg",
    stock: "On Dispatch",
    applications: ["Legacy Municipal Repairs", "Industrial Effluent Lines", "Foundry & Plant Drainage"],
    highlights: ["Exact match for older CI networks", "Dependable wall rigidity", "Fast Kanpur loading"]
  },
  {
    id: "pipeline-accessories",
    category: "CI & Utility",
    standard: "IS 5382 / IS 14846",
    title: "Gaskets, Dismantling Joints & Valves",
    shortDesc: "One-window dispatch bundle: SBR/EPDM rubber rings, air valves, sluice valves, butterfly valves & GI nut-bolt sets.",
    dnRange: "DN 80 – DN 800",
    coating: "Anti-Corrosive Coated",
    joint: "PN10 / PN16 / Tyton",
    length: "Matched Kits",
    image: "public/images/infra-project.jpg",
    stock: "Ready Stock",
    applications: ["Turnkey BOQ Dispatch", "Single-Vendor Coordination", "Emergency Maintenance"],
    highlights: ["Zero-delay matched bundling", "Consolidated GST tax invoice", "Site-ready loading"]
  }
];

export const BRANDS = [
  { name: "Jai Balaji", note: "DI Pipes · Confirm Stock" },
  { name: "Kesoram", note: "DI Fittings · IS 9523" },
  { name: "Electrosteel", note: "Project Sourcing Option" },
  { name: "Jindal SAW", note: "Project Sourcing Option" },
  { name: "Tata Ductura", note: "Project Sourcing Option" },
  { name: "Rashmi Metaliks", note: "Bulk Project Option" },
  { name: "BIS IS 8329", note: "K7 / K9 Spun Pipes" },
  { name: "TPIA Ready", note: "Inspection & MTC Support" }
];

export const REVIEWS = [
  {
    quote: "Consistent K9 pipe supply and accurate IS 9523 fittings for our UP water supply stretch. Loading from Kanpur and GST documentation were completely smooth.",
    author: "Civil Contractor",
    role: "Kanpur, Uttar Pradesh",
    rating: 5,
    isSample: true
  },
  {
    quote: "Responsive quote turnaround on WhatsApp with clear per-meter weights and truckload planning. Helped us avoid site delays on our flanged pump-house line.",
    author: "EPC Procurement Team",
    role: "Lucknow, Uttar Pradesh",
    rating: 5,
    isSample: true
  },
  {
    quote: "Reliable partner for mixed BOQs — DI double flanged pipes, MJ collars, and gaskets shipped together on one invoice without missing accessories.",
    author: "Project Engineer",
    role: "Municipal Works, UP",
    rating: 5,
    isSample: true
  }
];

export const FAQS = [
  {
    q: "What is the difference between IS 8329 Class K7 and Class K9 Ductile Iron pipes?",
    a: "Class K9 has a thicker wall engineered for high-pressure pumping mains, heavy traffic loads, and trunk transmission lines (up to 40 bar for smaller DN). Class K7 is lighter and cost-effective for gravity distribution lines and sewerage networks."
  },
  {
    q: "Do you supply complete BOQ packages for Jal Jeevan Mission (JJM) and AMRUT 2.0 projects?",
    a: "Yes. We bundle matching IS 8329 DI spun pipes, IS 9523 DI fittings (MJ collars, bends, tees, flanged spigots/sockets), gaskets, and double flanged risers on consolidated GST billing across UP and India."
  },
  {
    q: "How can I calculate tonnage and truckloads before ordering DI pipes?",
    a: "Open our Engineer Lab to select DN diameter, K7/K9 class, and length. You instantly get pipe counts (5.5m / 6.0m), approximate tonnage (with lining allowance), and a visual truckload stacking diagram for 10T, 16T, 21T, or 25T trucks."
  },
  {
    q: "Are GST invoices and inspection documents provided with every dispatch?",
    a: "Yes. Shyam Brothers is GST-registered (09AFCPT1332F1ZN, Est. 2017 in Kanpur). Shipments include tax invoice, e-way bill, weighment slip, and applicable manufacturer/test certificates."
  },
  {
    q: "Why do engineers prefer Ductile Iron over HDPE for pumping mains?",
    a: "DI pipes offer 420 MPa minimum tensile strength, larger actual internal bore (lower pumping electricity cost), superior resistance to soil/surge loads, 100% recyclability, and a 100+ year design life — test it live in our DI vs HDPE Comparator."
  }
];
