/* =========================================================
   KIYBER.UZ — Asosiy ilova logikasi
   ========================================================= */
(function () {
  "use strict";

  /* ---------- SOZLAMALAR (o'zingiznikiga almashtiring) ---------- */
  const CONFIG = {
    phone: "+998 90 000 00 00",
    email: "info@kiyber.uz",
    telegram: "https://t.me/kiyber_uz",
    instagram: "https://instagram.com/kiyber.uz",
    facebook: "https://facebook.com/kiyber.uz",
    orderEndpoint: "/api/order",
    pageSize: 24
  };

  const { CATEGORIES, PRODUCTS, LOCAL_IMAGES } = window.KIYBER_DATA;
  const I18N = window.KIYBER_I18N;
  const Cart = window.KiyberCart;
  const Auth = window.KiyberAuth;
  const BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const CAT_BY_KEY = Object.fromEntries(CATEGORIES.map((c) => [c.key, c]));
  const GROUPS = ["pc", "laptop", "parts", "accessory"];

  /* ---------- Yordamchilar ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  /* ---------- Til ---------- */
  let lang = store.get("kiyber_lang", "uz");
  if (!I18N.LANGS.includes(lang)) lang = "uz";

  function t(key) { return (I18N.UI[lang] && I18N.UI[lang][key]) || I18N.UI.uz[key] || key; }
  function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " " + t("som"); }
  function catName(key) { const c = I18N.CATEGORY_NAMES[key]; return c ? c[lang] : key; }
  function catOne(key) { const c = I18N.CATEGORY_NAMES[key]; return c ? c.one[lang] : ""; }
  function pName(p) { return p.category === "mac" ? p.name : catOne(p.category) + " " + p.name; }
  function specLabel(k) { const l = I18N.SPEC_LABELS[k]; return l ? l[lang] : k; }
  function specValue(v) {
    if (lang === "uz") return v;
    const col = lang === "en" ? 1 : 2;
    let out = v;
    I18N.VALUE_WORDS.forEach((row) => { if (out.includes(row[0])) out = out.split(row[0]).join(row[col]); });
    return out;
  }
  function pDesc(p) {
    const tpl = (I18N.DESC[p.category] || {})[lang] || "";
    return tpl.replace(/\{(\w+)\}/g, (_, k) => (k === "name" ? p.name : specValue(p.specs[k] || ""))).replace(/\s+([,.])/g, "$1");
  }
  function pDescFull(p) { return pDesc(p) + " " + I18N.DESC_EXTRA[lang]; }

  function applyI18n() {
    document.documentElement.lang = lang === "uz" ? "uz" : lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $$("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); el.setAttribute("aria-label", t(el.dataset.i18nTitle)); });
    $("#langSelect").value = lang;
  }

  /* ---------- Tema ---------- */
  function setTheme(th) {
    document.documentElement.setAttribute("data-theme", th);
    store.set("kiyber_theme", th);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = th === "dark" ? "#0a0b14" : "#f5f6fb";
  }

  /* =========================================================
     RASMLAR
     1) products.js -> LOCAL_IMAGES (o'zingiz qo'ygan rasm) — birinchi o'rinda
     2) Wikimedia Commons'dan mahsulot nomi bo'yicha haqiqiy surat
        (qat'iy moslik tekshiruvi bilan, natija keshlanadi)
     3) Hech narsa topilmasa — shu mahsulot uchun chizilgan SVG rasm
        (hech qachon "buzilgan rasm" chiqmaydi)
     ========================================================= */
  const BRAND_COLORS = {
    ASUS: "#00b4ff", MSI: "#ff2d2d", HP: "#0096d6", Lenovo: "#e2231a", Acer: "#83b81a", Dell: "#2f8fdc", CyberPowerPC: "#ff6a00",
    Apple: "#a1a1aa", Intel: "#0071c5", AMD: "#ed1c24", Beelink: "#3ba3ff", Minisforum: "#f59e0b", GMKtec: "#22c55e", ZOTAC: "#ffb400",
    Gigabyte: "#ff7a00", Microsoft: "#00a4ef", Samsung: "#1f6feb", LG: "#c6007e", AOC: "#e11d48", BenQ: "#7c3aed", Palit: "#facc15",
    Sapphire: "#2563eb", PowerColor: "#dc2626", XFX: "#ef4444", ASRock: "#06b6d4", Kingston: "#ef4444", Corsair: "#fbbf24", "G.Skill": "#e11d48",
    TeamGroup: "#f97316", Crucial: "#2563eb", ADATA: "#ef4444", Patriot: "#dc2626", WD: "#3b82f6", Seagate: "#22c55e", Logitech: "#00b8fc",
    Razer: "#44d62c", HyperX: "#e31837", SteelSeries: "#ff5200", Keychron: "#f97316", Redragon: "#dc2626", Zowie: "#e11d48", Glorious: "#a855f7",
    JBL: "#ff6600", "Lian Li": "#8b5cf6", NZXT: "#7c3aed", "Fractal Design": "#d4a373", Phanteks: "#ef4444", "be quiet!": "#f59e0b",
    "Cooler Master": "#8b5cf6", DeepCool: "#22d3ee", Montech: "#3b82f6", Noctua: "#b07b5a", Thermalright: "#3b82f6", ARCTIC: "#38bdf8"
  };
  function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function xml(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  function fan(cx, cy, r, c) {
    let blades = "";
    for (let i = 0; i < 6; i++) {
      blades += `<path transform="rotate(${i * 60} ${cx} ${cy})" d="M${cx} ${cy - r * .18} q ${r * .55} ${-r * .25} ${r * .2} ${-r * .78} q ${-r * .35} ${r * .2} ${-r * .2} ${r * .78}z" fill="${c}" fill-opacity=".55"/>`;
    }
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0b0e19" stroke="${c}" stroke-width="2.5" stroke-opacity=".9"/>${blades}<circle cx="${cx}" cy="${cy}" r="${r * .2}" fill="#1c2236" stroke="${c}" stroke-opacity=".6"/>`;
  }
  function screen(x, y, w, h, c, c2) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="url(#scr)"/>
      <path d="M${x} ${y + h * .7} C ${x + w * .3} ${y + h * .35}, ${x + w * .6} ${y + h * .95}, ${x + w} ${y + h * .45} L ${x + w} ${y + h} L ${x} ${y + h}z" fill="${c2}" fill-opacity=".35"/>
      <circle cx="${x + w * .72}" cy="${y + h * .35}" r="${h * .16}" fill="${c}" fill-opacity=".45"/>`;
  }
  function tower(c, opt) {
    const glass = opt.glass !== false;
    let s = `<rect x="128" y="34" width="150" height="222" rx="14" fill="url(#body)" stroke="#ffffff22"/>`;
    if (glass) {
      s += `<rect x="140" y="48" width="96" height="194" rx="8" fill="#070912" stroke="${c}" stroke-opacity=".55"/>`;
      s += fan(188, 92, 26, c) + fan(188, 150, 26, c) + fan(188, 208, 26, c);
      s += `<rect x="144" y="52" width="88" height="3" fill="${c}" opacity=".9"/>`;
    } else {
      s += `<rect x="142" y="50" width="122" height="34" rx="5" fill="#ffffff10"/><rect x="150" y="62" width="70" height="6" rx="3" fill="#ffffff22"/>`;
      for (let i = 0; i < 9; i++) s += `<rect x="146" y="${100 + i * 15}" width="114" height="6" rx="3" fill="#ffffff0d"/>`;
    }
    s += `<rect x="244" y="48" width="22" height="194" rx="6" fill="#ffffff0c"/><circle cx="255" cy="64" r="5" fill="${c}"/>`;
    if (opt.handles) s += `<rect x="134" y="22" width="40" height="12" rx="6" fill="#2a3047"/><rect x="232" y="22" width="40" height="12" rx="6" fill="#2a3047"/>`;
    return s;
  }
  function laptop(c, c2) {
    return `<rect x="92" y="42" width="216" height="146" rx="10" fill="#151927" stroke="#ffffff26"/>${screen(102, 52, 196, 126, c, c2)}
      <path d="M60 192 H340 L362 218 Q362 224 354 224 H46 Q38 224 38 218z" fill="url(#body)" stroke="#ffffff22"/>
      <rect x="170" y="192" width="60" height="6" rx="3" fill="#00000055"/><rect x="60" y="190" width="280" height="3" fill="${c}" opacity=".7"/>`;
  }
  function monitor(c, c2, aio) {
    return `<rect x="52" y="34" width="296" height="${aio ? 186 : 172}" rx="10" fill="#151927" stroke="#ffffff26"/>${screen(62, 44, 276, aio ? 148 : 152, c, c2)}
      ${aio ? `<rect x="62" y="196" width="276" height="16" fill="#ffffff10"/><circle cx="200" cy="204" r="3" fill="${c}"/>` : ""}
      <path d="M186 ${aio ? 220 : 206} h28 l10 34 h-48z" fill="url(#body)"/><rect x="138" y="252" width="124" height="9" rx="4" fill="url(#body)"/>`;
  }
  function svgShape(p, c, c2) {
    const k = p.category, sp = p.specs, nm = p.name;
    switch (k) {
      case "gaming-pc": case "case": return tower(c, { glass: true });
      case "office-pc": return tower(c, { glass: false });
      case "pro-pc": return tower(c, { glass: /RTX|Ada/.test(sp.gpu || "") && /Precision 3|Z1|Creator|ProArt/.test(nm), handles: true });
      case "aio": return monitor(c, c2, true);
      case "monitor": return /49/.test(sp.size || "") ? `<path d="M30 70 Q200 40 370 70 V190 Q200 160 30 190z" fill="#151927" stroke="#ffffff26"/><path d="M40 78 Q200 50 360 78 V180 Q200 152 40 180z" fill="url(#scr)"/><path d="M186 182 h28 l10 60 h-48z" fill="url(#body)"/><rect x="140" y="242" width="120" height="9" rx="4" fill="url(#body)"/>` : monitor(c, c2, false);
      case "mini-pc":
        return `<path d="M100 132 L200 96 L310 120 L210 158z" fill="#2a3047" stroke="#ffffff22"/><path d="M100 132 L210 158 V206 L100 180z" fill="url(#body)"/><path d="M210 158 L310 120 V168 L210 206z" fill="#1a1f30"/>
          <rect x="120" y="160" width="14" height="7" rx="2" fill="#000" transform="skewY(13)"/><circle cx="196" cy="186" r="4" fill="${c}"/><path d="M150 128 L200 110 L258 124 L208 142z" fill="${c}" fill-opacity=".25"/>`;
      case "mac":
        if (/MacBook/.test(nm)) return laptop(c, c2);
        if (/Mac Pro/.test(nm)) {
          let holes = ""; for (let r = 0; r < 9; r++) for (let q = 0; q < 6; q++) holes += `<circle cx="${158 + q * 18 + (r % 2) * 9}" cy="${60 + r * 22}" r="7" fill="#0b0d16"/>`;
          return `<rect x="140" y="38" width="124" height="214" rx="10" fill="#c9ccd6"/>${holes}<rect x="146" y="26" width="112" height="12" rx="6" fill="#9ea2b0"/>`;
        }
        if (/Studio/.test(nm)) return `<rect x="120" y="110" width="160" height="110" rx="22" fill="#d4d6de"/><rect x="120" y="110" width="160" height="16" rx="8" fill="#e8e9ee"/><rect x="146" y="180" width="10" height="5" rx="2" fill="#555"/><rect x="164" y="180" width="10" height="5" rx="2" fill="#555"/><circle cx="252" cy="186" r="4" fill="#4ade80"/>`;
        return `<rect x="130" y="150" width="140" height="60" rx="18" fill="#d4d6de"/><rect x="130" y="150" width="140" height="12" rx="6" fill="#ebecf0"/><circle cx="200" cy="186" r="3" fill="#4ade80"/>`;
      case "gaming-laptop": case "business-laptop": case "ultrabook": return laptop(c, c2);
      case "gpu": {
        const three = /4090|4080|7900|4070 Ti|7800|Gaming OC/.test(nm);
        let s = `<rect x="22" y="92" width="14" height="126" rx="3" fill="#9aa0b4"/><rect x="36" y="92" width="336" height="112" rx="16" fill="url(#body)" stroke="#ffffff22"/>
          <rect x="96" y="204" width="168" height="12" fill="#d4a017"/>`;
        s += three ? fan(100, 148, 38, c) + fan(204, 148, 38, c) + fan(308, 148, 38, c) : fan(130, 148, 42, c) + fan(278, 148, 42, c);
        return s + `<rect x="40" y="96" width="328" height="4" rx="2" fill="${c}" opacity=".8"/>`;
      }
      case "cpu": return `<rect x="112" y="62" width="176" height="176" rx="12" fill="${p.brand === "AMD" ? "#1d6b3a" : "#1d3b6b"}"/>
          <rect x="132" y="82" width="136" height="136" rx="10" fill="#cfd3dc" stroke="#9ea4b3"/><text x="200" y="146" text-anchor="middle" font-size="22" font-weight="700" fill="#2b2f3a">${xml(p.brand)}</text>
          <text x="200" y="174" text-anchor="middle" font-size="13" fill="#3e4452">${xml(p.model.replace(/^(Core|Ryzen) /, "$1 "))}</text><path d="M118 230 l12 0 l-12 -12z" fill="#d4a017"/>`;
      case "motherboard": {
        let s = `<rect x="78" y="30" width="244" height="240" rx="6" fill="#141a28" stroke="#ffffff22"/><rect x="128" y="58" width="64" height="64" rx="4" fill="#2a3045" stroke="${c}" stroke-opacity=".7"/><rect x="140" y="70" width="40" height="40" fill="#9aa0b4"/>`;
        for (let i = 0; i < 4; i++) s += `<rect x="${214 + i * 13}" y="48" width="7" height="104" rx="2" fill="#2b3350" stroke="${c}" stroke-opacity=".5"/>`;
        s += `<rect x="86" y="44" width="30" height="100" rx="4" fill="#262d42"/><rect x="100" y="166" width="200" height="10" rx="3" fill="#3a4360" stroke="${c}" stroke-opacity=".6"/><rect x="100" y="200" width="200" height="8" rx="3" fill="#2b3350"/>
          <rect x="226" y="222" width="70" height="38" rx="6" fill="url(#body)"/><rect x="86" y="230" width="60" height="6" rx="3" fill="${c}" opacity=".7"/>`;
        return s;
      }
      case "ram": {
        let s = "";
        [0, 1].forEach((i) => {
          const y = 86 + i * 70;
          s += `<rect x="40" y="${y}" width="320" height="58" rx="6" fill="url(#body)" stroke="#ffffff22"/><rect x="40" y="${y}" width="320" height="8" rx="4" fill="${c}" opacity=".85"/>
            <path d="M40 ${y + 20} L120 ${y + 20} L140 ${y + 34} L360 ${y + 34}" stroke="${c2}" stroke-opacity=".6" fill="none"/><rect x="48" y="${y + 52}" width="304" height="5" fill="#d4a017"/>`;
        });
        return s;
      }
      case "storage": {
        const intf = sp.interface || "";
        if (/HDD/.test(intf)) return `<rect x="110" y="40" width="180" height="224" rx="10" fill="#b8bcc8" stroke="#8b90a0"/><circle cx="200" cy="130" r="70" fill="#d9dce4" stroke="#9aa0b0"/><circle cx="200" cy="130" r="14" fill="#8b90a0"/>
          <path d="M268 220 L210 140" stroke="#6b7080" stroke-width="8" stroke-linecap="round"/><rect x="126" y="214" width="90" height="36" rx="4" fill="#fff" opacity=".85"/><rect x="132" y="222" width="60" height="5" fill="${c}"/>`;
        if (/M\.2/.test(intf)) return `<rect x="46" y="124" width="308" height="56" rx="6" fill="#151a28" stroke="#ffffff22"/><rect x="72" y="134" width="70" height="36" rx="3" fill="#2a3045"/><rect x="156" y="134" width="56" height="36" rx="3" fill="#2a3045"/><rect x="226" y="134" width="56" height="36" rx="3" fill="#2a3045"/>
          <rect x="46" y="130" width="14" height="44" fill="#d4a017"/><circle cx="342" cy="152" r="7" fill="none" stroke="#9aa0b4" stroke-width="3"/><rect x="72" y="124" width="210" height="6" fill="${c}" opacity=".8"/>`;
        return `<rect x="100" y="70" width="200" height="150" rx="12" fill="url(#body)" stroke="#ffffff22"/><rect x="118" y="96" width="164" height="64" rx="6" fill="${c}" fill-opacity=".85"/><rect x="118" y="172" width="100" height="8" rx="4" fill="#ffffff33"/>`;
      }
      case "keyboard": {
        const tkl = /TKL|75%|Kumara|Core/.test(nm + (sp.kbtype || ""));
        const cols = tkl ? 14 : 18, w = tkl ? 300 : 340, x0 = 200 - w / 2;
        let s = `<rect x="${x0 - 8}" y="94" width="${w + 16}" height="130" rx="14" fill="url(#body)" stroke="#ffffff22"/><rect x="${x0 - 8}" y="220" width="${w + 16}" height="6" rx="3" fill="${c}" opacity=".7"/>`;
        const kw = (w - (cols - 1) * 4) / cols;
        for (let r = 0; r < 5; r++) for (let q = 0; q < cols; q++) s += `<rect x="${(x0 + q * (kw + 4)).toFixed(1)}" y="${104 + r * 23}" width="${kw.toFixed(1)}" height="19" rx="3" fill="#232a3e" stroke="${c}" stroke-opacity="${((r + q) % 5) / 10}"/>`;
        return s;
      }
      case "mouse": return `<path d="M200 46 C 268 46 282 118 282 170 C 282 232 246 262 200 262 C 154 262 118 232 118 170 C 118 118 132 46 200 46z" fill="url(#body)" stroke="#ffffff22"/>
          <path d="M200 48 V130" stroke="#00000066" stroke-width="3"/><rect x="192" y="76" width="16" height="34" rx="8" fill="#2b3350" stroke="${c}"/><path d="M140 200 Q200 236 260 200" stroke="${c}" stroke-width="4" fill="none" opacity=".8"/>`;
      case "headset": return `<path d="M98 168 C 98 60 302 60 302 168" stroke="url(#bodyS)" stroke-width="20" fill="none" stroke-linecap="round"/>
          <rect x="74" y="140" width="62" height="96" rx="28" fill="url(#body)" stroke="${c}" stroke-opacity=".6"/><rect x="264" y="140" width="62" height="96" rx="28" fill="url(#body)" stroke="${c}" stroke-opacity=".6"/>
          <circle cx="105" cy="188" r="16" fill="${c}" opacity=".5"/><circle cx="295" cy="188" r="16" fill="${c}" opacity=".5"/>${/Ajraladigan|Yig/.test(sp.mic || "") ? `<path d="M90 222 Q100 270 160 258" stroke="#2b3350" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="162" cy="257" r="8" fill="#2b3350"/>` : ""}`;
      case "cooling": {
        const ty = sp.cooltype || "";
        if (/Suyuq/.test(ty)) return `<rect x="34" y="70" width="332" height="90" rx="8" fill="url(#body)" stroke="#ffffff22"/>${fan(90, 115, 38, c)}${fan(200, 115, 38, c)}${fan(310, 115, 38, c)}
          <path d="M150 160 Q150 220 200 222 M250 160 Q250 220 210 222" stroke="#2b3350" stroke-width="10" fill="none"/><circle cx="205" cy="236" r="28" fill="#151927" stroke="${c}" stroke-width="3"/><circle cx="205" cy="236" r="14" fill="${c}" opacity=".6"/>`;
        if (/ventilyator/.test(ty)) return `<rect x="90" y="40" width="220" height="220" rx="20" fill="url(#body)" stroke="#ffffff22"/>${fan(200, 150, 92, c)}`;
        let s = "";
        for (let i = 0; i < 22; i++) s += `<rect x="96" y="${44 + i * 9}" width="208" height="4" rx="2" fill="#aeb4c4" opacity="${0.6 + (i % 2) * 0.3}"/>`;
        return s + `<rect x="150" y="70" width="100" height="150" rx="10" fill="#151927" stroke="${c}" stroke-opacity=".6"/>${fan(200, 145, 40, c)}<rect x="180" y="244" width="40" height="18" rx="4" fill="#9aa0b4"/>`;
      }
      default: return tower(c, {});
    }
  }
  const svgCache = {};
  function svgImage(p) {
    if (svgCache[p.id]) return svgCache[p.id];
    const h = hashStr(p.name);
    const c = BRAND_COLORS[p.brand] || `hsl(${h % 360} 80% 60%)`;
    const c2 = `hsl(${(h >>> 8) % 360} 85% 62%)`;
    const model = p.model.length > 30 ? p.model.slice(0, 29) + "…" : p.model;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" font-family="Arial, Helvetica, sans-serif">
      <defs>
        <linearGradient id="body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c3350"/><stop offset="1" stop-color="#141826"/></linearGradient>
        <linearGradient id="bodyS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2c3350"/><stop offset="1" stop-color="#40486a"/></linearGradient>
        <linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset=".55" stop-color="#3b2a8a"/><stop offset="1" stop-color="${c2}"/></linearGradient>
        <radialGradient id="glow" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="${c}" stop-opacity=".28"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#glow)"/>
      <ellipse cx="200" cy="272" rx="150" ry="10" fill="#000" opacity=".25"/>
      ${svgShape(p, c, c2)}
      <text x="14" y="24" font-size="13" font-weight="700" fill="${c}" letter-spacing="1">${xml(p.brand.toUpperCase())}</text>
      <text x="386" y="292" text-anchor="end" font-size="12" fill="#8b91ab">${xml(model)}</text>
    </svg>`;
    svgCache[p.id] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace(/\s{2,}/g, " "));
    return svgCache[p.id];
  }

  // ---- Haqiqiy suratlar: Wikimedia Commons ----
  const IMG_KEY = "kiyber_photos_v2";
  const IMG_TTL_HIT = 30 * 864e5, IMG_TTL_MISS = 7 * 864e5;
  let photoCache = {};
  try { photoCache = JSON.parse(store.get(IMG_KEY, "{}")) || {}; } catch (e) { photoCache = {}; }
  let saveTimer = null;
  function savePhotoCache() { clearTimeout(saveTimer); saveTimer = setTimeout(() => store.set(IMG_KEY, JSON.stringify(photoCache)), 400); }

  function cachedPhoto(id) {
    const c = photoCache[id];
    if (!c) return undefined;
    if (Date.now() - c.t > (c.u ? IMG_TTL_HIT : IMG_TTL_MISS)) return undefined;
    return c.u ? c : null;
  }
  function imageSrc(p) {
    if (LOCAL_IMAGES && LOCAL_IMAGES[p.id]) return LOCAL_IMAGES[p.id];
    const c = cachedPhoto(p.id);
    return c ? c.u : svgImage(p);
  }
  function imgTag(p, cls) {
    const src = imageSrc(p);
    const isPhoto = !src.startsWith("data:");
    return `<img src="${esc(src)}" alt="${esc(p.name)}" loading="lazy" decoding="async" class="${cls || ""}${isPhoto ? " photo" : ""}" data-pid="${p.id}">`;
  }

  const STOP = new Set(["gaming", "pro", "plus", "the", "and", "with", "edition", "series", "black", "white", "new", "wireless", "oc", "rgb", "kit", "hard", "drive", "computer", "desktop", "laptop", "keyboard", "mouse", "headset"]);
  const BAD = /(logo|icon|diagram|chart|map|screenshot|wordmark|svg|box ?art|cover|poster|portrait|headquarters|building|office|store|ceo)/;
  function norm(s) { return String(s).toLowerCase().replace(/^file:/, "").replace(/\.(jpe?g|png|webp|gif|tiff?)$/i, "").replace(/[_\-.,()\[\]"'’]+/g, " ").replace(/\s+/g, " ").trim(); }
  function matches(title, query) {
    const tt = norm(title);
    if (BAD.test(tt)) return false;
    const compact = tt.replace(/\s/g, "");
    const words = new Set(tt.split(" "));
    const toks = norm(query).split(" ").filter((w) => w.length >= 2 && !STOP.has(w));
    if (!toks.length) return false;
    const has = (w) => words.has(w) || (w.length >= 3 && compact.includes(w));
    const numeric = toks.filter((w) => /\d/.test(w));
    if (numeric.some((w) => !has(w))) return false;
    const hit = toks.filter(has).length;
    return hit >= Math.max(1, Math.ceil(toks.length * 0.6));
  }
  async function lookupCommons(p) {
    const q = p.imageQuery;
    const url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=12" +
      "&gsrsearch=" + encodeURIComponent(q + " filetype:bitmap") + "&prop=imageinfo&iiprop=url|mime&iiurlwidth=640";
    const res = await fetch(url, { headers: { "Api-User-Agent": "KiyberUz/1.0 (online store demo)" } });
    if (!res.ok) throw new Error("commons " + res.status);
    const data = await res.json();
    const pages = Object.values((data.query && data.query.pages) || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
    for (const pg of pages) {
      const ii = pg.imageinfo && pg.imageinfo[0];
      if (!ii || !/image\/(jpeg|png|webp)/.test(ii.mime || "")) continue;
      if (matches(pg.title, q)) return { u: ii.thumburl || ii.url, page: ii.descriptionurl, title: pg.title.replace(/^File:/, ""), t: Date.now() };
    }
    return { u: "", t: Date.now() };
  }

  const queue = [];
  const queued = new Set();
  let active = 0;
  function requestPhoto(id) {
    const p = BY_ID[id];
    if (!p || (LOCAL_IMAGES && LOCAL_IMAGES[id]) || cachedPhoto(id) !== undefined || queued.has(id)) return;
    queued.add(id);
    queue.push(id);
    pump();
  }
  function pump() {
    while (active < 3 && queue.length) {
      const id = queue.shift();
      active++;
      lookupCommons(BY_ID[id])
        .then((r) => { photoCache[id] = r; savePhotoCache(); if (r.u) applyPhoto(id); })
        .catch(() => { /* tarmoq xatosi — SVG rasm qoladi, keyinroq qayta uriniladi */ })
        .finally(() => { active--; queued.delete(id); setTimeout(pump, 120); });
    }
  }
  function applyPhoto(id) {
    const c = cachedPhoto(id);
    if (!c) return;
    $$(`img[data-pid="${id}"]`).forEach((img) => {
      if (img.src === c.u) return;
      const pre = new Image();
      pre.onload = () => { img.src = c.u; img.classList.add("photo"); };
      pre.onerror = () => { photoCache[id] = { u: "", t: Date.now() }; savePhotoCache(); };
      pre.src = c.u;
    });
    updateCredit(id);
  }
  // Rasm yuklanmasa — avtomatik SVG'ga qaytish (buzilgan rasm chiqmaydi)
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.pid) return;
    const p = BY_ID[img.dataset.pid];
    if (!p) return;
    const fallback = svgImage(p);
    if (img.src !== fallback) {
      if (!(LOCAL_IMAGES && LOCAL_IMAGES[p.id])) { photoCache[p.id] = { u: "", t: Date.now() }; savePhotoCache(); }
      img.src = fallback; img.classList.remove("photo");
    }
  }, true);

  const imgObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { imgObserver.unobserve(en.target); requestPhoto(en.target.dataset.pid); } });
    }, { rootMargin: "300px" })
    : null;
  function watchImages(root) {
    $$("img[data-pid]", root).forEach((img) => {
      if (img.classList.contains("photo")) return;
      if (imgObserver) imgObserver.observe(img); else requestPhoto(img.dataset.pid);
    });
  }
  function updateCredit(id) {
    const el = $(`.img-credit[data-pid="${id}"]`);
    if (!el) return;
    const c = cachedPhoto(id);
    if (c && c.page) el.innerHTML = `${esc(t("img.source"))}: <a href="${esc(c.page)}" target="_blank" rel="noopener">Wikimedia Commons</a>`;
  }

  /* ---------- Toast ---------- */
  function toast(msg, type) {
    const el = document.createElement("div");
    el.className = "toast" + (type === "error" ? " error" : "");
    el.textContent = msg;
    $("#toasts").appendChild(el);
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 320); }, 2600);
  }

  /* ---------- Modal boshqaruvi ---------- */
  let openStack = [];
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.hidden = false;
    if (!openStack.includes(id)) openStack.push(id);
    document.body.classList.add("no-scroll");
    const f = m.querySelector("input:not(.hp), button:not(.modal-x)");
    if (f && window.innerWidth > 768) setTimeout(() => f.focus({ preventScroll: true }), 50);
  }
  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.hidden = true;
    openStack = openStack.filter((x) => x !== id);
    if (!openStack.length) document.body.classList.remove("no-scroll");
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-close]");
    if (c) { const m = c.closest(".modal, .drawer"); if (m) closeModal(m.id); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (openStack.length) closeModal(openStack[openStack.length - 1]);
      closeFilters(); closeMenu(); hideSuggest();
    }
  });

  /* =========================================================
     KATALOG: filter, qidiruv, saralash
     ========================================================= */
  const state = { group: "all", category: "all", brand: "all", q: "", sort: "default", min: null, max: null, stock: false, sale: false, visible: CONFIG.pageSize };

  const searchIndex = {};
  function buildIndex() {
    PRODUCTS.forEach((p) => {
      const cn = I18N.CATEGORY_NAMES[p.category];
      searchIndex[p.id] = norm([p.name, p.brand, p.model, p.category, cn.uz, cn.en, cn.ru, cn.one.uz, cn.one.en, cn.one.ru, Object.values(p.specs).join(" ")].join(" "));
    });
  }
  function searchMatch(p, q) {
    if (!q) return true;
    const hay = searchIndex[p.id];
    const compact = hay.replace(/\s/g, "");
    return norm(q).split(" ").filter(Boolean).every((w) => hay.includes(w) || compact.includes(w));
  }

  function filtered() {
    let list = PRODUCTS.filter((p) =>
      (state.group === "all" || p.group === state.group) &&
      (state.category === "all" || p.category === state.category) &&
      (state.brand === "all" || p.brand === state.brand) &&
      (state.min == null || p.price >= state.min) &&
      (state.max == null || p.price <= state.max) &&
      (!state.stock || p.stock > 0) &&
      (!state.sale || p.oldPrice) &&
      searchMatch(p, state.q));
    const s = state.sort;
    if (s === "cheap") list.sort((a, b) => a.price - b.price);
    else if (s === "expensive") list.sort((a, b) => b.price - a.price);
    else if (s === "new") list.sort((a, b) => b.addedAt - a.addedAt);
    else if (s === "popular") list.sort((a, b) => (b.rating * 1000 + b.reviews) - (a.rating * 1000 + a.reviews));
    else if (s === "bestseller") list.sort((a, b) => b.sold - a.sold);
    return list;
  }

  const NEW_SINCE = Date.UTC(2026, 3, 1);
  function cardHTML(p) {
    const disc = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    return `<article class="card" data-id="${p.id}">
      <div class="card-img" data-act="details">
        <div class="tags">${disc ? `<span class="tag">−${disc}%</span>` : ""}${p.addedAt > NEW_SINCE ? `<span class="tag new">${esc(t("card.new"))}</span>` : ""}</div>
        ${imgTag(p)}
      </div>
      <div class="card-body">
        <div class="card-meta"><span class="brand">${esc(p.brand)}</span><span class="rating"><i>★</i>${p.rating.toFixed(1)}</span></div>
        <h3 class="card-title" data-act="details">${esc(pName(p))}</h3>
        <p class="card-desc">${esc(pDesc(p))}</p>
        <div class="card-meta"><span class="stock">● ${esc(t("card.inStock"))}: ${p.stock} ${esc(t("card.pcs"))}</span><span>${p.sold} ${esc(t("card.sold"))}</span></div>
        <div class="price-box"><span class="price">${fmt(p.price)}</span>${p.oldPrice ? `<span class="old">${fmt(p.oldPrice)}</span>` : ""}</div>
        <div class="card-actions">
          <button class="btn btn-ghost details" type="button" data-act="details">${esc(t("card.details"))}</button>
          <button class="btn btn-outline" type="button" data-act="add">${esc(t("card.add"))}</button>
          <button class="btn btn-glow" type="button" data-act="order">${esc(t("card.order"))}</button>
        </div>
      </div>
    </article>`;
  }

  function renderCatalog() {
    const list = filtered();
    const shown = list.slice(0, state.visible);
    const grid = $("#productGrid");
    grid.innerHTML = shown.map(cardHTML).join("");
    watchImages(grid);
    $("#resultCount").textContent = list.length;
    $("#emptyState").hidden = list.length > 0;
    $("#loadMore").hidden = shown.length >= list.length;
    renderGroupTabs();
    syncFilterInputs();
  }

  function renderGroupTabs() {
    const items = [["all", t("filter.allCats")]].concat(GROUPS.map((g) => [g, t("group." + g)]));
    $("#groupTabs").innerHTML = items.map(([k, l]) => `<button type="button" class="chip${state.group === k && state.category === "all" ? " active" : ""}" data-group="${k}">${esc(l)}</button>`).join("") +
      (state.category !== "all" ? `<button type="button" class="chip active" data-group="${CAT_BY_KEY[state.category].group}" title="✕">${esc(catName(state.category))} ✕</button>` : "") +
      (state.q ? `<button type="button" class="chip active" data-clear-q="1">“${esc(state.q)}” ✕</button>` : "");
  }

  function fillSelects() {
    const cats = CATEGORIES.filter((c) => state.group === "all" || c.group === state.group);
    $("#catSelect").innerHTML = `<option value="all">${esc(t("filter.allCats"))}</option>` + cats.map((c) => `<option value="${c.key}">${esc(catName(c.key))}</option>`).join("");
    const pool = PRODUCTS.filter((p) => (state.group === "all" || p.group === state.group) && (state.category === "all" || p.category === state.category));
    const brands = Array.from(new Set(pool.map((p) => p.brand))).sort((a, b) => a.localeCompare(b));
    if (state.brand !== "all" && !brands.includes(state.brand)) state.brand = "all";
    $("#brandSelect").innerHTML = `<option value="all">${esc(t("filter.allBrands"))}</option>` + brands.map((b) => `<option value="${esc(b)}">${esc(b)}</option>`).join("");
  }
  function syncFilterInputs() {
    $("#catSelect").value = state.category;
    $("#brandSelect").value = state.brand;
    $("#sortSelect").value = state.sort;
    $("#priceMin").value = state.min == null ? "" : state.min;
    $("#priceMax").value = state.max == null ? "" : state.max;
    $("#priceRange").value = state.max == null ? $("#priceRange").max : state.max;
    $("#onlyStock").checked = state.stock;
    $("#onlySale").checked = state.sale;
    $("#rangeHint").textContent = "≤ " + fmt(state.max == null ? +$("#priceRange").max : state.max);
  }

  function setFilter(patch, scroll) {
    Object.assign(state, patch, { visible: CONFIG.pageSize });
    if (patch.category && patch.category !== "all") state.group = CAT_BY_KEY[patch.category].group;
    fillSelects();
    renderCatalog();
    if (scroll) document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  }
  function resetFilters() {
    setFilter({ group: "all", category: "all", brand: "all", q: "", sort: "default", min: null, max: null, stock: false, sale: false });
    $("#searchInput").value = "";
  }

  /* ---------- Kategoriya kartalari, hero, footer ---------- */
  function renderCategories() {
    $("#catGrid").innerHTML = CATEGORIES.map((c) => {
      const sample = PRODUCTS.find((p) => p.category === c.key);
      const count = PRODUCTS.filter((p) => p.category === c.key).length;
      return `<button type="button" class="cat-card reveal" data-cat="${c.key}">${imgTag(sample)}<div><b>${esc(catName(c.key))}</b><small>${count} ${esc(t("hero.stat1"))}</small></div></button>`;
    }).join("");
    watchImages($("#catGrid"));
    $("#footerCats").innerHTML = ["gaming-pc", "gaming-laptop", "ultrabook", "monitor", "gpu", "cpu"].map((k) =>
      `<li><a href="#catalog" data-cat="${k}">${esc(catName(k))}</a></li>`).join("");
  }
  function renderHero() {
    const picks = [BY_ID[PRODUCTS.find((p) => p.model === "ROG Strix G16CH").id], PRODUCTS.find((p) => p.model.includes("RTX 4090")), PRODUCTS.find((p) => p.model.startsWith("MacBook Pro 14 M4"))];
    $("#heroVisual").innerHTML = picks.map((p, i) => `<div class="hero-card c${i + 1}" data-open="${p.id}">${imgTag(p)}<div class="hc-label"><span>${esc(p.name)}</span><b>${fmt(p.price)}</b></div></div>`).join("");
    watchImages($("#heroVisual"));
    $("#statProducts").textContent = PRODUCTS.length;
    $("#statBrands").textContent = new Set(PRODUCTS.map((p) => p.brand)).size;
  }
  function applyContacts() {
    const tel = "tel:" + CONFIG.phone.replace(/[^\d+]/g, "");
    $$(".js-phone").forEach((el) => { el.textContent = CONFIG.phone; });
    $$(".js-email").forEach((el) => { el.textContent = CONFIG.email; });
    $("#contactPhone").href = tel; $(".js-phone-link").href = tel;
    $("#contactEmail").href = "mailto:" + CONFIG.email; $(".js-email-link").href = "mailto:" + CONFIG.email;
    $$(".js-telegram").forEach((el) => { el.href = CONFIG.telegram; });
    $(".js-telegram-text").textContent = "Telegram: @" + CONFIG.telegram.split("/").pop();
    $$(".js-instagram").forEach((el) => { el.href = CONFIG.instagram; });
    $$(".js-facebook").forEach((el) => { el.href = CONFIG.facebook; });
  }

  /* =========================================================
     MAHSULOT MODALI
     ========================================================= */
  let pdQty = 1, pdId = null;
  function openProduct(id) {
    const p = BY_ID[id];
    if (!p) return;
    pdId = id; pdQty = 1;
    renderProduct();
    openModal("productModal");
  }
  function renderProduct() {
    const p = BY_ID[pdId];
    if (!p) return;
    const inCart = Cart.qtyOf(p.id);
    const disc = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const specs = Object.entries(p.specs).map(([k, v]) => `<tr><th>${esc(specLabel(k))}</th><td>${esc(specValue(v))}</td></tr>`).join("");
    $("#productDetail").innerHTML = `<div class="pd">
      <div class="pd-media">${disc ? `<div class="tags"><span class="tag">−${disc}%</span></div>` : ""}${imgTag(p)}<div class="img-credit" data-pid="${p.id}"></div></div>
      <div class="pd-info">
        <h3 id="pdTitle">${esc(pName(p))}</h3>
        <div class="pd-row"><span class="rating"><i>★</i>${p.rating.toFixed(1)}</span><span>${p.reviews} ${esc(t("pd.reviews"))}</span><span>${p.sold} ${esc(t("card.sold"))}</span></div>
        <div class="pd-row"><span>${esc(t("pd.brand"))}: <b>${esc(p.brand)}</b></span><span>${esc(t("pd.category"))}: <a href="#catalog" data-cat="${p.category}" data-close><b>${esc(catName(p.category))}</b></a></span></div>
        <div class="pd-price"><span class="price">${fmt(p.price)}</span>${p.oldPrice ? `<span class="old">${fmt(p.oldPrice)}</span>` : ""}</div>
        <p class="pd-desc">${esc(pDescFull(p))}</p>
        <div><h4>${esc(t("pd.specs"))}</h4><table class="specs">${specs}<tr><th>${esc(t("pd.availability"))}</th><td class="stock">● ${esc(t("card.inStock"))}: ${p.stock} ${esc(t("card.pcs"))}${inCart ? ` (${esc(t("nav.cart"))}: ${inCart})` : ""}</td></tr></table></div>
        <div class="pd-perks"><span>🛡 ${esc(t("pd.warranty"))}</span><span>🚚 ${esc(t("pd.delivery"))}</span></div>
        <div class="pd-buy">
          <div class="qty" aria-label="${esc(t("pd.qty"))}">
            <button type="button" data-pd="dec" ${pdQty <= 1 ? "disabled" : ""} aria-label="−">−</button>
            <output>${pdQty}</output>
            <button type="button" data-pd="inc" ${pdQty >= p.stock - inCart ? "disabled" : ""} aria-label="+">+</button>
          </div>
          <button type="button" class="btn btn-outline" data-pd="add">${esc(t("card.add"))}</button>
          <button type="button" class="btn btn-glow" data-pd="order">${esc(t("card.order"))}</button>
        </div>
      </div></div>`;
    watchImages($("#productDetail"));
    updateCredit(p.id);
  }
  $("#productDetail").addEventListener("click", (e) => {
    const b = e.target.closest("[data-pd]");
    if (!b) return;
    const p = BY_ID[pdId];
    const act = b.dataset.pd;
    if (act === "inc") { pdQty = Math.min(pdQty + 1, Math.max(1, p.stock - Cart.qtyOf(p.id))); renderProduct(); }
    else if (act === "dec") { pdQty = Math.max(1, pdQty - 1); renderProduct(); }
    else if (act === "add") { addToCart(p.id, pdQty); pdQty = 1; renderProduct(); }
    else if (act === "order") { if (addToCart(p.id, pdQty, true)) { closeModal("productModal"); openCheckout(); } }
  });

  function addToCart(id, qty, silent) {
    const p = BY_ID[id];
    if (Cart.qtyOf(id) >= p.stock) { toast(t("card.outOfStock"), "error"); return silent ? true : false; }
    const r = Cart.add(id, qty);
    if (!r.ok) return false;
    if (r.limited) toast(t("cart.maxStock"), "error");
    else if (!silent) toast(t("card.added") + ": " + p.name);
    const b = $("#cartCount"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
    return true;
  }

  /* =========================================================
     SAVATCHA
     ========================================================= */
  const confirmRemove = new Set();
  function renderCart() {
    const lines = Cart.lines();
    $("#cartCount").textContent = Cart.count();
    const body = $("#cartItems");
    if (!lines.length) {
      body.innerHTML = `<div class="cart-empty"><div>🛒</div><b>${esc(t("cart.empty"))}</b><p>${esc(t("cart.emptySub"))}</p></div>`;
      $("#cartFoot").hidden = true;
      return;
    }
    $("#cartFoot").hidden = false;
    body.innerHTML = lines.map(({ product: p, qty, sum }) => `<div class="cart-item" data-id="${p.id}">
      ${imgTag(p)}
      <div>
        <div class="ci-top"><span class="ci-name">${esc(pName(p))}</span>
          <button class="ci-del" type="button" data-cart="remove" title="${esc(t("cart.remove"))}" aria-label="${esc(t("cart.remove"))}"><svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg></button></div>
        <div class="ci-unit">${esc(t("cart.unit"))}: ${fmt(p.price)}</div>
        <div class="ci-bottom">
          <div class="qty sm"><button type="button" data-cart="dec" aria-label="−">−</button><output>${qty}</output><button type="button" data-cart="inc" ${qty >= p.stock ? "disabled" : ""} aria-label="+">+</button></div>
          <span class="ci-sum">${fmt(sum)}</span>
        </div>
      </div>
      ${confirmRemove.has(p.id) ? `<div class="ci-confirm"><span>${esc(t("cart.removeAsk"))}</span><div><button type="button" class="btn btn-sm btn-danger" data-cart="confirm">${esc(t("cart.yes"))}</button><button type="button" class="btn btn-sm btn-ghost" data-cart="cancel">${esc(t("cart.no"))}</button></div></div>` : ""}
    </div>`).join("");
    watchImages(body);
    $("#cartQtyTotal").textContent = Cart.count();
    $("#cartTotal").textContent = fmt(Cart.total());
  }
  $("#cartItems").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cart]");
    if (!b) return;
    const id = b.closest(".cart-item").dataset.id;
    const act = b.dataset.cart;
    if (act === "inc") { const r = Cart.inc(id); if (!r.ok) toast(t("cart.maxStock"), "error"); }
    else if (act === "dec") { if (!Cart.dec(id)) { confirmRemove.add(id); renderCart(); } }
    else if (act === "remove" || act === "confirm") { confirmRemove.delete(id); Cart.remove(id); toast(t("cart.removed")); }
    else if (act === "cancel") { confirmRemove.delete(id); renderCart(); }
  });
  $("#clearCart").addEventListener("click", () => { confirmRemove.clear(); Cart.clear(); });
  $("#cartBtn").addEventListener("click", () => { renderCart(); openModal("cartDrawer"); });
  $("#checkoutBtn").addEventListener("click", () => { closeModal("cartDrawer"); openCheckout(); });

  /* =========================================================
     BUYURTMA
     ========================================================= */
  function fillRegions() {
    const sel = $("#regionSelect");
    const v = sel.value;
    sel.innerHTML = `<option value="">${esc(t("order.chooseRegion"))}</option>` + I18N.REGIONS.map((r, i) => `<option value="${i}">${esc(r[lang])}</option>`).join("");
    sel.value = v;
  }
  function renderCheckoutSummary() {
    $("#coItems").innerHTML = Cart.lines().map(({ product: p, qty, sum }) =>
      `<div class="co-line"><span>${esc(pName(p))} × ${qty}</span><b>${fmt(sum)}</b></div>`).join("");
    $("#coQty").textContent = Cart.count();
    $("#coTotal").textContent = fmt(Cart.total());
  }
  function openCheckout() {
    if (Cart.isEmpty()) { toast(t("err.cartEmpty"), "error"); return; }
    $("#checkoutView").hidden = false;
    $("#successView").hidden = true;
    $("#coAlert").hidden = true;
    const f = $("#checkoutForm");
    const u = Auth.current();
    if (u) {
      if (!f.name.value) f.name.value = u.firstName + " " + u.lastName;
      if (!f.phone.value) f.phone.value = u.phone;
    }
    fillRegions();
    renderCheckoutSummary();
    openModal("checkoutModal");
  }

  function setFieldError(form, name, key) {
    const input = form.elements[name];
    if (!input) return;
    const field = input.closest(".field");
    const err = field && field.querySelector(".err");
    if (field) field.classList.toggle("invalid", !!key);
    if (err) err.textContent = key ? t(key) : "";
  }
  function clearErrors(form) { $$(".field", form).forEach((f) => { f.classList.remove("invalid"); const e = f.querySelector(".err"); if (e) e.textContent = ""; }); }

  // Telefon raqamini yozish paytida formatlash
  function phoneMask(input) {
    input.addEventListener("input", () => {
      let d = input.value.replace(/\D/g, "");
      if (!d.startsWith("998")) d = "998" + d.replace(/^9?9?8?/, "");
      d = d.slice(0, 12);
      const parts = ["+" + d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)].filter((x) => x && x !== "+");
      input.value = parts.join(" ");
    });
    input.addEventListener("focus", () => { if (!input.value) input.value = "+998 "; });
    input.addEventListener("blur", () => { if (input.value.trim() === "+998") input.value = ""; });
  }
  phoneMask($("#checkoutForm").phone);
  phoneMask($("#registerForm").phone);

  function newOrderId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => { const r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); });
  }
  let pendingOrderId = null;

  $("#checkoutForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    clearErrors(f);
    const alertBox = $("#coAlert");
    alertBox.hidden = true;
    const d = {
      name: f.name.value.trim(), phone: f.phone.value.trim(), region: f.region.value,
      district: f.district.value.trim(), address: f.address.value.trim(), comment: f.comment.value.trim()
    };
    let bad = false;
    if (d.name.length < 3 || !/[A-Za-zА-Яа-яЎўҚқҒғҲҳ]{2,}/.test(d.name)) { setFieldError(f, "name", d.name ? "err.name" : "err.required"); bad = true; }
    if (!d.phone || d.phone === "+998") { setFieldError(f, "phone", "err.required"); bad = true; } else if (!Auth.isValidPhone(d.phone)) { setFieldError(f, "phone", "err.phone"); bad = true; }
    if (d.region === "") { setFieldError(f, "region", "err.region"); bad = true; }
    if (d.district.length < 2) { setFieldError(f, "district", "err.required"); bad = true; }
    if (d.address.length < 5) { setFieldError(f, "address", d.address ? "err.address" : "err.required"); bad = true; }
    if (Cart.isEmpty()) { alertBox.textContent = t("err.cartEmpty"); alertBox.hidden = false; bad = true; }
    if (bad) { const first = $(".field.invalid input, .field.invalid select", f); if (first) first.focus(); return; }

    if (location.protocol === "file:") { alertBox.textContent = t("order.fail") + ": " + t("order.failLocal"); alertBox.hidden = false; return; }

    const btn = $("#coSubmit");
    btn.disabled = true; btn.textContent = t("order.sending");
    pendingOrderId = pendingOrderId || newOrderId();
    try {
      const res = await fetch(CONFIG.orderEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: pendingOrderId, lang,
          customer: { name: d.name, phone: d.phone, region: Number(d.region), district: d.district, address: d.address, comment: d.comment },
          items: Cart.payload(), website: f.website.value
        })
      });
      let data = null;
      try { data = await res.json(); } catch (_) { data = null; }
      if (!res.ok || !data || !data.ok) {
        const code = data && data.error;
        let msg = t("order.fail") + ": " + (code && t("srv." + code) !== "srv." + code ? t("srv." + code) : (data && data.message) || ("HTTP " + res.status));
        if (res.status === 404) msg = t("order.fail") + ": " + t("order.failLocal");
        if (data && data.details && data.details.length) msg += " — " + data.details.join("; ");
        alertBox.textContent = msg; alertBox.hidden = false;
        if (data && data.fields) Object.keys(data.fields).forEach((k) => setFieldError(f, k, "err.required"));
        return;
      }
      // Muvaffaqiyat — faqat server Telegramga yuborilganini tasdiqlaganda
      $("#orderNumber").textContent = data.orderNumber || pendingOrderId.slice(0, 8).toUpperCase();
      $("#checkoutView").hidden = true;
      $("#successView").hidden = false;
      Cart.clear();
      f.reset();
      pendingOrderId = null;
    } catch (err) {
      alertBox.textContent = t("order.fail") + ": " + t("order.failNet");
      alertBox.hidden = false;
    } finally {
      btn.disabled = false; btn.textContent = t("order.confirm");
    }
  });

  /* =========================================================
     RO'YXATDAN O'TISH / KIRISH
     ========================================================= */
  function switchTab(tab) {
    $$("#authModal .tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    $("#loginForm").hidden = tab !== "login";
    $("#registerForm").hidden = tab !== "register";
  }
  function renderAuthBtn() {
    const u = Auth.current();
    const label = $("#authLabel");
    if (u) { label.removeAttribute("data-i18n"); label.textContent = u.firstName; $("#authBtn").title = u.firstName + " " + u.lastName + " — " + t("nav.logout"); }
    else { label.setAttribute("data-i18n", "nav.login"); label.textContent = t("nav.login"); $("#authBtn").title = t("nav.login"); }
  }
  let profileBox = null;
  function showProfile(u) {
    if (!profileBox) {
      profileBox = document.createElement("div");
      profileBox.className = "profile";
      $("#authModal .modal-box").appendChild(profileBox);
    }
    $("#authModal .tabs").hidden = true; $("#loginForm").hidden = true; $("#registerForm").hidden = true;
    profileBox.hidden = false;
    profileBox.innerHTML = `<h3>${esc(t("auth.welcome"))}, ${esc(u.firstName)}!</h3>
      <table class="specs"><tr><th>${esc(t("auth.firstName"))}</th><td>${esc(u.firstName)} ${esc(u.lastName)}</td></tr>
      <tr><th>${esc(t("auth.phone"))}</th><td>${esc(u.phone)}</td></tr><tr><th>${esc(t("auth.email"))}</th><td>${esc(u.email)}</td></tr></table>
      <br><button type="button" class="btn btn-ghost w100" id="logoutBtn">${esc(t("nav.logout"))}</button>`;
    $("#logoutBtn").onclick = () => { Auth.logout(); closeModal("authModal"); toast(t("auth.loggedOut")); };
  }
  $("#authBtn").addEventListener("click", () => {
    const u = Auth.current();
    if (u) showProfile(u);
    else {
      if (profileBox) profileBox.hidden = true;
      $("#authModal .tabs").hidden = false;
      switchTab("login");
    }
    $$("#authModal .form-alert").forEach((a) => { a.hidden = true; });
    openModal("authModal");
  });
  $$("#authModal .tab").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
  $$("[data-tab-link]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); switchTab(a.dataset.tabLink); }));

  $("#registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    clearErrors(f);
    const al = $(".form-alert", f); al.hidden = true;
    const d = { firstName: f.firstName.value, lastName: f.lastName.value, phone: f.phone.value, email: f.email.value, password: f.password.value, password2: f.password2.value };
    const btn = $("button[type=submit]", f); btn.disabled = true;
    try {
      const r = await Auth.register(d);
      if (!r.ok) {
        Object.entries(r.errors || {}).forEach(([k, v]) => setFieldError(f, k, v));
        const first = $(".field.invalid input", f); if (first) first.focus();
        return;
      }
      f.reset();
      closeModal("authModal");
      toast(t("auth.registered") + ". " + t("auth.welcome") + ", " + r.user.firstName + "!");
    } catch (err) {
      al.textContent = String(err && err.message || err); al.hidden = false;
    } finally { btn.disabled = false; }
  });
  $("#loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    clearErrors(f);
    const al = $(".form-alert", f); al.hidden = true;
    const btn = $("button[type=submit]", f); btn.disabled = true;
    try {
      const r = await Auth.login({ email: f.email.value, password: f.password.value });
      if (!r.ok) {
        Object.entries(r.errors || {}).forEach(([k, v]) => setFieldError(f, k, v));
        if (r.message) { al.textContent = t(r.message); al.hidden = false; }
        return;
      }
      f.reset();
      closeModal("authModal");
      toast(t("auth.welcome") + ", " + r.user.firstName + "!");
    } finally { btn.disabled = false; }
  });
  Auth.onChange(renderAuthBtn);

  /* =========================================================
     NAVBAR, QIDIRUV, MENYU
     ========================================================= */
  function closeMenu() { $("#navLinks").classList.remove("open"); $("#burger").setAttribute("aria-expanded", "false"); }
  $("#burger").addEventListener("click", () => {
    const open = !$("#navLinks").classList.contains("open");
    $("#navLinks").classList.toggle("open", open);
    $("#burger").setAttribute("aria-expanded", String(open));
  });

  function handleNav(key) {
    closeMenu();
    if (key === "home") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (key === "about" || key === "contact") { document.getElementById(key).scrollIntoView({ behavior: "smooth" }); return; }
    if (key === "all") { resetFilters(); document.getElementById("catalog").scrollIntoView({ behavior: "smooth" }); return; }
    if (GROUPS.includes(key)) { setFilter({ group: key, category: "all", brand: "all", q: "" }, true); $("#searchInput").value = ""; }
    else if (CAT_BY_KEY[key]) { setFilter({ category: key, brand: "all", q: "" }, true); $("#searchInput").value = ""; }
    setActiveNav(key);
  }
  function setActiveNav(key) { $$("#navLinks a").forEach((a) => a.classList.toggle("active", a.dataset.nav === key)); }

  document.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav) { e.preventDefault(); handleNav(nav.dataset.nav); return; }
    const cat = e.target.closest("[data-cat]");
    if (cat) {
      e.preventDefault();
      const m = cat.closest(".modal"); if (m) closeModal(m.id);
      setFilter({ category: cat.dataset.cat, brand: "all", q: "" }, true); $("#searchInput").value = ""; setActiveNav(cat.dataset.cat === "gaming-pc" ? "gaming-pc" : CAT_BY_KEY[cat.dataset.cat].group);
      return;
    }
    const open = e.target.closest("[data-open]");
    if (open) { openProduct(open.dataset.open); return; }
    const g = e.target.closest("[data-group]");
    if (g) { setFilter({ group: g.dataset.group, category: "all", brand: "all" }); setActiveNav(g.dataset.group === "all" ? "" : g.dataset.group); return; }
    if (e.target.closest("[data-clear-q]")) { $("#searchInput").value = ""; setFilter({ q: "" }); return; }
    if (!e.target.closest(".search")) { hideSuggest(); $("#searchForm").classList.remove("open"); }
    if (!e.target.closest(".nav-links, #burger")) closeMenu();
  });

  $("#productGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const id = b.closest(".card").dataset.id;
    const act = b.dataset.act;
    if (act === "details") openProduct(id);
    else if (act === "add") addToCart(id, 1);
    else if (act === "order") { if (!Cart.has(id)) addToCart(id, 1, true); openCheckout(); }
  });

  // Qidiruv + takliflar
  let sugIdx = -1;
  function hideSuggest() { $("#searchSuggest").hidden = true; sugIdx = -1; }
  function showSuggest(q) {
    const box = $("#searchSuggest");
    if (!q.trim()) { hideSuggest(); return; }
    const res = PRODUCTS.filter((p) => searchMatch(p, q));
    if (!res.length) { box.innerHTML = `<div class="suggest-all">${esc(t("catalog.empty"))}</div>`; box.hidden = false; return; }
    box.innerHTML = res.slice(0, 6).map((p) => `<div class="suggest-item" data-sug="${p.id}">${imgTag(p)}<div><b>${esc(p.name)}</b><small>${esc(catName(p.category))} · ${fmt(p.price)}</small></div></div>`).join("") +
      `<div class="suggest-all" data-sug-all>${res.length} ${esc(t("catalog.found"))} →</div>`;
    box.hidden = false;
    watchImages(box);
  }
  function runSearch() {
    const q = $("#searchInput").value.trim();
    hideSuggest();
    $("#searchForm").classList.remove("open");
    $("#searchInput").blur();
    setFilter({ q, group: "all", category: "all", brand: "all" }, true);
  }
  let sugTimer;
  $("#searchInput").addEventListener("input", (e) => { clearTimeout(sugTimer); sugTimer = setTimeout(() => showSuggest(e.target.value), 120); });
  $("#searchInput").addEventListener("keydown", (e) => {
    const items = $$("#searchSuggest .suggest-item");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!items.length) return;
      sugIdx = (sugIdx + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items.forEach((it, i) => it.classList.toggle("active", i === sugIdx));
    } else if (e.key === "Enter" && sugIdx >= 0 && items[sugIdx]) {
      e.preventDefault(); hideSuggest(); openProduct(items[sugIdx].dataset.sug);
    }
  });
  $("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); runSearch(); });
  $("#searchSuggest").addEventListener("click", (e) => {
    const it = e.target.closest("[data-sug]");
    if (it) { hideSuggest(); $("#searchForm").classList.remove("open"); openProduct(it.dataset.sug); return; }
    if (e.target.closest("[data-sug-all]")) runSearch();
  });
  $("#searchToggle").addEventListener("click", () => {
    const form = $("#searchForm");
    if (window.matchMedia("(max-width: 860px)").matches) {
      if (form.classList.contains("open") && $("#searchInput").value.trim()) { runSearch(); return; }
      form.classList.toggle("open");
      if (form.classList.contains("open")) $("#searchInput").focus();
    } else if ($("#searchInput").value.trim()) runSearch();
    else $("#searchInput").focus();
  });

  /* ---------- Filtrlar ---------- */
  function openFilters() { $("#filters").classList.add("open"); $("#filtersBackdrop").classList.add("open"); document.body.classList.add("no-scroll"); }
  function closeFilters() { $("#filters").classList.remove("open"); $("#filtersBackdrop").classList.remove("open"); if (!openStack.length) document.body.classList.remove("no-scroll"); }
  $("#filterOpen").addEventListener("click", openFilters);
  $("#filterClose").addEventListener("click", closeFilters);
  $("#filtersBackdrop").addEventListener("click", closeFilters);
  $("#catSelect").addEventListener("change", (e) => setFilter({ category: e.target.value, brand: "all", group: e.target.value === "all" ? state.group : state.group }));
  $("#brandSelect").addEventListener("change", (e) => setFilter({ brand: e.target.value }));
  $("#sortSelect").addEventListener("change", (e) => setFilter({ sort: e.target.value }));
  $("#onlyStock").addEventListener("change", (e) => setFilter({ stock: e.target.checked }));
  $("#onlySale").addEventListener("change", (e) => setFilter({ sale: e.target.checked }));
  $("#priceRange").addEventListener("input", (e) => {
    $("#priceMax").value = e.target.value;
    $("#rangeHint").textContent = "≤ " + fmt(+e.target.value);
  });
  $("#priceRange").addEventListener("change", (e) => setFilter({ max: +e.target.value >= +e.target.max ? null : +e.target.value }));
  function applyPrice() {
    let min = $("#priceMin").value === "" ? null : Math.max(0, +$("#priceMin").value);
    let max = $("#priceMax").value === "" ? null : Math.max(0, +$("#priceMax").value);
    if (min != null && max != null && min > max) [min, max] = [max, min];
    setFilter({ min, max });
  }
  $("#applyFilters").addEventListener("click", () => { applyPrice(); closeFilters(); document.getElementById("catalog").scrollIntoView({ behavior: "smooth" }); });
  [$("#priceMin"), $("#priceMax")].forEach((el) => el.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); applyPrice(); } }));
  $("#resetFilters").addEventListener("click", () => { resetFilters(); closeFilters(); });
  $("#emptyReset").addEventListener("click", resetFilters);
  $("#loadMore").addEventListener("click", () => {
    const before = state.visible;
    state.visible += CONFIG.pageSize;
    const list = filtered();
    const grid = $("#productGrid");
    grid.insertAdjacentHTML("beforeend", list.slice(before, state.visible).map(cardHTML).join(""));
    watchImages(grid);
    $("#loadMore").hidden = state.visible >= list.length;
  });

  /* ---------- Shartlar / maxfiylik ---------- */
  $("#openTerms").addEventListener("click", (e) => { e.preventDefault(); $("#infoTitle").textContent = t("footer.terms"); $("#infoText").textContent = t("terms.text"); openModal("infoModal"); });
  $("#openPrivacy").addEventListener("click", (e) => { e.preventDefault(); $("#infoTitle").textContent = t("footer.privacy"); $("#infoText").textContent = t("privacy.text"); openModal("infoModal"); });

  /* ---------- Til va tema tugmalari ---------- */
  $("#langSelect").addEventListener("change", (e) => {
    lang = e.target.value;
    store.set("kiyber_lang", lang);
    renderAll();
  });
  $("#themeToggle").addEventListener("click", () => {
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  /* ---------- Kichik ekranlarda til va tema tugmasini menyuga ko'chirish ---------- */
  const smallMq = window.matchMedia("(max-width: 480px)");
  function placeExtras() {
    const langSel = $("#langSelect"), theme = $("#themeToggle");
    if (smallMq.matches) { $("#navExtras").append(langSel, theme); }
    else { const actions = $(".nav-actions"); actions.insertBefore(theme, $("#cartBtn")); actions.insertBefore(langSel, theme); }
  }
  placeExtras();
  if (smallMq.addEventListener) smallMq.addEventListener("change", placeExtras); else smallMq.addListener(placeExtras);

  /* ---------- Scroll effektlari ---------- */
  const header = $("#header");
  window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 10), { passive: true });
  const revealObs = "IntersectionObserver" in window ? new IntersectionObserver((ents) => {
    ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); } });
  }, { threshold: .12 }) : null;
  function watchReveal() { $$(".reveal:not(.in)").forEach((el) => (revealObs ? revealObs.observe(el) : el.classList.add("in"))); }
  // Bo'limlar bo'yicha aktiv menyu
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting && (en.target.id === "about" || en.target.id === "contact" || en.target.id === "home")) setActiveNav(en.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["home", "about", "contact"].forEach((id) => spy.observe(document.getElementById(id)));
  }

  /* ---------- Hammasini chizish ---------- */
  function renderAll() {
    applyI18n();
    applyContacts();
    renderCategories();
    renderHero();
    fillSelects();
    renderCatalog();
    renderCart();
    renderAuthBtn();
    if (!$("#productModal").hidden) renderProduct();
    if (!$("#checkoutModal").hidden) { fillRegions(); renderCheckoutSummary(); }
    if (!$("#authModal").hidden && Auth.current() && profileBox && !profileBox.hidden) showProfile(Auth.current());
    watchReveal();
  }

  Cart.init(PRODUCTS);
  Cart.onChange(() => {
    renderCart();
    if (!$("#checkoutModal").hidden && !$("#checkoutView").hidden) renderCheckoutSummary();
    if (!$("#productModal").hidden) renderProduct();
  });
  buildIndex();
  renderAll();
  setTheme(document.documentElement.getAttribute("data-theme") || "dark");
})();
