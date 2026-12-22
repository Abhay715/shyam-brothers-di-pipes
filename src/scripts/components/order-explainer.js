/**
 * Interactive Plain-Language Explainer for BOQ & RFQ
 * Helps first-time visitors, friends & contractors immediately understand
 * what BOQ (Quote List) and RFQ (Price Request) mean — with bilingual EN/HI toggle
 * and a live interactive 3-step simulator!
 */

import { store } from "../core/store.js";

const COPY = {
  en: {
    eyebrow: "Simple 30-Second Guide",
    title: "What Are BOQ & RFQ? (Explained Simply)",
    sub: "Think of it like online shopping for bulk water pipes — no confusing engineering forms needed!",
    tabBoq: "📋 What is BOQ?",
    tabRfq: "💰 What is RFQ?",
    boqHead: "BOQ = Your Shopping List of Pipes",
    boqFull: "Full form: Bill of Quantities",
    boqDesc: "Whenever a contractor plans a pipeline, they list the exact sizes and quantities needed — like 500m of DN 200 K9 Pipe + 20 MJ Collars. Our Quote List works exactly like that cart!",
    boqAnalogy: "Simple Example: Instead of calling and reading 10 sizes aloud, tap “+ Quote List” on products and keep everything saved in one neat list.",
    boqCta: "Try Opening Quote List →",
    rfqHead: "RFQ = Asking for Today’s Best Price",
    rfqFull: "Full form: Request for Quotation",
    rfqDesc: "Once your pipe list (BOQ) is ready, an RFQ simply means sending that list to Shyam Brothers to get today’s exact GST rate, truck freight, and delivery time.",
    rfqAnalogy: "Simple Example: Tap “Send on WhatsApp” — your whole list goes to Shubham Tiwari’s desk automatically formatted, and you get a firm rate within 2 hours!",
    rfqCta: "Open Price Request Form →",
    steps: [
      { n: "01", icon: "🛒", t: "Add Pipes to List (BOQ)", d: "Pick sizes & meters from Catalog or Calculator. Saved automatically!" },
      { n: "02", icon: "⚖️", t: "Check Weight & Trucks", d: "See approximate MT tonnage and how many 10T/16T/25T trucks you need." },
      { n: "03", icon: "💬", t: "Send Price Request (RFQ)", d: "One tap sends your clean list on WhatsApp to get GST rate in 2 hours." }
    ]
  },
  hi: {
    eyebrow: "सिर्फ़ 30 सेकंड में समझें",
    title: "BOQ और RFQ का मतलब क्या होता है?",
    sub: "इसे पाइपों की ऑनलाइन शॉपिंग कार्ट जैसा आसान समझिए — कोई मुश्किल टेक्निकल फ़ॉर्म नहीं!",
    tabBoq: "📋 BOQ क्या है?",
    tabRfq: "💰 RFQ क्या है?",
    boqHead: "BOQ = आपके पाइपों की शॉपिंग लिस्ट",
    boqFull: "पूरा नाम: Bill of Quantities",
    boqDesc: "जब किसी प्रोजेक्ट के लिए आपको अलग-अलग साइज के पाइप और फिटिंग्स चाहिए (जैसे 500m DN 200 पाइप + 20 MJ कॉलर), तो उस पूरी लिस्ट को BOQ कहते हैं।",
    boqAnalogy: "आसान उदाहरण: फ़ोन पर 10 साइज बोलकर लिखाने के बजाय, हर प्रोडक्ट पर “+ Quote List” दबाएँ — सब एक जगह सेव रहेगा।",
    boqCta: "Quote List खोलकर देखें →",
    rfqHead: "RFQ = पूरी लिस्ट का पक्का भाव (रेट) मँगाना",
    rfqFull: "पूरा नाम: Request for Quotation",
    rfqDesc: "लिस्ट (BOQ) तैयार होने के बाद, उस पूरी लिस्ट का आज का सही GST रेट, ट्रक का भाड़ा और डिलीवरी टाइम जानने के लिए मैसेज भेजना ही RFQ कहलाता है।",
    rfqAnalogy: "आसान उदाहरण: बस “Send on WhatsApp” दबाएँ — आपकी पूरी लिस्ट साफ़-सुथरे मैसेज में शुभम को चली जाएगी और 2 घंटे में पक्का रेट मिल जाएगा!",
    rfqCta: "रेट वाला फ़ॉर्म खोलें →",
    steps: [
      { n: "01", icon: "🛒", t: "लिस्ट बनाएँ (BOQ)", d: "कैटलॉग या कैलकुलेटर से साइज व मीटर चुनकर Quote List में जोड़ें।" },
      { n: "02", icon: "⚖️", t: "वज़न और ट्रक देखें", d: "तुरंत पता करें कितने टन माल है और कितने 10T/16T/25T ट्रक लगेंगे।" },
      { n: "03", icon: "💬", t: "रेट मँगाएँ (RFQ)", d: "एक टैप में पूरी लिस्ट WhatsApp पर भेजें और 2 घंटे में GST भाव पाएँ।" }
    ]
  }
};

export function initOrderExplainer() {
  const host = document.getElementById("order-explainer-root");
  if (!host) return;

  let tab = "boq";

  const render = () => {
    const c = COPY[store.lang] || COPY.en;
    const isBoq = tab === "boq";
    host.innerHTML = `
      <div class="section-head center" style="margin-bottom:32px;">
        <span class="eyebrow">${c.eyebrow}</span>
        <h2>${c.title}</h2>
        <p>${c.sub}</p>
      </div>

      <div class="jargon-card">
        <div class="jargon-tabs" role="tablist">
          <button type="button" class="jargon-tab ${isBoq ? "active" : ""}" data-jtab="boq">${c.tabBoq}</button>
          <button type="button" class="jargon-tab ${!isBoq ? "active" : ""}" data-jtab="rfq">${c.tabRfq}</button>
        </div>

        <div class="jargon-panel">
          <div>
            <span class="mono jargon-full">${isBoq ? c.boqFull : c.rfqFull}</span>
            <h3>${isBoq ? c.boqHead : c.rfqHead}</h3>
            <p>${isBoq ? c.boqDesc : c.rfqDesc}</p>
            <div class="jargon-analogy">💡 ${isBoq ? c.boqAnalogy : c.rfqAnalogy}</div>
            <div style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap;">
              ${isBoq
                ? `<button type="button" class="btn btn-primary btn-sm" id="exp-open-cart">${c.boqCta}</button>`
                : `<a href="pages/contact.html#rfq-form" class="btn btn-amber btn-sm">${c.rfqCta}</a>`}
            </div>
          </div>

          <div class="jargon-steps">
            ${c.steps.map((s) => `
              <div class="jargon-step">
                <div class="jargon-icon">${s.icon}</div>
                <div>
                  <div class="mono" style="font-size:0.68rem;color:#0284c7;font-weight:700;">STEP ${s.n}</div>
                  <strong>${s.t}</strong>
                  <p>${s.d}</p>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    host.querySelectorAll("[data-jtab]").forEach((btn) => {
      btn.addEventListener("click", () => { tab = btn.dataset.jtab; render(); });
    });
    const cartBtn = document.getElementById("exp-open-cart");
    if (cartBtn) cartBtn.addEventListener("click", () => {
      const d = document.getElementById("boq-drawer");
      const b = document.getElementById("boq-backdrop");
      if (d && b) { d.classList.add("open"); b.classList.add("open"); }
    });
  };

  store.subscribe(render);
  render();
}

/* Global helper to show a quick interactive popup explaining BOQ or RFQ anywhere */
export function showJargonHelp(term) {
  const isBoq = term === "BOQ";
  const hi = store.lang === "hi";
  let bd = document.getElementById("jargon-modal");
  if (!bd) {
    bd = document.createElement("div");
    bd.id = "jargon-modal";
    bd.className = "modal-backdrop";
    bd.innerHTML = `<div class="modal" style="width:min(460px,100%);"><div class="drawer-head"><div><span class="product-cat" id="jm-tag"></span><h3 id="jm-title"></h3></div><button class="close-btn" id="jm-close">×</button></div><div class="modal-body" id="jm-body"></div></div>`;
    document.body.appendChild(bd);
    bd.addEventListener("click", (e) => { if (e.target === bd) bd.classList.remove("open"); });
    document.getElementById("jm-close").addEventListener("click", () => bd.classList.remove("open"));
  }
  const c = COPY[hi ? "hi" : "en"];
  document.getElementById("jm-tag").textContent = isBoq ? c.boqFull : c.rfqFull;
  document.getElementById("jm-title").textContent = isBoq ? c.boqHead : c.rfqHead;
  document.getElementById("jm-body").innerHTML = `
    <p style="font-size:0.95rem;color:#334155;margin-bottom:14px;">${isBoq ? c.boqDesc : c.rfqDesc}</p>
    <div class="jargon-analogy" style="margin-bottom:18px;">💡 ${isBoq ? c.boqAnalogy : c.rfqAnalogy}</div>
    <button type="button" class="btn btn-primary" style="width:100%;" onclick="document.getElementById('jargon-modal').classList.remove('open')">${hi ? "समझ गया!" : "Got it!"}</button>
  `;
  bd.classList.add("open");
}
