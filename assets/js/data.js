/* ============================================================================
   SHYAM BROTHERS — STRUCTURED TECHNICAL & BUSINESS DATA
   Edit this single file to update phone, email, GST, specs, brands, or FAQs.
   ============================================================================ */

window.SB_DATA = {
  business: {
    name: "Shyam Brothers",
    tagline: "Ductile Iron (DI) Pipes, Fittings & Infrastructure Supply",
    domain: "https://shyambrotherdipipes.in",
    owner: "Shubham Tiwari",
    established: 2017,
    gst: "09AFCPT1332F1ZN",
    phonePrimary: "+91 98390 29798",
    phoneHref: "+919839029798",
    phoneSecondary: "+91 79434 36822",
    whatsappNumber: "919839029798",
    email: "sales@shyambrotherdipipes.in",
    address: "Latouche Road / Rawatpur Area, Kanpur, Uttar Pradesh — 208001",
    hours: "Mon – Sat: 9:30 AM – 7:30 PM IST",
    googleReviewUrl: "https://search.google.com/local/writereview?placeid=REPLACE_WITH_GOOGLE_PLACE_ID"
  },

  /* IS 8329:2000 Centrifugally Cast (Spun) Ductile Iron Pipe Reference Chart
     Bare pipe mass (kg/m) approx. standard barrel + socket allowance note */
  is8329: [
    { dn: 80,  de: 98,   k7Wall: 5.0, k7KgM: 10.3, k9Wall: 6.0, k9KgM: 12.2, stdLen: 5.5, pressureK9: "40 bar" },
    { dn: 100, de: 118,  k7Wall: 5.0, k7KgM: 12.5, k9Wall: 6.0, k9KgM: 15.1, stdLen: 5.5, pressureK9: "40 bar" },
    { dn: 150, de: 170,  k7Wall: 5.0, k7KgM: 18.3, k9Wall: 6.3, k9KgM: 22.8, stdLen: 5.5, pressureK9: "40 bar" },
    { dn: 200, de: 222,  k7Wall: 5.0, k7KgM: 24.0, k9Wall: 6.4, k9KgM: 30.6, stdLen: 5.5, pressureK9: "40 bar" },
    { dn: 250, de: 274,  k7Wall: 5.3, k7KgM: 31.3, k9Wall: 6.8, k9KgM: 40.2, stdLen: 5.5, pressureK9: "40 bar" },
    { dn: 300, de: 326,  k7Wall: 5.6, k7KgM: 39.7, k9Wall: 7.2, k9KgM: 50.8, stdLen: 5.5, pressureK9: "40 bar" },
    { dn: 350, de: 378,  k7Wall: 6.0, k7KgM: 49.0, k9Wall: 7.7, k9KgM: 63.1, stdLen: 5.5, pressureK9: "32 bar" },
    { dn: 400, de: 429,  k7Wall: 6.3, k7KgM: 58.6, k9Wall: 8.1, k9KgM: 74.5, stdLen: 5.5, pressureK9: "32 bar" },
    { dn: 450, de: 480,  k7Wall: 6.6, k7KgM: 68.8, k9Wall: 8.6, k9KgM: 88.2, stdLen: 5.5, pressureK9: "32 bar" },
    { dn: 500, de: 532,  k7Wall: 7.0, k7KgM: 88.0, k9Wall: 9.0, k9KgM: 113.0, stdLen: 5.5, pressureK9: "32 bar" },
    { dn: 600, de: 635,  k7Wall: 7.7, k7KgM: 115.0, k9Wall: 9.9, k9KgM: 148.0, stdLen: 5.5, pressureK9: "32 bar" },
    { dn: 700, de: 738,  k7Wall: 8.4, k7KgM: 145.0, k9Wall: 10.8, k9KgM: 186.0, stdLen: 6.0, pressureK9: "25 bar" },
    { dn: 800, de: 842,  k7Wall: 9.1, k7KgM: 179.0, k9Wall: 11.7, k9KgM: 229.0, stdLen: 6.0, pressureK9: "25 bar" },
    { dn: 900, de: 945,  k7Wall: 9.8, k7KgM: 216.0, k9Wall: 12.6, k9KgM: 277.0, stdLen: 6.0, pressureK9: "25 bar" },
    { dn: 1000, de: 1048, k7Wall: 10.5, k7KgM: 256.0, k9Wall: 13.5, k9KgM: 329.0, stdLen: 6.0, pressureK9: "25 bar" }
  ],

  products: [
    {
      id: "di-k9-spun",
      category: "DI Pipes",
      standard: "IS 8329",
      title: "DI Spun Pipe — Class K9",
      shortDesc: "Heavy-duty centrifugally cast Ductile Iron pressure pipes for municipal water transmission, pumping mains, and high-pressure trunk lines.",
      dnRange: "DN 80 – DN 1000+",
      coating: "Zinc + Bitumen / Cement Mortar",
      joint: "Push-on (Tyton) Socket & Spigot",
      length: "5.5m / 6.0m",
      image: "assets/images/product-di-pipes.jpg",
      stock: "Ready Stock",
      applications: ["Jal Jeevan Mission Pumping Mains", "AMRUT 2.0 Urban Trunk Lines", "Industrial Water Supply"],
      highlights: ["100+ year expected service life", "Hydrostatic & tensile tested per IS 8329", "TPIA inspection documentation support"]
    },
    {
      id: "di-k7-spun",
      category: "DI Pipes",
      standard: "IS 8329",
      title: "DI Spun Pipe — Class K7",
      shortDesc: "Cost-optimized Ductile Iron pipes designed for gravity distribution networks, sewerage lines, and lower working pressure zones.",
      dnRange: "DN 80 – DN 1000",
      coating: "Zinc + Bitumen / Cement Mortar",
      joint: "Push-on (Tyton) Socket & Spigot",
      length: "5.5m / 6.0m",
      image: "assets/images/hero-pipes.jpg",
      stock: "Ready Stock",
      applications: ["Gravity Water Distribution", "Municipal Sewerage Networks", "Township & Smart City Lines"],
      highlights: ["Optimized wall thickness for lower project cost", "Smooth cement mortar interior (Hazen-Williams C=140)", "Easy push-on site installation"]
    },
    {
      id: "di-double-flanged",
      category: "Flanged Pipes",
      standard: "IS 8329 / IS 1538",
      title: "DI Double Flanged Pipe",
      shortDesc: "Precision-machined flanged pipes built for vertical risers, pump house headers, overhead tanks (OHT), and treatment plant piping.",
      dnRange: "DN 80 – DN 800",
      coating: "Epoxy / Bitumen Exterior",
      joint: "PN10 / PN16 Drilled Flanges",
      length: "1.0m – 5.5m (Custom)",
      image: "assets/images/product-di-pipes.jpg",
      stock: "Ready Stock",
      applications: ["Pump Houses & STP/WTP Plants", "Overhead Water Tank Vertical Risers", "Bridge & Culvert Crossings"],
      highlights: ["Custom cut-lengths with welded/screwed flanges", "Zero-leakage bolted flange alignment", "Matches IS 1538 / EN 1092-2 drilling"]
    },
    {
      id: "di-mj-collars",
      category: "DI Fittings",
      standard: "IS 9523",
      title: "DI Mechanical Joint (MJ) Collars",
      shortDesc: "Heavy-duty DI MJ collars complete with EPDM/rubber gaskets and galvanized nuts & bolts for fast pipe joining and repair sleeves.",
      dnRange: "DN 80 – DN 800",
      coating: "Black Bitumen / Blue Epoxy",
      joint: "Mechanical Joint (Bolted)",
      length: "Standard IS 9523",
      image: "assets/images/product-fittings.jpg",
      stock: "Ready Stock",
      applications: ["Rapid Pipeline Repairs", "Jointing Plain-Ended DI Pipes", "High-Vibration Utility Lines"],
      highlights: ["High angular deflection tolerance", "Supplied with compatible rubber gasket kit", "Corrosion-resistant coated finish"]
    },
    {
      id: "di-bends-tees",
      category: "DI Fittings",
      standard: "IS 9523",
      title: "DI Bends, Tees & Reducers",
      shortDesc: "Complete range of socketed and flanged DI fittings including 90°/45°/22.5°/11.25° bends, all-flanged tees, tapers, and end caps.",
      dnRange: "DN 80 – DN 1000",
      coating: "Fusion Bonded Epoxy / Bitumen",
      joint: "Socket / Double Flanged / MJ",
      length: "Standard IS 9523",
      image: "assets/images/product-fittings.jpg",
      stock: "Ready Stock",
      applications: ["Urban Distribution Branches", "Directional Pipeline Changes", "Diameter Transition Sections"],
      highlights: ["Kesoram & BIS-compliant sourcing", "Matched pressure rating with K9/K7 pipes", "Hydro-tested leak-proof bodies"]
    },
    {
      id: "di-flanged-spigot-socket",
      category: "DI Fittings",
      standard: "IS 9523",
      title: "DI Flanged Spigots & Flanged Sockets",
      shortDesc: "Essential transition fittings connecting push-on DI pipe networks directly to flanged valves, flow meters, and pump manifolds.",
      dnRange: "DN 80 – DN 600",
      coating: "Black Bitumen / Epoxy",
      joint: "Flange × Spigot / Socket",
      length: "Standard IS 9523",
      image: "assets/images/product-fittings.jpg",
      stock: "Ready Stock",
      applications: ["Sluice & Butterfly Valve Connections", "Water Meter Chambers", "Pumping Station Tie-Ins"],
      highlights: ["Precision-drilled bolt circles", "Direct drop-in valve compatibility", "Bulk project rates available"]
    },
    {
      id: "ci-pipes",
      category: "CI & Utility",
      standard: "IS 1536 / IS 1537",
      title: "Cast Iron (CI) Round & Flanged Pipes",
      shortDesc: "Traditional heavy Cast Iron double flanged and socket-spigot pipes suited for industrial drainage, legacy replacements, and municipal maintenance.",
      dnRange: "DN 80 – DN 600",
      coating: "Bituminous Dip Coating",
      joint: "Flanged / Lead / Rubber Ring",
      length: "Standard Lengths",
      image: "assets/images/hero-pipes.jpg",
      stock: "On Dispatch",
      applications: ["Legacy Municipal Repairs", "Industrial Effluent Lines", "Foundry & Plant Drainage"],
      highlights: ["Direct match for older CI networks", "Reliable wall strength", "Fast Kanpur dispatch"]
    },
    {
      id: "pipeline-accessories",
      category: "CI & Utility",
      standard: "IS 5382 / IS 14846",
      title: "Gaskets, Fasteners & Pipeline Valves",
      shortDesc: "One-stop project dispatch bundle: SBR/EPDM rubber rings, dismantling joints, air valves, sluice valves, and GI nut-bolt kits.",
      dnRange: "DN 80 – DN 800",
      coating: "Anti-Corrosive Coated",
      joint: "PN10 / PN16 / Tyton",
      length: "Matched Sets",
      image: "assets/images/infra-project.jpg",
      stock: "Ready Stock",
      applications: ["Complete BOQ Turnkey Dispatch", "Single-Vendor Site Coordination", "Emergency Maintenance Kits"],
      highlights: ["Zero-delay matched accessory bundling", "Consolidated GST billing", "Site-ready loading"]
    }
  ],

  brands: [
    { name: "Jai Balaji DI", note: "DI Pipes (Confirm Auth)" },
    { name: "Kesoram Fittings", note: "DI Fittings (Confirm Auth)" },
    { name: "Electrosteel", note: "Tier-1 Sourcing Option" },
    { name: "Jindal SAW", note: "Tier-1 Sourcing Option" },
    { name: "Tata Ductura", note: "Tier-1 Sourcing Option" },
    { name: "Rashmi Metaliks", note: "Bulk Project Option" },
    { name: "IS 8329 / IS 9523", note: "BIS Standard Compliant" },
    { name: "TPIA Inspection", note: "Documentation Ready" }
  ],

  /* IMPORTANT SEO NOTE: These are sample testimonial placeholders styled for the
     client pitch. Replace with REAL verified Google Business Profile reviews before
     going live — see /03-seo-and-google-ratings/seo-strategy-and-ratings-guide.md */
  reviews: [
    {
      quote: "Consistent K9 pipe supply and accurate IS 9523 fittings for our UP water supply stretch. Loading from Kanpur and GST documentation were completely smooth.",
      author: "Sample Contractor Review",
      role: "Civil Contractor, Kanpur",
      rating: 5,
      isSample: true
    },
    {
      quote: "Responsive quote turnaround on WhatsApp with clear per-meter weights and truckload planning. Helped us avoid site delays on our flanged pump-house line.",
      author: "Sample EPC Buyer",
      role: "Water Infrastructure Firm, Lucknow",
      rating: 5,
      isSample: true
    },
    {
      quote: "Reliable partner for mixed BOQs — DI double flanged pipes, MJ collars, and gaskets shipped together on one invoice without missing accessories.",
      author: "Sample Project Engineer",
      role: "Municipal Works, Uttar Pradesh",
      rating: 5,
      isSample: true
    }
  ],

  faqs: [
    {
      q: "What is the difference between IS 8329 Class K7 and Class K9 Ductile Iron pipes?",
      a: "Class K9 has a thicker pipe wall designed for high-pressure pumping mains, heavy traffic loads, and trunk water transmission lines (up to 40 bar for smaller diameters). Class K7 is slightly lighter and cost-effective, typically used for gravity distribution lines and sewerage networks."
    },
    {
      q: "Do you supply complete BOQ packages for Jal Jeevan Mission (JJM) and AMRUT 2.0 projects?",
      a: "Yes. We supply matching IS 8329 DI spun pipes, IS 9523 DI fittings (MJ collars, bends, tees, flanged spigots/sockets), gaskets, and double flanged risers on consolidated GST billing for contractors across Kanpur, Lucknow, Unnao, and all of Uttar Pradesh & India."
    },
    {
      q: "How can I estimate the total tonnage and number of trucks needed for my DI pipe order?",
      a: "Use our built-in DI Pipe Engineer Calculator on this website. Simply select the DN size, pressure class (K7 or K9), and required pipeline length in meters to instantly get pipe count (5.5m / 6.0m), approximate bare tonnage, and recommended Indian truckloads (10T, 16T, or 25T)."
    },
    {
      q: "What is the standard length of Ductile Iron spun pipes supplied in India?",
      a: "Standard centrifugally cast DI spun pipes are commonly supplied in 5.5 meter or 6.0 meter effective lengths (depending on diameter and manufacturer). Double flanged pipes can also be supplied in customized cut-lengths for pump houses and OHT vertical risers."
    },
    {
      q: "Are your GST details and dispatch documents provided with every order?",
      a: "Yes. Shyam Brothers is a GST-registered enterprise (GSTIN: 09AFCPT1332F1ZN, established 2017 in Kanpur). Every shipment includes proper GST tax invoice, e-way bill, weighment slip, and manufacturer/test documentation as applicable to the order."
    },
    {
      q: "How fast can I get a quotation for bulk DI pipes and fittings?",
      a: "Add your required products to the Quote Basket on our website and tap 'Send BOQ on WhatsApp' — or submit the RFQ form directly. For standard DN 80 to DN 600 stock items, we typically share competitive pricing and dispatch timelines within 2 business hours."
    }
  ]
};
