/* =========================================================
   KIYBER.UZ — Savatcha moduli (LocalStorage)
   Savatchada faqat {id, qty} saqlanadi. Narxlar har doim
   products.js'dan olinadi, server ham ularni qayta tekshiradi.
   ========================================================= */
(function (root) {
  "use strict";
  const KEY = "kiyber_cart_v1";
  const listeners = new Set();
  let byId = {};
  let items = [];

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(raw)) {
        items = raw
          .filter((x) => x && typeof x.id === "string" && byId[x.id])
          .map((x) => ({ id: x.id, qty: clampQty(x.id, parseInt(x.qty, 10) || 1) }));
      }
    } catch (e) { items = []; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* xotira to'lgan yoki yopiq */ }
    listeners.forEach((fn) => { try { fn(api.snapshot()); } catch (e) { console.error(e); } });
  }
  function clampQty(id, qty) {
    const p = byId[id];
    const max = p ? p.stock : 99;
    return Math.max(1, Math.min(max, qty));
  }
  function find(id) { return items.find((x) => x.id === id); }

  const api = {
    init(products) {
      byId = {};
      products.forEach((p) => { byId[p.id] = p; });
      load();
    },
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    /** Qo'shadi. Qaytaradi: {ok, qty, limited} */
    add(id, qty) {
      const p = byId[id];
      if (!p) return { ok: false };
      qty = Math.max(1, parseInt(qty, 10) || 1);
      const ex = find(id);
      const want = (ex ? ex.qty : 0) + qty;
      const finalQty = clampQty(id, want);
      if (ex) ex.qty = finalQty; else items.push({ id, qty: finalQty });
      save();
      return { ok: true, qty: finalQty, limited: finalQty < want };
    },
    setQty(id, qty) {
      const ex = find(id);
      if (!ex) return;
      ex.qty = clampQty(id, parseInt(qty, 10) || 1);
      save();
    },
    inc(id) {
      const ex = find(id);
      if (!ex) return { ok: false };
      const before = ex.qty;
      ex.qty = clampQty(id, ex.qty + 1);
      save();
      return { ok: ex.qty > before };
    },
    /** Miqdor 1 dan kamaymaydi. 1 bo'lsa false qaytaradi (o'chirishni so'rash uchun). */
    dec(id) {
      const ex = find(id);
      if (!ex) return false;
      if (ex.qty <= 1) return false;
      ex.qty -= 1;
      save();
      return true;
    },
    remove(id) {
      items = items.filter((x) => x.id !== id);
      save();
    },
    clear() { items = []; save(); },
    has(id) { return !!find(id); },
    qtyOf(id) { const ex = find(id); return ex ? ex.qty : 0; },
    lines() {
      return items.map((x) => {
        const p = byId[x.id];
        return { product: p, qty: x.qty, sum: p.price * x.qty };
      });
    },
    count() { return items.reduce((s, x) => s + x.qty, 0); },
    total() { return items.reduce((s, x) => s + byId[x.id].price * x.qty, 0); },
    isEmpty() { return items.length === 0; },
    snapshot() { return { count: api.count(), total: api.total(), lines: api.lines() }; },
    payload() { return items.map((x) => ({ id: x.id, qty: x.qty })); }
  };

  // Boshqa tabda savatcha o'zgarsa — sinxronlash
  if (typeof window !== "undefined") {
    window.addEventListener("storage", (e) => {
      if (e.key === KEY) { load(); listeners.forEach((fn) => fn(api.snapshot())); }
    });
  }

  root.KiyberCart = api;
})(window);
