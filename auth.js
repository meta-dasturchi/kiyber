/* =========================================================
   KIYBER.UZ — Ro'yxatdan o'tish / Kirish (DEMO REJIM)

   MUHIM: Bu statik sayt uchun demo autentifikatsiya.
   - Parollar ochiq matn sifatida SAQLANMAYDI: tasodifiy "salt"
     bilan SHA-256 xesh holida saqlanadi.
   - Hisoblar faqat foydalanuvchining shu brauzerida (LocalStorage) turadi.
   - Haqiqiy, xavfsiz autentifikatsiya uchun backend xizmatini ulang
     (masalan Supabase Auth, Firebase Auth yoki o'z serveringiz).
   Sayt bu rejimni foydalanuvchiga ochiq ko'rsatadi.
   ========================================================= */
(function (root) {
  "use strict";
  const USERS_KEY = "kiyber_users_v1";
  const SESSION_KEY = "kiyber_session_v1";
  const listeners = new Set();

  const RE = {
    name: /^[A-Za-zА-Яа-яЁёЎўҚқҒғҲҳʻʼ'`‘’\- ]{2,40}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    password: /^(?=.*[A-Za-zА-Яа-я])(?=.*\d).{8,64}$/
  };

  function normalizePhone(v) {
    let d = String(v || "").replace(/\D/g, "");
    if (d.length === 9) d = "998" + d;
    return d;
  }
  function isValidPhone(v) { return /^998\d{9}$/.test(normalizePhone(v)); }
  function formatPhone(v) {
    const d = normalizePhone(v);
    if (!/^998\d{9}$/.test(d)) return v;
    return "+998 " + d.slice(3, 5) + " " + d.slice(5, 8) + " " + d.slice(8, 10) + " " + d.slice(10, 12);
  }

  function readUsers() {
    try { const u = JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); return Array.isArray(u) ? u : []; }
    catch (e) { return []; }
  }
  function writeUsers(list) { localStorage.setItem(USERS_KEY, JSON.stringify(list)); }

  function toHex(buf) { return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join(""); }
  function randomSalt() {
    const a = new Uint8Array(16);
    (root.crypto || {}).getRandomValues ? root.crypto.getRandomValues(a) : a.forEach((_, i) => { a[i] = Math.floor(Math.random() * 256); });
    return toHex(a);
  }
  async function hashPassword(password, salt) {
    const data = new TextEncoder().encode(salt + ":" + password);
    if (root.crypto && root.crypto.subtle) {
      // 10 000 marta xeshlash — oddiy brute-force'ni sekinlashtiradi
      let buf = await root.crypto.subtle.digest("SHA-256", data);
      for (let i = 0; i < 9999; i++) buf = await root.crypto.subtle.digest("SHA-256", buf);
      return "sha256x1e4:" + toHex(buf);
    }
    // Juda eski brauzerlar uchun zaxira (FNV) — faqat demo
    let h = 2166136261;
    const s = salt + ":" + password;
    for (let r = 0; r < 5000; r++) for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i) + r; h = Math.imul(h, 16777619); }
    return "fnv:" + (h >>> 0).toString(16);
  }

  function emit() { const u = api.current(); listeners.forEach((fn) => fn(u)); }

  const api = {
    DEMO_MODE: true,
    RE, normalizePhone, isValidPhone, formatPhone,
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    current() {
      try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch (e) { return null; }
    },

    /** Ro'yxatdan o'tish maydonlarini tekshiradi. Qaytaradi: {field: errorKey} */
    validateRegister(d) {
      const e = {};
      if (!d.firstName || !RE.name.test(d.firstName.trim())) e.firstName = d.firstName ? "err.name" : "err.required";
      if (!d.lastName || !RE.name.test(d.lastName.trim())) e.lastName = d.lastName ? "err.name" : "err.required";
      if (!d.phone) e.phone = "err.required"; else if (!isValidPhone(d.phone)) e.phone = "err.phone";
      if (!d.email) e.email = "err.required"; else if (!RE.email.test(d.email.trim())) e.email = "err.email";
      if (!d.password) e.password = "err.required"; else if (!RE.password.test(d.password)) e.password = "err.password";
      if (!d.password2) e.password2 = "err.required"; else if (d.password !== d.password2) e.password2 = "err.password2";
      return e;
    },

    async register(d) {
      const errors = api.validateRegister(d);
      if (Object.keys(errors).length) return { ok: false, errors };
      const email = d.email.trim().toLowerCase();
      const users = readUsers();
      if (users.some((u) => u.email === email)) return { ok: false, errors: { email: "err.exists" } };
      const salt = randomSalt();
      const passwordHash = await hashPassword(d.password, salt);
      const user = {
        firstName: d.firstName.trim(), lastName: d.lastName.trim(), phone: formatPhone(d.phone),
        email, salt, passwordHash, createdAt: new Date().toISOString()
      };
      users.push(user);
      writeUsers(users);
      api._setSession(user);
      return { ok: true, user: api.current() };
    },

    async login(d) {
      const errors = {};
      if (!d.email) errors.email = "err.required"; else if (!RE.email.test(d.email.trim())) errors.email = "err.email";
      if (!d.password) errors.password = "err.required";
      if (Object.keys(errors).length) return { ok: false, errors };
      const email = d.email.trim().toLowerCase();
      const user = readUsers().find((u) => u.email === email);
      if (!user) return { ok: false, message: "err.login" };
      const h = await hashPassword(d.password, user.salt);
      if (h !== user.passwordHash) return { ok: false, message: "err.login" };
      api._setSession(user);
      return { ok: true, user: api.current() };
    },

    logout() { localStorage.removeItem(SESSION_KEY); emit(); },

    _setSession(u) {
      // Sessiyada parol xeshi saqlanmaydi
      localStorage.setItem(SESSION_KEY, JSON.stringify({ firstName: u.firstName, lastName: u.lastName, phone: u.phone, email: u.email }));
      emit();
    }
  };

  window.addEventListener("storage", (e) => { if (e.key === SESSION_KEY) emit(); });
  root.KiyberAuth = api;
})(window);
