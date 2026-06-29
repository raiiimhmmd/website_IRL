/* ============================================================
   main.js — Innova Reborn Lovers
   ============================================================
   Sections:
   01. Scroll Reveal
   02. Flow / Alur (hanya index.html)
   ============================================================ */

/* ===== 01. SCROLL REVEAL ===== */
(function () {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
})();

/* ===== 02. FLOW / ALUR ===== */
(function () {
  const flowRoad = document.getElementById('flowRoad');
  if (!flowRoad) return; // Hanya jalan di index.html

  const flows = {
    daftar: [
      { type: 'start',    label: '▶', title: 'Mulai',                   desc: 'Calon anggota membuka form pendaftaran.' },
      { type: 'normal',   label: '2', title: 'Isi form registrasi',     desc: 'Data diri, kendaraan (varian, tahun, plat), dan foto Innova Reborn.' },
      { type: 'normal',   label: '3', title: 'Admin verifikasi data',   desc: 'Status sementara: pending. Ditinjau admin chapter.' },
      { type: 'decision', label: '4', title: 'Data valid?',             desc: 'Admin mengecek kelengkapan dan keaslian data anggota.', branch: true },
      { type: 'success',  label: '5', title: 'Disetujui, status aktif', desc: 'Akses login dikirim ke email anggota baru.' },
      { type: 'end',      label: '■', title: 'Selesai',                 desc: 'Anggota bisa langsung login, gabung forum, dan akses semua fitur.' },
    ],
    forum: [
      { type: 'start',    label: '▶', title: 'Mulai',                        desc: 'Anggota login ke platform.' },
      { type: 'normal',   label: '2', title: 'Pilih kategori forum',          desc: 'Mesin diesel/bensin, suspensi, audio, interior, modifikasi Innova Reborn.' },
      { type: 'normal',   label: '3', title: 'Buat thread baru',              desc: 'Isi judul, deskripsi, dan lampirkan foto/video jika perlu.' },
      { type: 'decision', label: '4', title: 'Sesuai aturan komunitas?',      desc: 'Sistem & moderator mengecek kesesuaian konten.', branch: true },
      { type: 'success',  label: '5', title: 'Thread tampil di forum',        desc: 'Anggota lain dapat melihat, merespons, dan berkomentar.' },
      { type: 'end',      label: '■', title: 'Selesai',                       desc: 'Diskusi berjalan terbuka di kategori terkait.' },
    ],
    event: [
      { type: 'start',   label: '▶', title: 'Mulai',                    desc: 'Admin chapter membuka pembuatan event baru.' },
      { type: 'normal',  label: '2', title: 'Admin buat event',          desc: 'Jenis kopdar atau touring, lengkap dengan tanggal, lokasi, dan kuota.' },
      { type: 'normal',  label: '3', title: 'Anggota RSVP',             desc: 'Anggota mendaftar hadir langsung di sistem.' },
      { type: 'normal',  label: '4', title: 'Reminder H-1 dikirim',     desc: 'Notifikasi otomatis ke seluruh peserta yang sudah RSVP.' },
      { type: 'normal',  label: '5', title: 'Hari-H, update kehadiran', desc: 'Status hadir dicatat oleh panitia/admin chapter.' },
      { type: 'success', label: '6', title: 'Upload dokumentasi',        desc: 'Foto dan video event diunggah ke galeri komunitas.' },
      { type: 'end',     label: '■', title: 'Selesai',                   desc: 'Dokumentasi tersimpan dan dapat diakses semua anggota.' },
    ],
  };

  function renderFlow(key) {
    flowRoad.innerHTML = flows[key].map((s) => `
      <div class="flow-step ${s.type}">
        <div class="node">${s.label}</div>
        <div class="flow-content">
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
          ${s.branch ? `<div class="branch"><span class="yes">Ya → lanjut</span><span class="no">Tidak → ditolak, notifikasi dikirim</span></div>` : ''}
        </div>
      </div>`).join('');
  }

  renderFlow('daftar');

  document.querySelectorAll('.flow-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.flow-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderFlow(tab.dataset.flow);
    });
  });
})();
