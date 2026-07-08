/* ============================================================================
   AREMASH LAUNDRY : Enterprise Platform Controller
   Semantic HTML5 + Utility-first Tailwind + Robust Vanilla JavaScript.
   No framework, no build step. A single state machine drives every portal:
   Marketing  ->  Authentication  ->  Customer Dashboard  ->  Admin Console.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Inline professional SVG icon set (no emojis anywhere) ------- */
  const I = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    truck: '<path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    factory: '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M6 18h.01M10 18h.01M14 18h.01"/>',
    box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    sparkle: '<path d="m12 3 1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
    bike: '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 17.5V14l-3-3 4-3 2 3h2"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
    shirt: '<path d="M20.4 14.5 16 10V4l-4 2-4-2v6l-4.4 4.5a1 1 0 0 0 0 1.4l2.6 2.6a1 1 0 0 0 1.4 0L9 17v3a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-3l1.4 1.5a1 1 0 0 0 1.4 0l2.6-2.6a1 1 0 0 0 0-1.4Z"/>',
    iron: '<path d="M3 12h13a3 3 0 0 1 3 3v3H3a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2Z"/><path d="M9 12V7a3 3 0 0 1 3-3h4a4 4 0 0 1 4 4"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 8-11 16-11 0 8-4 18-9 18Z"/><path d="M4 21c1.5-4 5-7 9-9"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M9.9 4.2A9.8 9.8 0 0 1 12 4c6.5 0 10 7 10 7a17 17 0 0 1-3 3.7M6.6 6.6A17 17 0 0 0 2 11s3.5 7 10 7a9.7 9.7 0 0 0 4.6-1.1"/><path d="m2 2 20 20"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    google: '<path d="M21.35 11.1H12v3.8h5.35c-.5 2.4-2.6 3.8-5.35 3.8A6.7 6.7 0 0 1 12 5.3a6.4 6.4 0 0 1 4.2 1.6l2.6-2.6A10 10 0 1 0 12 22c5.5 0 9.5-3.9 9.5-9.4 0-.6-.06-1-.15-1.5Z" fill="currentColor" stroke="none"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    bolt: '<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"/>',
    trend: '<path d="M22 7 13.5 15.5l-5-5L2 17"/><path d="M16 7h6v6"/>',
  };
  const svg = (name, cls) =>
    `<svg class="${cls || 'w-5 h-5'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[name] || ''}</svg>`;

  /* ---------- Order lifecycle state machine --------------------------------- */
  const STEPS = [
    { key: 'confirmed', label: 'Order Confirmed', icon: 'check', desc: 'Payment received and booking locked in.' },
    { key: 'dispatched', label: 'Courier Dispatched', icon: 'bike', desc: 'An eco rider is en route to your address.' },
    { key: 'processing', label: 'In-Facility Processing', icon: 'factory', desc: 'Garments checked in at the Mallam hub.' },
    { key: 'out', label: 'Out for Delivery', icon: 'truck', desc: 'Fresh package loaded and heading to you.' },
    { key: 'completed', label: 'Completed Delivery', icon: 'sparkle', desc: 'Delivered, pristine and glowing.' },
  ];
  const stepIndex = (key) => STEPS.findIndex((s) => s.key === key);

  /* ---------- Seed data ----------------------------------------------------- */
  const SEED = {
    credentials: { 'customer@aremash.com': 'password123', 'kennethtutudonkor10@gmail.com': 'password123' },
    user: {
      name: 'William Addo', email: 'customer@aremash.com', phone: '0543344556',
      plan: 'Family Elite Plan', tokens: 4, tokensTotal: 6,
    },
    orders: [
      { id: 'ORD-918237', date: '2026-06-28', service: 'Wash & Fold', items: 9, payment: 'Paid', status: 'processing', address: 'Dansoman Keep Fit Area' },
      { id: 'ORD-472819', date: '2026-06-25', service: 'Wash & Iron', items: 5, payment: 'Paid', status: 'dispatched', address: 'Mallam Market Road' },
      { id: 'ORD-552918', date: '2026-06-21', service: 'Wash & Fold', items: 12, payment: 'Paid', status: 'confirmed', address: 'Kaneshie First Light' },
      { id: 'ORD-771044', date: '2026-06-14', service: 'Wash & Iron', items: 7, payment: 'Paid', status: 'completed', address: 'Lapaz Flat Top' },
      { id: 'ORD-690233', date: '2026-06-02', service: 'Wash & Fold', items: 4, payment: 'Paid', status: 'completed', address: 'Odorkor Bus Stop' },
    ],
  };

  /* ---------- Persistent store --------------------------------------------- */
  const store = {
    load() {
      try {
        const raw = JSON.parse(localStorage.getItem('aremash_v1') || 'null');
        this.data = raw || structuredClone(SEED);
      } catch { this.data = structuredClone(SEED); }
      this.session = JSON.parse(localStorage.getItem('aremash_session') || 'null');
    },
    save() { localStorage.setItem('aremash_v1', JSON.stringify(this.data)); },
    setSession(u) {
      this.session = u;
      if (u) localStorage.setItem('aremash_session', JSON.stringify(u));
      else localStorage.removeItem('aremash_session');
    },
  };

  /* ---------- App controller ------------------------------------------------ */
  const app = {
    view: 'marketing',

    init() {
      store.load();
      this.renderMarketing();
      this.renderAuth();
      this.syncAuthState();
      this.bind();
      this.buildDrawer();
      if (store.session) this.go('dashboard'); else this.go('marketing');
    },

    /* ---- View switching ---- */
    go(view) {
      this.view = view;
      document.querySelectorAll('[data-view]').forEach((el) => {
        el.classList.toggle('hidden', el.getAttribute('data-view') !== view);
      });
      if (view === 'dashboard') this.renderDashboard();
      if (view === 'admin') this.renderAdmin();
      this.closeMenus();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    syncAuthState() {
      const authed = !!store.session;
      document.querySelectorAll('[data-authstate="guest"]').forEach((el) => {
        el.classList.toggle('hidden', authed);
        el.classList.toggle('flex', !authed && el.classList.contains('md:flex'));
      });
      document.querySelectorAll('[data-authstate="auth"]').forEach((el) => {
        el.classList.toggle('hidden', !authed);
        el.classList.toggle('flex', authed);
      });
      if (authed) {
        const u = store.session;
        const initial = (u.name || 'A').charAt(0).toUpperCase();
        document.querySelectorAll('[data-avatar]').forEach((e) => (e.textContent = initial));
        const nm = document.querySelector('[data-profile-name]');
        const em = document.querySelector('[data-profile-email]');
        if (nm) nm.textContent = u.name;
        if (em) em.textContent = u.email;
      }
    },

    /* ---- Toast / confirmation banner ---- */
    toast(msg, type = 'success') {
      const map = {
        success: { c: 'border-teal-500 text-teal-700', ic: 'check' },
        info: { c: 'border-brand-500 text-brand-700', ic: 'bolt' },
        warn: { c: 'border-gold-500 text-gold-700', ic: 'shield' },
      };
      const t = map[type] || map.success;
      const el = document.createElement('div');
      el.className = `toast-in bg-white rounded-2xl shadow-xl ring-1 ring-slate-200 border-l-4 ${t.c} px-4 py-3 flex items-start gap-3`;
      el.innerHTML = `<span class="mt-0.5">${svg(t.ic, 'w-5 h-5')}</span><p class="text-sm font-semibold text-slate-800 leading-snug">${msg}</p>`;
      const layer = document.querySelector('[data-toasts]');
      layer.appendChild(el);
      setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .4s'; setTimeout(() => el.remove(), 400); }, 3400);
    },

    /* ================= MARKETING VIEW ================= */
    renderMarketing() {
      const plans = [
        { name: 'Single Bronze', price: 250, feats: ['2 pickups / month', 'Wash and fold', '48-hour turnaround'], premium: false },
        { name: 'Family Elite', price: 750, feats: ['6 pickups / month', 'Wash, iron and premium fold', 'Priority eco dispatch', 'Dedicated account manager'], premium: true },
        { name: 'Single Elite', price: 450, feats: ['4 pickups / month', 'Wash and iron', 'Priority scheduling'], premium: false },
      ];
      const steps = [
        { icon: 'phone', t: 'Book a Pickup', d: 'Schedule online or call the Mallam dispatch desk. A rider is assigned instantly.' },
        { icon: 'bike', t: 'Eco Collection', d: 'A courier collects your basket on an electric bike, quiet and emission free.' },
        { icon: 'factory', t: 'Hub Processing', d: 'Garments are sorted, cleaned and finished at our 1st Bleoo Street facility.' },
        { icon: 'sparkle', t: 'Fresh Delivery', d: 'Pristine laundry returns to your door within 48 hours, folded and glowing.' },
      ];
      const el = document.querySelector('[data-view="marketing"]');
      el.innerHTML = `
        <!-- HERO -->
        <div class="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-teal-800 text-white">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span class="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-100">
                ${svg('leaf', 'w-4 h-4')} Accra's Eco Laundry Network
              </span>
              <h1 class="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mt-6">Enterprise laundry care, delivered with a glow.</h1>
              <p class="text-lg text-brand-100 mt-6 max-w-xl leading-relaxed">Professional wash, iron and delivery across Accra. Book in seconds, track every garment through our live processing pipeline, and manage it all from one clean portal.</p>
              <div class="flex flex-wrap gap-3 mt-9">
                <button data-open-auth="register" class="bg-white text-brand-800 font-bold px-7 py-3.5 rounded-xl shadow-lg hover:bg-brand-50 transition flex items-center gap-2">Create Account ${svg('arrow', 'w-4 h-4')}</button>
                <a href="#pricing" class="border border-white/30 hover:bg-white/10 font-bold px-7 py-3.5 rounded-xl transition">View Pricing</a>
              </div>
              <div class="flex flex-wrap gap-8 mt-12">
                <div><p class="font-display font-black text-3xl">48<span class="text-teal-300 text-xl">hr</span></p><p class="text-xs text-brand-200 uppercase tracking-wide font-semibold mt-1">Turnaround</p></div>
                <div><p class="font-display font-black text-3xl">100%</p><p class="text-xs text-brand-200 uppercase tracking-wide font-semibold mt-1">Electric Fleet</p></div>
                <div><p class="font-display font-black text-3xl">5</p><p class="text-xs text-brand-200 uppercase tracking-wide font-semibold mt-1">Accra Zones</p></div>
              </div>
            </div>
            <div class="relative">
              <div class="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/20">
                <img src="images/pexels-tima-miroshnichenko-8774651.jpg" alt="Aremash professional laundry facility" class="w-full h-full object-cover" onerror="this.style.display='none'" />
              </div>
              <div class="absolute -bottom-5 -left-5 bg-white text-ink rounded-2xl shadow-xl p-4 flex items-center gap-3 max-w-[240px]">
                <span class="w-11 h-11 rounded-xl bg-teal-500/15 text-teal-600 grid place-items-center">${svg('bike', 'w-6 h-6')}</span>
                <div><p class="text-sm font-bold leading-tight">Rider dispatched</p><p class="text-xs text-slate-500">Mallam Hub Corridor, live now</p></div>
              </div>
            </div>
          </div>
        </div>

        <!-- HOW IT WORKS -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div class="text-center max-w-2xl mx-auto">
            <p class="text-teal-600 font-bold uppercase tracking-widest text-xs">The Aremash Pipeline</p>
            <h2 class="font-display font-black text-3xl sm:text-4xl text-slate-900 mt-3">Four clean steps from basket to glow</h2>
          </div>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            ${steps.map((s, i) => `
              <div class="bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm hover:shadow-md transition">
                <div class="flex items-center justify-between">
                  <span class="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 grid place-items-center">${svg(s.icon, 'w-6 h-6')}</span>
                  <span class="font-display font-black text-3xl text-slate-100">0${i + 1}</span>
                </div>
                <h3 class="font-bold text-lg text-slate-900 mt-5">${s.t}</h3>
                <p class="text-sm text-slate-500 mt-2 leading-relaxed">${s.d}</p>
              </div>`).join('')}
          </div>
        </div>

        <!-- SERVICES (interactive tabbed toggle) -->
        <div id="about" class="bg-white border-y border-slate-200">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p class="text-teal-600 font-bold uppercase tracking-widest text-xs">The Aremash Empire Ecosystem</p>
              <h2 class="font-display font-black text-3xl sm:text-4xl text-slate-900 mt-3">Two flagship services, one standard of finish</h2>
              <div class="inline-flex bg-slate-100 rounded-xl p-1 mt-8" data-service-tabs>
                <button data-service="fold" class="px-5 py-2.5 rounded-lg text-sm font-bold transition bg-brand-600 text-white shadow">Wash &amp; Fold</button>
                <button data-service="iron" class="px-5 py-2.5 rounded-lg text-sm font-bold transition text-slate-600">Wash &amp; Iron</button>
              </div>
              <div data-service-body class="mt-7"></div>
            </div>
            <div class="rounded-3xl overflow-hidden shadow-xl ring-1 ring-slate-200 aspect-[4/3]">
              <img src="images/before-after-shirt.jpg" alt="Before and after garment finishing" class="w-full h-full object-cover" onerror="this.style.display='none'" />
            </div>
          </div>
        </div>

        <!-- PRICING / PLANS -->
        <div id="pricing" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div class="text-center max-w-2xl mx-auto">
            <p class="text-teal-600 font-bold uppercase tracking-widest text-xs">Subscription Plans</p>
            <h2 class="font-display font-black text-3xl sm:text-4xl text-slate-900 mt-3">Choose a monthly package</h2>
            <p class="text-slate-500 mt-3">Every plan covers regular daily wear. Specialty items are billed separately from the master price list.</p>
          </div>
          <div class="grid md:grid-cols-3 gap-6 mt-14 items-stretch">
            ${plans.map((p) => `
              <div class="relative rounded-3xl p-7 flex flex-col ${p.premium ? 'bg-slate-900 text-white ring-2 ring-gold-500 shadow-2xl md:-mt-4' : 'bg-white text-slate-900 ring-1 ring-slate-200 shadow-sm'}">
                ${p.premium ? `<span class="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-500 text-slate-900 text-xs font-black uppercase tracking-wider px-4 py-1 rounded-full flex items-center gap-1">${svg('sparkle', 'w-3.5 h-3.5')} Elite VIP</span>` : ''}
                <h3 class="font-display font-black text-2xl ${p.premium ? 'text-gold-400' : 'text-brand-800'}">${p.name}</h3>
                <p class="mt-3"><span class="font-display font-black text-4xl">GHS ${p.price}</span><span class="${p.premium ? 'text-slate-400' : 'text-slate-500'} text-sm"> / month</span></p>
                <ul class="mt-6 space-y-3 flex-1">
                  ${p.feats.map((f) => `<li class="flex items-start gap-2.5 text-sm ${p.premium ? 'text-slate-200' : 'text-slate-600'}"><span class="${p.premium ? 'text-gold-400' : 'text-teal-600'} mt-0.5">${svg('check', 'w-4 h-4')}</span>${f}</li>`).join('')}
                </ul>
                <button data-open-auth="register" class="mt-7 w-full font-bold py-3 rounded-xl transition ${p.premium ? 'bg-gold-500 text-slate-900 hover:bg-gold-400' : 'bg-brand-600 text-white hover:bg-brand-700'}">Select ${p.name}</button>
              </div>`).join('')}
          </div>
        </div>

        ${this.footerHTML()}
      `;
      this.setService('fold');
    },

    setService(which) {
      const data = {
        fold: {
          icon: 'shirt',
          title: 'Wash & Fold',
          copy: 'Everyday garments laundered, dried and precision folded. Sorted by colour and fabric, returned in tidy stacks ready for the wardrobe.',
          points: ['Colour and fabric separation', 'Hypoallergenic eco detergents', 'Neatly folded, basket ready'],
        },
        iron: {
          icon: 'iron',
          title: 'Wash & Iron',
          copy: 'A premium finish for shirts, trousers and formal wear. Steam pressed, creased to standard and returned on protective hangers.',
          points: ['Professional steam pressing', 'Delivered on premium hangers', 'Crisp, presentation ready finish'],
        },
      }[which];
      document.querySelectorAll('[data-service-tabs] button').forEach((b) => {
        const on = b.getAttribute('data-service') === which;
        b.className = `px-5 py-2.5 rounded-lg text-sm font-bold transition ${on ? 'bg-brand-600 text-white shadow' : 'text-slate-600'}`;
      });
      const body = document.querySelector('[data-service-body]');
      if (!body) return;
      body.innerHTML = `
        <div class="flex items-center gap-3">
          <span class="w-12 h-12 rounded-xl bg-teal-500/15 text-teal-600 grid place-items-center">${svg(data.icon, 'w-6 h-6')}</span>
          <h3 class="font-bold text-xl text-slate-900">${data.title}</h3>
        </div>
        <p class="text-slate-600 mt-4 leading-relaxed">${data.copy}</p>
        <ul class="mt-5 space-y-2.5">
          ${data.points.map((p) => `<li class="flex items-center gap-2.5 text-sm text-slate-700"><span class="text-brand-600">${svg('check', 'w-4 h-4')}</span>${p}</li>`).join('')}
        </ul>`;
    },

    footerHTML() {
      return `
      <footer id="contact" class="bg-slate-900 text-slate-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-3 gap-10">
          <div>
            <p class="text-teal-400 font-bold uppercase tracking-widest text-xs mb-4">Direct Helpline</p>
            <a href="tel:0546626642" class="inline-flex items-center gap-3 bg-slate-800 hover:bg-slate-700 rounded-2xl px-5 py-4 transition">
              <span class="text-teal-400">${svg('phone', 'w-6 h-6')}</span>
              <span><span class="block text-2xl font-black text-white leading-none">054 662 6642</span><span class="block text-[11px] text-slate-400 mt-1 uppercase font-semibold">Immediate dispatch desk</span></span>
            </a>
            <p class="text-sm text-slate-400 mt-4 leading-relaxed">Our desk dispatches electric riders within 15 minutes of a confirmed booking.</p>
          </div>
          <div>
            <p class="text-teal-400 font-bold uppercase tracking-widest text-xs mb-4">Hub Location</p>
            <div class="bg-slate-800 rounded-2xl p-5">
              <div class="flex items-start gap-3">
                <span class="text-teal-400 mt-0.5">${svg('pin', 'w-5 h-5')}</span>
                <p class="text-white font-medium leading-relaxed">Mallam Hub,<br/>1st Bleoo Street,<br/>Accra, Ghana</p>
              </div>
              <p class="text-xs text-slate-400 pt-3 mt-3 border-t border-slate-700">Adjacent to Mallam junction. Central to every active Accra dispatch grid.</p>
            </div>
          </div>
          <div>
            <p class="text-teal-400 font-bold uppercase tracking-widest text-xs mb-4">Aremash Empire</p>
            <div class="flex items-center gap-3">
              <span class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-teal-500 grid place-items-center text-white font-display font-black">A</span>
              <div><p class="font-bold text-white">Aremash Laundry</p><p class="text-[11px] uppercase tracking-wide text-teal-400 font-semibold">Glow with Joy</p></div>
            </div>
            <p class="text-sm text-slate-400 mt-4 leading-relaxed">A subsidiary of Aremash Empire, reclaiming your weekends through pristine, technology-led garment care.</p>
          </div>
        </div>

        <!-- Exclusions Policy Clause (retained precisely) -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div class="bg-slate-800/70 ring-1 ring-slate-700 rounded-2xl p-6">
            <p class="text-gold-400 font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">${svg('shield', 'w-4 h-4')} Exclusions Policy Clause</p>
            <p class="text-sm text-slate-300 leading-relaxed">Standard subscription packages cover regular daily wear garments only. High-value, complex, or heavy specialty items, including King or Queen Duvets (GHS 50 to 70), multi-piece traditional Kente (GHS 35 to 45), and Three-Piece Suits (GHS 28 to 32), are strictly excluded from monthly subscription allotments. These specific items are billed separately piece-by-piece via our master walk-in price list.</p>
          </div>
        </div>

        <div class="border-t border-slate-800">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
            <p>Copyright 2026 Aremash Laundry. Glow with Joy. All rights reserved.</p>
            <div class="flex gap-5"><a href="#about" class="hover:text-white transition">About</a><a href="#pricing" class="hover:text-white transition">Pricing</a><a href="#contact" class="hover:text-white transition">Contact</a></div>
          </div>
        </div>
      </footer>`;
    },

    /* ================= AUTHENTICATION VIEW ================= */
    renderAuth() {
      const el = document.querySelector('[data-view="auth"]');
      el.innerHTML = `
        <div class="min-h-[calc(100vh-4rem)] grid lg:grid-cols-2">
          <!-- Brand panel -->
          <div class="relative hidden lg:flex flex-col justify-between bg-gradient-to-br from-brand-800 via-brand-700 to-teal-800 text-white p-12 overflow-hidden">
            <button data-nav="marketing" class="inline-flex items-center gap-2 text-sm font-semibold text-brand-100 hover:text-white transition">${svg('arrow', 'w-4 h-4 rotate-180')} Back to site</button>
            <div>
              <span class="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 grid place-items-center text-white font-display font-black text-3xl">A</span>
              <h2 class="font-display font-black text-4xl leading-tight mt-8">Enter the Aremash Empire ecosystem.</h2>
              <p class="text-brand-100 text-lg mt-5 leading-relaxed max-w-md">One secure account connects you to live order tracking, subscription tokens and our automated transit model, all coordinated out of the Mallam hub.</p>
              <ul class="mt-8 space-y-3">
                ${['Live garment tracking across five processing phases', 'Automated eco dispatch from 1st Bleoo Street', 'Elite VIP tiers with dedicated account management'].map((t) => `<li class="flex items-center gap-3 text-brand-50"><span class="text-teal-300">${svg('check', 'w-5 h-5')}</span>${t}</li>`).join('')}
              </ul>
            </div>
            <p class="text-xs text-brand-200">Mallam Hub, 1st Bleoo Street, Accra, Ghana</p>
          </div>

          <!-- Form panel -->
          <div class="flex items-center justify-center p-6 sm:p-12">
            <div class="w-full max-w-md">
              <div class="lg:hidden mb-8 text-center">
                <span class="w-12 h-12 rounded-xl bg-brand-600 grid place-items-center text-white font-display font-black text-2xl mx-auto">A</span>
              </div>
              <div class="inline-flex w-full bg-slate-100 rounded-xl p-1 mb-8" data-auth-tabs>
                <button data-tab="login" class="flex-1 py-2.5 rounded-lg text-sm font-bold transition bg-white text-brand-700 shadow">Sign In</button>
                <button data-tab="register" class="flex-1 py-2.5 rounded-lg text-sm font-bold transition text-slate-500">Create Account</button>
              </div>

              <form data-auth-form novalidate class="space-y-4">
                <div data-field="name" class="field hidden">
                  <span class="absolute left-3 top-4 text-slate-400">${svg('user', 'w-5 h-5')}</span>
                  <input name="name" type="text" placeholder=" " class="w-full bg-white ring-1 ring-slate-300 focus:ring-2 focus:ring-brand-500 rounded-xl outline-none text-slate-900" />
                  <label>Full Name</label>
                  <p data-err="name" class="hidden mt-1 text-xs font-semibold text-rose-600"></p>
                </div>
                <div data-field="phone" class="field hidden">
                  <span class="absolute left-3 top-4 text-slate-400">${svg('phone', 'w-5 h-5')}</span>
                  <input name="phone" type="tel" placeholder=" " class="w-full bg-white ring-1 ring-slate-300 focus:ring-2 focus:ring-brand-500 rounded-xl outline-none text-slate-900" />
                  <label>Phone Number</label>
                  <p data-err="phone" class="hidden mt-1 text-xs font-semibold text-rose-600"></p>
                </div>
                <div class="field">
                  <span class="absolute left-3 top-4 text-slate-400">${svg('mail', 'w-5 h-5')}</span>
                  <input name="email" type="email" placeholder=" " value="customer@aremash.com" class="w-full bg-white ring-1 ring-slate-300 focus:ring-2 focus:ring-brand-500 rounded-xl outline-none text-slate-900" />
                  <label>Email Address</label>
                  <p data-err="email" class="hidden mt-1 text-xs font-semibold text-rose-600"></p>
                </div>
                <div class="field">
                  <span class="absolute left-3 top-4 text-slate-400">${svg('lock', 'w-5 h-5')}</span>
                  <input name="password" type="password" placeholder=" " value="password123" class="w-full bg-white ring-1 ring-slate-300 focus:ring-2 focus:ring-brand-500 rounded-xl outline-none text-slate-900 pr-11" />
                  <label>Secure Password</label>
                  <button type="button" data-action="toggle-pw" class="absolute right-3 top-3.5 text-slate-400 hover:text-brand-600" aria-label="Show password">${svg('eye', 'w-5 h-5')}</button>
                  <p data-err="password" class="hidden mt-1 text-xs font-semibold text-rose-600"></p>
                </div>

                <div class="flex items-center justify-between text-sm">
                  <label class="flex items-center gap-2 text-slate-600 font-medium cursor-pointer">
                    <input type="checkbox" name="remember" class="w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" checked /> Remember me
                  </label>
                  <button type="button" data-action="forgot" class="font-semibold text-brand-600 hover:text-brand-700">Forgot Password?</button>
                </div>

                <button type="submit" data-auth-submit class="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-brand-600/25 transition flex items-center justify-center gap-2">Sign In ${svg('arrow', 'w-4 h-4')}</button>
              </form>

              <div class="flex items-center gap-4 my-6"><span class="flex-1 h-px bg-slate-200"></span><span class="text-xs font-semibold text-slate-400 uppercase tracking-wide">or continue with</span><span class="flex-1 h-px bg-slate-200"></span></div>
              <div class="grid grid-cols-2 gap-3">
                <button data-action="social" data-provider="Google" class="flex items-center justify-center gap-2 ring-1 ring-slate-300 hover:bg-slate-50 rounded-xl py-3 font-semibold text-slate-700 transition"><span class="text-[#4285F4]">${svg('google', 'w-5 h-5')}</span> Google</button>
                <button data-action="social" data-provider="Facebook" class="flex items-center justify-center gap-2 ring-1 ring-slate-300 hover:bg-slate-50 rounded-xl py-3 font-semibold text-slate-700 transition"><span class="text-[#1877F2] font-black text-lg leading-none w-5 text-center">f</span> Facebook</button>
              </div>
              <p class="text-center text-xs text-slate-400 mt-6">Demo credentials are pre-filled: customer@aremash.com / password123</p>
            </div>
          </div>
        </div>`;
      this.setAuthTab('login');
    },

    setAuthTab(tab) {
      this.authTab = tab;
      document.querySelectorAll('[data-auth-tabs] button').forEach((b) => {
        const on = b.getAttribute('data-tab') === tab;
        b.className = `flex-1 py-2.5 rounded-lg text-sm font-bold transition ${on ? 'bg-white text-brand-700 shadow' : 'text-slate-500'}`;
      });
      const isReg = tab === 'register';
      document.querySelector('[data-field="name"]').classList.toggle('hidden', !isReg);
      document.querySelector('[data-field="phone"]').classList.toggle('hidden', !isReg);
      const btn = document.querySelector('[data-auth-submit]');
      btn.innerHTML = `${isReg ? 'Create Account' : 'Sign In'} ${svg('arrow', 'w-4 h-4')}`;
      document.querySelectorAll('[data-err]').forEach((e) => e.classList.add('hidden'));
    },

    submitAuth() {
      const form = document.querySelector('[data-auth-form]');
      const f = Object.fromEntries(new FormData(form).entries());
      const isReg = this.authTab === 'register';
      let ok = true;
      const fail = (name, msg) => {
        ok = false;
        const p = document.querySelector(`[data-err="${name}"]`);
        if (p) { p.textContent = msg; p.classList.remove('hidden'); }
      };
      document.querySelectorAll('[data-err]').forEach((e) => e.classList.add('hidden'));

      if (isReg && !(f.name || '').trim()) fail('name', 'Full name is required.');
      if (isReg && !/^0\d{9}$/.test((f.phone || '').trim())) fail('phone', 'Enter a valid 10-digit phone number.');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test((f.email || '').trim())) fail('email', 'Enter a valid email address.');
      if ((f.password || '').length < 6) fail('password', 'Password must be at least 6 characters.');
      if (!ok) { this.toast('Please correct the highlighted fields.', 'warn'); return; }

      const email = f.email.trim().toLowerCase();
      if (isReg) {
        store.data.credentials[email] = f.password;
        store.save();
        store.setSession({ name: f.name.trim(), email, phone: f.phone.trim(), plan: 'Single Bronze', tokens: 2, tokensTotal: 2 });
        this.toast('Account created. Welcome to Aremash.', 'success');
      } else {
        if (store.data.credentials[email] !== f.password) { this.toast('Invalid email or password.', 'warn'); fail('password', 'Incorrect email or password.'); return; }
        const s = email === SEED.user.email ? SEED.user : { name: email.split('@')[0], email, phone: '0540000000', plan: 'Single Elite', tokens: 3, tokensTotal: 4 };
        store.setSession(s);
        this.toast('Signed in successfully.', 'success');
      }
      this.syncAuthState();
      this.buildDrawer();
      this.go('dashboard');
    },

    social(provider) {
      const email = provider === 'Google' ? 'kennethtutudonkor10@gmail.com' : 'sandra.boat@gmail.com';
      const name = provider === 'Google' ? 'Kenneth Tutu' : 'Sandra Boateng';
      store.setSession({ name, email, phone: '0540000000', plan: 'Single Elite', tokens: 3, tokensTotal: 4 });
      this.toast(`Connected with ${provider}.`, 'success');
      this.syncAuthState();
      this.buildDrawer();
      this.go('dashboard');
    },

    /* ================= CUSTOMER DASHBOARD ================= */
    renderDashboard() {
      const u = store.session || SEED.user;
      const active = store.data.orders.find((o) => o.status !== 'completed') || store.data.orders[0];
      const idx = stepIndex(active.status);
      const el = document.querySelector('[data-view="dashboard"]');
      el.innerHTML = `
        <div class="bg-slate-50 min-h-[calc(100vh-4rem)]">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div class="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p class="text-sm font-semibold text-teal-600">Customer Command Center</p>
                <h1 class="font-display font-black text-3xl sm:text-4xl text-slate-900 mt-1">Welcome back, ${u.name.split(' ')[0]}.</h1>
              </div>
              <button data-action="rapid-pickup" class="bg-teal-600 hover:bg-teal-700 text-white font-bold px-5 py-3 rounded-xl shadow-lg shadow-teal-600/20 transition flex items-center gap-2">${svg('bolt', 'w-5 h-5')} Request Rapid Pickup</button>
            </div>

            <!-- Summary cards -->
            <div class="grid sm:grid-cols-3 gap-5 mt-8">
              <div class="sm:col-span-2 bg-gradient-to-br from-brand-700 to-teal-700 text-white rounded-3xl p-7 shadow-xl relative overflow-hidden">
                <span class="absolute top-5 right-5 bg-gold-500 text-slate-900 text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1">${svg('sparkle', 'w-3.5 h-3.5')} Elite</span>
                <p class="text-brand-100 text-sm font-semibold">Active Subscription</p>
                <h2 class="font-display font-black text-3xl mt-1">${u.plan}</h2>
                <p class="text-brand-100 mt-1">${u.tokens} pickups left this month</p>
                <div class="mt-5 h-2.5 rounded-full bg-white/20 overflow-hidden max-w-sm"><div class="h-full bg-gold-400 rounded-full" style="width:${Math.round((u.tokens / u.tokensTotal) * 100)}%"></div></div>
              </div>
              <div class="bg-white rounded-3xl p-7 ring-1 ring-slate-200 shadow-sm flex flex-col justify-between">
                <div class="flex items-center justify-between"><p class="text-sm font-semibold text-slate-500">Available Tokens</p><span class="text-teal-600">${svg('bolt', 'w-5 h-5')}</span></div>
                <p class="font-display font-black text-5xl text-slate-900 mt-2">${u.tokens}<span class="text-lg text-slate-400"> / ${u.tokensTotal}</span></p>
                <p class="text-xs text-slate-400 mt-1">Each token books one full pickup run.</p>
              </div>
            </div>

            <!-- Live state machine matrix -->
            <div class="bg-white rounded-3xl p-7 ring-1 ring-slate-200 shadow-sm mt-6">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 class="font-bold text-xl text-slate-900">Live Order Tracking</h3>
                  <p class="text-sm text-slate-500 mt-0.5">Order <span class="font-mono font-semibold text-brand-700">${active.id}</span> &middot; ${active.service} &middot; ${active.items} items</p>
                </div>
                <button data-action="advance" class="text-sm font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 px-4 py-2 rounded-lg transition flex items-center gap-1.5">Advance Phase ${svg('arrow', 'w-4 h-4')}</button>
              </div>
              ${this.matrixHTML(idx)}
            </div>

            <!-- History table -->
            <div class="bg-white rounded-3xl ring-1 ring-slate-200 shadow-sm mt-6 overflow-hidden">
              <div class="px-7 py-5 border-b border-slate-100"><h3 class="font-bold text-xl text-slate-900">Order History</h3></div>
              <div class="overflow-x-auto">
                <table class="w-full text-sm">
                  <thead><tr class="text-left text-xs uppercase tracking-wide text-slate-400 bg-slate-50">
                    <th class="px-7 py-3 font-bold">Order ID</th><th class="px-4 py-3 font-bold">Date</th><th class="px-4 py-3 font-bold">Service Type</th><th class="px-4 py-3 font-bold text-center">Items</th><th class="px-4 py-3 font-bold">Payment</th><th class="px-7 py-3 font-bold text-right">Invoice</th>
                  </tr></thead>
                  <tbody class="divide-y divide-slate-100">
                    ${store.data.orders.map((o) => `
                      <tr class="hover:bg-slate-50 transition">
                        <td class="px-7 py-4 font-mono font-semibold text-brand-700">${o.id}</td>
                        <td class="px-4 py-4 text-slate-600">${o.date}</td>
                        <td class="px-4 py-4"><span class="inline-flex items-center gap-1.5 text-slate-700">${svg(o.service === 'Wash & Iron' ? 'iron' : 'shirt', 'w-4 h-4 text-teal-600')}${o.service}</span></td>
                        <td class="px-4 py-4 text-center font-semibold text-slate-800">${o.items}</td>
                        <td class="px-4 py-4"><span class="inline-flex items-center gap-1.5 bg-teal-50 text-teal-700 text-xs font-bold px-2.5 py-1 rounded-full">${svg('check', 'w-3.5 h-3.5')}${o.payment}</span></td>
                        <td class="px-7 py-4 text-right"><button data-action="invoice" data-id="${o.id}" class="inline-flex items-center gap-1.5 text-brand-600 hover:text-brand-800 font-semibold">${svg('download', 'w-4 h-4')} Download</button></td>
                      </tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>`;
    },

    matrixHTML(activeIdx) {
      return `
        <div class="mt-7 flex flex-col lg:flex-row gap-4 lg:gap-0 lg:items-start">
          ${STEPS.map((s, i) => {
            const done = i < activeIdx, active = i === activeIdx;
            const ring = done ? 'bg-brand-600 text-white' : active ? 'bg-teal-500 text-white node-active' : 'bg-slate-100 text-slate-400';
            const line = i < STEPS.length - 1 ? `<div class="hidden lg:block flex-1 h-1 mt-6 mx-1 rounded ${i < activeIdx ? 'bg-brand-600' : 'bg-slate-200'}"></div>` : '';
            return `
              <div class="flex lg:flex-col items-start lg:items-center gap-3 lg:gap-0 lg:flex-1 lg:text-center">
                <div class="flex lg:flex-col items-center gap-3 lg:gap-0 w-full">
                  <span class="w-12 h-12 rounded-full grid place-items-center ${ring} shrink-0 shadow">${svg(done ? 'check' : s.icon, 'w-5 h-5')}</span>
                  ${i < STEPS.length - 1 ? `<div class="lg:hidden w-1 flex-1 h-6"></div>` : ''}
                </div>
                <div class="lg:mt-3">
                  <p class="font-bold text-sm ${active ? 'text-teal-700' : done ? 'text-brand-700' : 'text-slate-400'}">${s.label}</p>
                  <p class="text-xs text-slate-400 mt-0.5 max-w-[9rem] mx-auto leading-snug">${s.desc}</p>
                </div>
              </div>
              ${line}`;
          }).join('')}
        </div>`;
    },

    advanceActive() {
      const active = store.data.orders.find((o) => o.status !== 'completed');
      if (!active) { this.toast('All active orders are already delivered.', 'info'); return; }
      const next = STEPS[stepIndex(active.status) + 1];
      active.status = next.key;
      store.save();
      this.renderDashboard();
      this.toast(`${active.id} moved to ${next.label}.`, 'success');
    },

    /* ================= ADMIN CONSOLE ================= */
    renderAdmin() {
      const orders = store.data.orders;
      const pending = orders.filter((o) => o.status !== 'completed').length;
      const revenue = orders.filter((o) => o.payment === 'Paid').reduce((a, o) => a + o.items * 8 + 40, 0);
      const metrics = [
        { icon: 'users', label: 'Active Subscribers', value: '1,284', trend: '+12.4%', color: 'brand' },
        { icon: 'clock', label: 'Pending Pickups (Mallam Corridor)', value: String(pending), trend: 'Live queue', color: 'teal' },
        { icon: 'bike', label: 'Active E-Bike Deployments', value: '3', trend: '4 riders on shift', color: 'teal' },
        { icon: 'cash', label: 'Revenue Matrix (Month)', value: 'GHS ' + revenue.toLocaleString(), trend: '+8.1%', color: 'gold' },
      ];
      const el = document.querySelector('[data-view="admin"]');
      el.innerHTML = `
        <div class="bg-slate-900 min-h-[calc(100vh-4rem)] text-slate-100">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="text-sm font-semibold text-teal-400">Operations Command</p>
                <h1 class="font-display font-black text-3xl sm:text-4xl mt-1">Admin Console</h1>
                <p class="text-slate-400 text-sm mt-1">CEO Lordson and the logistics dispatch strategy team</p>
              </div>
              <button data-nav="dashboard" class="text-sm font-semibold text-slate-300 hover:text-white flex items-center gap-1.5">${svg('arrow', 'w-4 h-4 rotate-180')} Customer View</button>
            </div>

            <!-- Metrics grid -->
            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
              ${metrics.map((m) => {
                const tone = { brand: 'text-brand-400 bg-brand-500/10', teal: 'text-teal-400 bg-teal-500/10', gold: 'text-gold-400 bg-gold-500/10' }[m.color];
                return `
                <div class="bg-slate-800 rounded-2xl p-5 ring-1 ring-slate-700">
                  <div class="flex items-center justify-between">
                    <span class="w-11 h-11 rounded-xl grid place-items-center ${tone}">${svg(m.icon, 'w-6 h-6')}</span>
                    <span class="inline-flex items-center gap-1 text-xs font-bold text-teal-400">${svg('trend', 'w-3.5 h-3.5')}${m.trend}</span>
                  </div>
                  <p class="font-display font-black text-3xl mt-4">${m.value}</p>
                  <p class="text-xs text-slate-400 mt-1 uppercase tracking-wide font-semibold">${m.label}</p>
                </div>`;
              }).join('')}
            </div>

            <!-- Live processing queue manager -->
            <div class="bg-slate-800 rounded-2xl ring-1 ring-slate-700 mt-6 overflow-hidden">
              <div class="px-6 py-5 border-b border-slate-700 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse"></span>
                <h3 class="font-bold text-lg">Live Processing Queue</h3>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-sm">
                  <thead><tr class="text-left text-xs uppercase tracking-wide text-slate-400 bg-slate-900/50">
                    <th class="px-6 py-3 font-bold">Order</th><th class="px-4 py-3 font-bold">Customer Zone</th><th class="px-4 py-3 font-bold">Service</th><th class="px-4 py-3 font-bold text-center">Items</th><th class="px-4 py-3 font-bold">Current Phase</th><th class="px-6 py-3 font-bold">Advance State</th>
                  </tr></thead>
                  <tbody class="divide-y divide-slate-700/70">
                    ${orders.map((o) => `
                      <tr class="hover:bg-slate-700/30 transition">
                        <td class="px-6 py-4 font-mono font-semibold text-brand-300">${o.id}</td>
                        <td class="px-4 py-4 text-slate-300">${o.address}</td>
                        <td class="px-4 py-4 text-slate-300">${o.service}</td>
                        <td class="px-4 py-4 text-center font-semibold">${o.items}</td>
                        <td class="px-4 py-4"><span class="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full ${o.status === 'completed' ? 'bg-brand-500/15 text-brand-300' : 'bg-teal-500/15 text-teal-300'}">${STEPS[stepIndex(o.status)].label}</span></td>
                        <td class="px-6 py-4">
                          <select data-queue="${o.id}" class="bg-slate-900 ring-1 ring-slate-600 focus:ring-teal-500 rounded-lg text-slate-100 text-xs font-semibold px-3 py-2 outline-none">
                            ${STEPS.map((s) => `<option value="${s.key}" ${s.key === o.status ? 'selected' : ''}>${s.label}</option>`).join('')}
                          </select>
                        </td>
                      </tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>`;
    },

    updateQueue(id, status) {
      const o = store.data.orders.find((x) => x.id === id);
      if (!o) return;
      o.status = status;
      store.save();
      this.renderAdmin();
      this.toast(`${id} advanced to ${STEPS[stepIndex(status)].label}.`, 'info');
    },

    /* ---- Mobile drawer contents ---- */
    buildDrawer() {
      const box = document.querySelector('[data-drawer-links]');
      if (!box) return;
      const link = (label, attrs) => `<button ${attrs} class="w-full text-left px-4 py-3 rounded-xl font-semibold text-slate-700 hover:bg-brand-50 transition">${label}</button>`;
      if (store.session) {
        box.innerHTML = [
          link('Dashboard', 'data-nav="dashboard"'),
          link('Schedule Pickup', 'data-nav="dashboard" data-action="rapid-pickup"'),
          link('Admin Console', 'data-nav="admin"'),
          link('Profile Settings', 'data-action="profile-settings"'),
          `<button data-action="logout" class="w-full text-left px-4 py-3 rounded-xl font-semibold text-rose-600 hover:bg-rose-50 transition">Secure Logout</button>`,
        ].join('');
      } else {
        box.innerHTML = [
          link('Home', 'data-nav="marketing"'),
          `<a href="#pricing" data-action="drawer-close" class="block px-4 py-3 rounded-xl font-semibold text-slate-700 hover:bg-brand-50 transition">Pricing</a>`,
          `<a href="#about" data-action="drawer-close" class="block px-4 py-3 rounded-xl font-semibold text-slate-700 hover:bg-brand-50 transition">About Us</a>`,
          `<button data-open-auth="login" class="w-full mt-2 bg-brand-600 text-white font-bold px-4 py-3 rounded-xl">Sign In</button>`,
        ].join('');
      }
    },

    drawer(open) { document.querySelector('[data-drawer]').classList.toggle('hidden', !open); },
    closeMenus() { document.querySelector('[data-menu="profile"]').classList.add('hidden'); this.drawer(false); },

    /* ---- Global event delegation ---- */
    bind() {
      document.addEventListener('click', (e) => {
        const t = e.target.closest('[data-nav],[data-open-auth],[data-action],[data-tab],[data-service]');
        if (!t) {
          if (!e.target.closest('[data-menu="profile"],[data-action="avatar"]')) document.querySelector('[data-menu="profile"]').classList.add('hidden');
          return;
        }

        const nav = t.getAttribute('data-nav');
        const openAuth = t.getAttribute('data-open-auth');
        const action = t.getAttribute('data-action');
        const tab = t.getAttribute('data-tab');
        const service = t.getAttribute('data-service');

        if (openAuth) { this.go('auth'); this.setAuthTab(openAuth); return; }
        if (nav) { this.go(nav); }
        if (tab) this.setAuthTab(tab);
        if (service) this.setService(service);

        switch (action) {
          case 'drawer-open': this.drawer(true); break;
          case 'drawer-close': this.drawer(false); break;
          case 'avatar': document.querySelector('[data-menu="profile"]').classList.toggle('hidden'); break;
          case 'bell': this.toast('You have 1 order in processing at the Mallam hub.', 'info'); break;
          case 'toggle-pw': this.togglePw(t); break;
          case 'forgot': this.toast('Password reset link sent to your inbox.', 'info'); break;
          case 'social': this.social(t.getAttribute('data-provider')); break;
          case 'profile-settings': this.toast('Profile settings will open in your account panel.', 'info'); this.closeMenus(); break;
          case 'rapid-pickup': if (this.view !== 'dashboard') this.go('dashboard'); this.requestPickup(); break;
          case 'advance': this.advanceActive(); break;
          case 'invoice': this.toast(`Invoice for ${t.getAttribute('data-id')} is downloading.`, 'success'); break;
          case 'logout': this.logout(); break;
        }
      });

      document.addEventListener('submit', (e) => {
        if (e.target.matches('[data-auth-form]')) { e.preventDefault(); this.submitAuth(); }
      });

      document.addEventListener('change', (e) => {
        const q = e.target.closest('[data-queue]');
        if (q) this.updateQueue(q.getAttribute('data-queue'), q.value);
      });
    },

    togglePw(btn) {
      const input = btn.parentElement.querySelector('input');
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.innerHTML = svg(show ? 'eyeOff' : 'eye', 'w-5 h-5');
    },

    requestPickup() {
      const u = store.session;
      if (u && u.tokens > 0) { u.tokens -= 1; store.setSession(u); this.renderDashboard(); }
      this.toast('Rapid pickup requested. A rider will be dispatched shortly.', 'success');
    },

    logout() {
      store.setSession(null);
      this.syncAuthState();
      this.buildDrawer();
      this.toast('You have been securely logged out.', 'info');
      this.go('marketing');
    },
  };

  document.addEventListener('DOMContentLoaded', () => app.init());
})();
