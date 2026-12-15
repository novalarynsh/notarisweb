/* ==========================================================================
   INTERAKTIVITAS & ANIMASI MODERN COMPANY PROFILE (index.html)
   Wijaya Notaris & PPAT
   ========================================================================== */

const SERVICE_REQUIREMENTS = {
  pt: {
    title: 'Pendirian & Perubahan PT / CV / Yayasan',
    category: 'Layanan Korporasi & AHU',
    desc: 'Pengurusan akta pendirian badan usaha maupun perubahan anggaran dasar beserta pengesahan SK Kementerian Hukum dan HAM RI.',
    items: [
      'Fotokopi KTP & NPWP seluruh Pendiri, Direksi, dan Komisaris (minimal 2 orang).',
      'Nama Perusahaan (siapkan 3 opsi nama minimal 3 suku kata bahasa Indonesia).',
      'Alamat lengkap kedudukan perusahaan, email aktif, dan nomor telepon.',
      'Rincian Modal Dasar, Modal Ditempatkan/Disetor, dan komposisi saham.',
      'Bidang usaha sesuai kode KBLI terbaru.'
    ]
  },
  ajb: {
    title: 'Akta Jual Beli (AJB) & Hibah Tanah/Bangunan',
    category: 'Layanan PPAT / Pertanahan',
    desc: 'Pembuatan akta otentik peralihan hak atas tanah dan bangunan secara sah di hadapan PPAT berwenang.',
    items: [
      'Sertifikat Tanah Asli (SHM / SHGB / SHMSRS) untuk pengecekan ke BPN.',
      'Fotokopi KTP, Kartu Keluarga (KK), NPWP, dan Surat Nikah Penjual & Pembeli.',
      'SPPT PBB tahun berjalan beserta bukti lunas PBB 5 tahun terakhir.',
      'Bukti pembayaran pajak penjual (PPh Final) dan pembeli (BPHTB) tervalidasi.',
      'IMB / PBG (Persetujuan Bangunan Gedung) apabila terdapat bangunan.'
    ]
  },
  sertifikat: {
    title: 'Balik Nama, Roya & Pengecekan Sertifikat',
    category: 'Layanan PPAT / Pertanahan',
    desc: 'Pemeriksaan keaslian sertifikat bebas sengketa/blokir di Kantor Pertanahan (BPN) hingga proses balik nama.',
    items: [
      'Sertifikat Asli Hak Atas Tanah yang akan dicek atau dibalik nama.',
      'Akta peralihan hak (AJB / Akta Hibah / Akta Pembagian Hak Bersama).',
      'Surat Roya asli dari Bank apabila sebelumnya diagunkan (Hak Tanggungan).',
      'Identitas pemegang hak baru (KTP, KK, dan NPWP).',
      'Surat Kuasa bermeterai apabila pengurusan dikuasakan.'
    ]
  },
  kontrak: {
    title: 'Akta Perjanjian Kerjasama & Kontrak Bisnis',
    category: 'Layanan Kenotariatan',
    desc: 'Penyusunan akta perjanjian otentik yang memberikan kekuatan pembuktian sempurna bagi para pihak.',
    items: [
      'KTP dan NPWP para pihak yang mengadakan perjanjian.',
      'Anggaran Dasar perusahaan & SK Kemenkumham apabila mewakili badan hukum.',
      'Draf poin kesepakatan pokok (nilai kontrak, jangka waktu, hak & kewajiban).',
      'Dokumen objek perjanjian (misal: sertifikat ruko untuk sewa-menyewa).'
    ]
  },
  waris: {
    title: 'Surat Keterangan Hak Waris (SKHW) & APHB',
    category: 'Layanan Kenotariatan & PPAT',
    desc: 'Penetapan ahli waris yang sah menurut hukum serta Akta Pembagian Hak Bersama (APHB) atas harta warisan.',
    items: [
      'Akta Kematian / Surat Keterangan Kematian Pewaris dari Dukcapil.',
      'Akta Perkawinan Pewaris dan Akta Kelahiran seluruh Ahli Waris.',
      'KTP, Kartu Keluarga, dan NPWP seluruh Ahli Waris.',
      'Surat Pernyataan Dua Orang Saksi yang mengetahui silsilah keluarga.',
      'Dokumen aset warisan (Sertifikat Tanah / Buku Tabungan / Saham).'
    ]
  },
  legalisasi: {
    title: 'Legalisasi, Waarmerking & Copy Collationee',
    category: 'Layanan Kenotariatan Umum',
    desc: 'Pengesahan tanda tangan di hadapan Notaris, pembukuan surat di bawah tangan, dan pengesahan salinan sesuai asli.',
    items: [
      'Dokumen di bawah tangan yang belum ditandatangani (untuk Legalisasi).',
      'Dokumen asli yang akan dicocokkan (Copy Collationee) atau dibukukan (Waarmerking).',
      'KTP asli seluruh pihak yang hadir menandatangani dokumen di hadapan Notaris.',
      'Meterai Rp10.000 sesuai jumlah rangkap dokumen.'
    ]
  }
};

const TIMELINE_DATA = {
  pt: {
    title: 'Timeline — Pendirian PT',
    markerLeft: '44%',
    rows: [
      { left: '2%', width: '62%', pct: '100%', label: 'Pesan Nama & Verifikasi KTP', done: true },
      { left: '24%', width: '58%', pct: '80%', label: 'Tanda Tangan Minuta Akta', done: false },
      { left: '44%', width: '52%', pct: '45%', label: 'SK Pengesahan Kemenkumham', done: false }
    ]
  },
  ajb: {
    title: 'Timeline — AJB & Balik Nama BPN',
    markerLeft: '58%',
    rows: [
      { left: '0%', width: '56%', pct: '100%', label: 'Cek Bersih Sertifikat BPN', done: true },
      { left: '18%', width: '60%', pct: '100%', label: 'Validasi PPh, BPHTB & AJB', done: true },
      { left: '38%', width: '58%', pct: '65%', label: 'Proses Balik Nama SHM', done: false }
    ]
  },
  kontrak: {
    title: 'Timeline — Kontrak & SKHW Waris',
    markerLeft: '36%',
    rows: [
      { left: '4%', width: '54%', pct: '100%', label: 'Telaah Klausul & Silsilah', done: true },
      { left: '22%', width: '56%', pct: '75%', label: 'Pembacaan Draf di Hadapan Saksi', done: false },
      { left: '46%', width: '50%', pct: '40%', label: 'Penerbitan Salinan Resmi', done: false }
    ]
  }
};

const TESTIMONIALS = [
  {
    company: 'PT Sinar Abadi Logistik',
    quote:
      '“Pengurusan Akta Pendirian anak usaha dan perubahan RUPS di Kantor Wijaya Notaris sangat rapi, transparan, dan selesai lebih cepat dari jadwal. Adanya Portal Klien memudahkan tim legal kami memantau progres SK Kemenkumham.”',
    author: 'Hendra Kusuma & Ratna Sari',
    role: 'Direktur Operasional, PT Sinar Abadi Logistik'
  },
  {
    company: 'Griya Mandiri Propertindo',
    quote:
      '“Seluruh transaksi AJB, pengecekan sertifikat ke BPN, hingga balik nama SHM klien perumahan kami selalu ditangani dengan teliti dan bebas kendala. Penjelasan pajak jual belinya sangat jelas.”',
    author: 'Ir. Bambang Prasetyo',
    role: 'Managing Partner, Griya Mandiri Propertindo'
  },
  {
    company: 'Klien Perorangan & Keluarga',
    quote:
      '“Kami dibantu mengurus Surat Keterangan Hak Waris (SKHW) dan APHB keluarga dengan suasana konsultasi yang menenangkan, netral, serta sistematis. Setiap tahapan terpantau jelas dari awal sampai selesai.”',
    author: 'dr. Nadia Kusumawati',
    role: 'Klien Layanan Waris & Pertanahan, Jakarta Selatan'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Progress Bar, Sticky Navbar & Active Menu Spy
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = navLinks ? Array.from(navLinks.querySelectorAll('a[href^="#"]')) : [];
  const sections = navItems
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollTop > 24);
    }

    // Active Section Spy
    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        currentId = '#' + sec.id;
      }
    });
    if (currentId) {
      navItems.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === currentId);
      });
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // 2. Sesuaikan Tombol Login bila sudah ada sesi aktif
  const navAuthBtn = document.getElementById('navAuthBtn');
  const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  if (navAuthBtn && currentUser) {
    const firstName = currentUser.name.split(' ')[0];
    navAuthBtn.href = 'dashboard.html';
    navAuthBtn.className = 'btn btn-primary btn-sm';
    navAuthBtn.textContent = `Portal (${firstName})`;
  }

  // 3. Scroll-Reveal Animations dengan IntersectionObserver
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el, idx) => {
    el.style.transitionDelay = `${(idx % 4) * 70}ms`;
    revealObserver.observe(el);
  });

  // 4. Animasi Counter Angka (4.800+, 1.230)
  const counters = document.querySelectorAll('.js-counter');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10) || 0;
        const duration = 1500;
        const startTime = performance.now();

        function tick(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          el.textContent = current.toLocaleString('id-ID');
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = target.toLocaleString('id-ID');
          }
        }

        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((c) => counterObserver.observe(c));

  // 5. Mouse Parallax pada Hero Floating Cards & 3D Tilt + Cursor Spotlight pada Kartu Bento
  const parallaxItems = document.querySelectorAll('[data-parallax]');
  window.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 1100) return;
    const cx = e.clientX - window.innerWidth / 2;
    const cy = e.clientY - window.innerHeight / 2;
    parallaxItems.forEach((item) => {
      const speed = parseFloat(item.dataset.parallax) || 0.02;
      item.style.transform = `translate(${cx * speed}px, ${cy * speed}px)`;
    });
  });

  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 992) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 6;
      const rotateX = (0.5 - (y / rect.height)) * 6;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // 6. Interactive Live Timeline Switcher
  const modeBtns = document.querySelectorAll('.timeline-mode-btn');
  const tlTitle = document.getElementById('timelineTitle');
  const tlMarker = document.getElementById('timelineMarker');

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const config = TIMELINE_DATA[btn.dataset.mode];
      if (!config) return;

      tlTitle.textContent = config.title;
      tlMarker.style.left = config.markerLeft;

      config.rows.forEach((r, i) => {
        const idx = i + 1;
        const rowEl = document.getElementById(`tlRow${idx}`);
        const pillEl = document.getElementById(`tlPill${idx}`);
        const pctEl = document.getElementById(`tlPct${idx}`);
        const labelEl = document.getElementById(`tlLabel${idx}`);

        if (rowEl && pillEl) {
          rowEl.style.paddingLeft = r.left;
          pillEl.style.width = r.width;
          pillEl.className = `timeline-pill ${r.done ? 'done' : 'progress'}`;
          pctEl.textContent = r.pct;
          labelEl.textContent = r.label;
        }
      });
    });
  });

  // 7. Filter Bento Layanan dengan Animasi Halus
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.bento-service-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      serviceCards.forEach((card, index) => {
        const match = filter === 'all' || card.dataset.category === filter;

        if (filter === 'all') {
          if (index === 0) card.classList.add('featured-tall');
          if (index === 1 || index === 2) card.classList.add('featured-wide');
          card.style.gridColumn = '';
        } else {
          card.classList.remove('featured-tall', 'featured-wide');
          card.style.gridColumn = window.innerWidth > 768 ? 'span 6' : 'span 12';
        }

        if (match) {
          card.style.display = 'flex';
          card.animate(
            [
              { opacity: 0, transform: 'scale(0.95) translateY(10px)' },
              { opacity: 1, transform: 'scale(1) translateY(0)' }
            ],
            { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 8. Clone Dual-Row Marquee Cards agar Loop Tanpa Putus
  ['marqueeRow1', 'marqueeRow2'].forEach((rowId) => {
    const track = document.getElementById(rowId);
    if (track) {
      track.innerHTML += track.innerHTML;
    }
  });

  // 9. Modal Detail Persyaratan Dokumen (Delegated untuk mendukung kartu Marquee)
  const modal = document.getElementById('reqModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalDesc = document.getElementById('modalDesc');
  const modalList = document.getElementById('modalList');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalConsultBtn = document.getElementById('modalConsultBtn');
  const serviceSelect = document.getElementById('consultService');

  document.body.addEventListener('click', (e) => {
    const trigger = e.target.closest('.open-req-modal');
    if (!trigger || !modal) return;

    const key = trigger.dataset.service;
    const data = SERVICE_REQUIREMENTS[key];
    if (!data) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalList.innerHTML = data.items.map((item) => `<li>${item}</li>`).join('');
    modal.classList.add('open');

    modalConsultBtn.onclick = () => {
      modal.classList.remove('open');
      if (serviceSelect) serviceSelect.value = data.title;
      document.getElementById('kontak').scrollIntoView({ behavior: 'smooth' });
    };
  });

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  // 10. Interactive Testimonial Carousel + Auto-Rotate
  const testiCompany = document.getElementById('testiCompany');
  const testiQuote = document.getElementById('testiQuote');
  const testiAuthor = document.getElementById('testiAuthor');
  const testiRole = document.getElementById('testiRole');
  const testiDots = document.querySelectorAll('.testi-dot');
  let activeTesti = 0;

  function showTestimonial(index) {
    activeTesti = index;
    testiDots.forEach((d, i) => d.classList.toggle('active', i === index));
    if (!testiQuote) return;

    testiQuote.classList.add('fade-out');
    setTimeout(() => {
      const item = TESTIMONIALS[index];
      testiCompany.innerHTML = `<span class="dot-blue"></span><span>${item.company}</span>`;
      testiQuote.textContent = item.quote;
      testiAuthor.textContent = item.author;
      testiRole.textContent = item.role;
      testiQuote.classList.remove('fade-out');
    }, 240);
  }

  testiDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showTestimonial(parseInt(dot.dataset.index, 10));
    });
  });

  let testiTimer = setInterval(() => {
    showTestimonial((activeTesti + 1) % TESTIMONIALS.length);
  }, 5500);

  const testiBox = document.querySelector('.testimonial-box');
  if (testiBox) {
    testiBox.addEventListener('mouseenter', () => clearInterval(testiTimer));
    testiBox.addEventListener('mouseleave', () => {
      testiTimer = setInterval(() => {
        showTestimonial((activeTesti + 1) % TESTIMONIALS.length);
      }, 5500);
    });
  }

  // 11. Accordion FAQ
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // 12. Formulir Pengajuan Janji Temu Konsultasi
  const consultForm = document.getElementById('consultForm');
  const consultAlert = document.getElementById('consultAlert');

  if (consultForm && currentUser) {
    const nameInput = document.getElementById('consultName');
    const emailInput = document.getElementById('consultEmail');
    const phoneInput = document.getElementById('consultPhone');
    if (nameInput && !nameInput.value) nameInput.value = currentUser.name;
    if (emailInput && !emailInput.value) emailInput.value = currentUser.email;
    if (phoneInput && !phoneInput.value && currentUser.phone) phoneInput.value = currentUser.phone;
  }

  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        name: document.getElementById('consultName').value.trim(),
        email: document.getElementById('consultEmail').value.trim(),
        phone: document.getElementById('consultPhone').value.trim(),
        service: document.getElementById('consultService').value,
        date: document.getElementById('consultDate').value,
        message: document.getElementById('consultMessage').value.trim()
      };

      const created = addAppointment(payload);
      consultAlert.className = 'alert alert-success show';
      consultAlert.innerHTML = `
        <strong>Jadwal Konsultasi Terkirim (${created.id})!</strong><br>
        Terima kasih, <strong>${payload.name}</strong>. Permohonan jadwal Anda telah tercatat dan dapat dipantau melalui <a href="login.html" style="text-decoration:underline;font-weight:700;">Portal Klien</a>.
      `;
      consultForm.reset();
    });
  }
});
