/* ============================================================
   components.js
   Memuat nav dan footer dari file terpisah secara otomatis.
   Tandai link aktif berdasarkan nama file halaman saat ini.
   ============================================================ */

(function () {
  /* --- Deteksi base path (aman untuk Vercel & subfolder) --- */
  const scriptEl  = document.currentScript;
  const scriptSrc = scriptEl ? scriptEl.src : '';
  // js/components.js → ambil dua level ke atas = root proyek
  const base = scriptSrc
    ? scriptSrc.replace(/\/js\/components\.js.*$/, '')
    : window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '');

  /* --- Deteksi halaman saat ini --- */
  const page = window.location.pathname.split('/').pop() || 'index.html';

  /* --- Mapping: nama file → data-nav value --- */
  const PAGE_NAV_MAP = {
    'galeri.html'  : 'galeri',
    'berita.html'  : 'berita',
    'tentang.html' : 'tentang',
  };

  /* --- Helper: fetch & inject HTML --- */
  async function loadComponent(path, placeholderId) {
    const el = document.getElementById(placeholderId);
    if (!el) return;
    try {
      const res = await fetch(`${base}/${path}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      el.outerHTML = html;
    } catch (e) {
      console.warn(`[IRL] Gagal memuat komponen: ${path}`, e);
    }
  }

  /* --- Tandai link aktif di nav --- */
  function setActiveNav() {
    const activeKey = PAGE_NAV_MAP[page];
    if (!activeKey) return;
    document.querySelectorAll('[data-nav]').forEach(link => {
      if (link.dataset.nav === activeKey) {
        link.classList.add('nav-active');
      }
    });
  }

  /* --- Jalankan saat DOM siap --- */
  async function init() {
    await Promise.all([
      loadComponent('components/nav.html',    'nav-placeholder'),
      loadComponent('components/footer.html', 'footer-placeholder'),
    ]);

    setActiveNav();

    /* Re-init nav toggle setelah nav di-inject */
    const toggle = document.getElementById('navToggle');
    const links  = document.getElementById('navLinks');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        const open = links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open);
      });
      document.addEventListener('click', (e) => {
        if (!e.target.closest('nav')) links.classList.remove('open');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
