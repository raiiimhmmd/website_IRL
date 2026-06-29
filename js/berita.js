/* ============================================================
   Innova Reborn Lovers — Berita Script
   ============================================================
   Sections:
   01. Filter Tabs (top bar)
   02. Sidebar Kategori Buttons (sync with tabs)
   03. Search Input
   04. Combined Filter Logic
   ============================================================ */

(function () {
  const cards        = document.querySelectorAll('.artikel-card');
  const featured     = document.querySelector('.artikel-featured');
  const filterTabs   = document.querySelectorAll('#filterTabs .filter-tab');
  const sidebarBtns  = document.querySelectorAll('.skat-btn');
  const search       = document.getElementById('searchInput');
  const empty        = document.getElementById('beritaEmpty');
  const divider      = document.querySelector('.berita-divider');
  const loadMore     = document.querySelector('.load-more-wrap');

  let activeFilter = 'semua';
  let searchQuery  = '';

  /* ===== 01. FILTER TABS ===== */
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      setFilter(tab.dataset.filter);
    });
  });

  /* ===== 02. SIDEBAR KATEGORI ===== */
  sidebarBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filter);
      // Scroll up to filter bar on mobile
      document.querySelector('.filter-bar-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  function setFilter(filter) {
    activeFilter = filter;

    // Sync top tabs
    filterTabs.forEach(t => t.classList.toggle('active', t.dataset.filter === filter));

    // Sync sidebar buttons
    sidebarBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === filter));

    applyFilters();
  }

  /* ===== 03. SEARCH INPUT ===== */
  search.addEventListener('input', () => {
    searchQuery = search.value.trim().toLowerCase();
    applyFilters();
  });

  /* ===== 04. COMBINED FILTER LOGIC ===== */
  function applyFilters() {
    let visibleCount = 0;

    // Filter article cards
    cards.forEach(card => {
      const kategori = card.dataset.kategori || '';
      const title    = card.querySelector('h3')?.textContent.toLowerCase() || '';
      const excerpt  = card.querySelector('p')?.textContent.toLowerCase() || '';

      const matchFilter = activeFilter === 'semua' || kategori === activeFilter;
      const matchSearch = searchQuery === '' || title.includes(searchQuery) || excerpt.includes(searchQuery);

      if (matchFilter && matchSearch) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    // Hide/show featured artikel based on filter
    if (featured) {
      const featKat = featured.dataset.kategori || '';
      const featTitle = featured.querySelector('h2')?.textContent.toLowerCase() || '';
      const featExcerpt = featured.querySelector('p')?.textContent.toLowerCase() || '';
      const matchF = (activeFilter === 'semua' || featKat === activeFilter);
      const matchS = searchQuery === '' || featTitle.includes(searchQuery) || featExcerpt.includes(searchQuery);
      featured.style.display = (matchF && matchS) ? '' : 'none';
      if (matchF && matchS) visibleCount++;
    }

    // Divider & load more visibility
    if (divider) divider.style.display = visibleCount > 0 ? '' : 'none';
    if (loadMore) loadMore.style.display = visibleCount > 0 ? '' : 'none';

    // Empty state
    if (empty) empty.style.display = visibleCount === 0 ? 'block' : 'none';
  }
})();
