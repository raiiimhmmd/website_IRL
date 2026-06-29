/* ============================================================
   Innova Reborn Lovers — Galeri Event Script
   ============================================================
   Sections:
   01. Filter Tabs
   02. Search Input
   03. Combined Filter Logic
   ============================================================ */

(function () {
  const groups   = document.querySelectorAll('.event-group');
  const tabs     = document.querySelectorAll('.filter-tab');
  const search   = document.getElementById('searchInput');
  const empty    = document.getElementById('galeriEmpty');

  let activeFilter = 'semua';
  let searchQuery  = '';

  /* ===== 01. FILTER TABS ===== */
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.dataset.filter;
      applyFilters();
    });
  });

  /* ===== 02. SEARCH INPUT ===== */
  search.addEventListener('input', () => {
    searchQuery = search.value.trim().toLowerCase();
    applyFilters();
  });

  /* ===== 03. COMBINED FILTER LOGIC ===== */
  function applyFilters() {
    let visibleCount = 0;

    groups.forEach(group => {
      const type  = group.dataset.type || '';
      const title = group.querySelector('.event-group-title')?.textContent.toLowerCase() || '';
      const info  = group.querySelector('.event-group-info')?.textContent.toLowerCase() || '';

      const matchFilter = activeFilter === 'semua' || type === activeFilter;
      const matchSearch = searchQuery === '' || title.includes(searchQuery) || info.includes(searchQuery);

      if (matchFilter && matchSearch) {
        group.style.display = '';
        visibleCount++;
      } else {
        group.style.display = 'none';
      }
    });

    empty.style.display = visibleCount === 0 ? 'block' : 'none';
  }
})();
