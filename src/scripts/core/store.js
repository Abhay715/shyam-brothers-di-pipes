/**
 * Reactive Client Store (Pub/Sub + localStorage persistence)
 * Manages BOQ Quote Basket items and active EN/HI language across all pages.
 */

const CART_KEY = "sb_v2_boq_cart";
const LANG_KEY = "sb_v2_lang";

const listeners = new Set();

function readJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

export const store = {
  cart: readJSON(CART_KEY, []),
  lang: localStorage.getItem(LANG_KEY) || "en",

  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  emit() {
    localStorage.setItem(CART_KEY, JSON.stringify(this.cart));
    localStorage.setItem(LANG_KEY, this.lang);
    listeners.forEach((fn) => fn(this));
  },

  setLang(lang) {
    this.lang = lang === "hi" ? "hi" : "en";
    this.emit();
    showToast(this.lang === "hi" ? "भाषा हिंदी पर सेट की गई" : "Language set to English");
  },

  addItem(item) {
    this.cart.push({
      uid: Date.now() + Math.random().toString(36).slice(2, 6),
      ...item
    });
    this.emit();
    showToast(`Added "${item.title}" to BOQ Basket`);
  },

  updateItem(uid, field, value) {
    const target = this.cart.find((x) => x.uid === uid);
    if (!target) return;
    target[field] = value;
    localStorage.setItem(CART_KEY, JSON.stringify(this.cart));
  },

  removeItem(uid) {
    this.cart = this.cart.filter((x) => x.uid !== uid);
    this.emit();
  },

  clearCart() {
    this.cart = [];
    this.emit();
    showToast("BOQ Basket cleared");
  }
};

let toastTimer = null;
export function showToast(msg) {
  let el = document.getElementById("sb-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "sb-toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2700);
}
