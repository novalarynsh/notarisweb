/* ==========================================================================
   LOGIKA PORTAL KLIEN & PANEL ADMIN NOTARIS (dashboard.html)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const user = getCurrentUser();

  // Proteksi halaman: jika belum login, arahkan ke login.html
  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  const isAdmin = user.role === 'admin';

  // Tampilkan informasi profil user di header
  document.getElementById('userNameDisplay').textContent = user.name;
  document.getElementById('userRoleBadge').textContent = isAdmin ? 'Admin / Notaris' : 'Klien Terdaftar';
  document.getElementById('userAvatarInitial').textContent = user.name.charAt(0).toUpperCase();
  document.getElementById('welcomeHeading').textContent = `Selamat Datang, ${user.name}`;
  document.getElementById('welcomeSub').textContent = isAdmin
    ? 'Kelola berkas pengurusan akta klien dan daftar permohonan jadwal konsultasi.'
    : 'Pantau perkembangan pengurusan akta, dokumen pertanahan, dan jadwal konsultasi Anda.';

  // Sesuaikan tombol aksi utama (Admin: Tambah Berkas Akta | Klien: Buat Janji Konsultasi)
  const primaryActionBtn = document.getElementById('primaryActionBtn');
  primaryActionBtn.textContent = isAdmin ? '+ Tambah Berkas Akta Baru' : '+ Ajukan Konsultasi Baru';

  // Tombol Logout
  document.getElementById('logoutBtn').addEventListener('click', () => {
    logoutUser();
  });

  const searchInput = document.getElementById('searchDeedInput');
  const statusFilter = document.getElementById('statusDeedFilter');

  function getStatusBadgeClass(status) {
    if (status === 'Selesai') return 'badge-selesai';
    if (status === 'Sedang Diproses') return 'badge-proses';
    return 'badge-verifikasi';
  }

  // Render Statistik, Tabel Berkas Akta & Tabel Jadwal Konsultasi
  function renderPortal() {
    const allDeeds = getDeeds();
    const allAppointments = getAppointments();

    // Filter berkas berdasarkan role (Admin melihat semua, Klien melihat miliknya)
    const visibleDeeds = isAdmin
      ? allDeeds
      : allDeeds.filter((d) => d.clientEmail.toLowerCase() === user.email.toLowerCase());

    const visibleAppointments = isAdmin
      ? allAppointments
      : allAppointments.filter((a) => a.email.toLowerCase() === user.email.toLowerCase());

    // Update Kartu Statistik
    document.getElementById('statTotal').textContent = visibleDeeds.length;
    document.getElementById('statProcess').textContent = visibleDeeds.filter(
      (d) => d.status !== 'Selesai'
    ).length;
    document.getElementById('statDone').textContent = visibleDeeds.filter(
      (d) => d.status === 'Selesai'
    ).length;
    document.getElementById('statAppointments').textContent = visibleAppointments.length;

    // Filter pencarian & dropdown status
    const keyword = searchInput.value.trim().toLowerCase();
    const selectedStatus = statusFilter.value;

    const filteredDeeds = visibleDeeds.filter((d) => {
      const matchKeyword =
        d.noReg.toLowerCase().includes(keyword) ||
        d.clientName.toLowerCase().includes(keyword) ||
        d.service.toLowerCase().includes(keyword);
      const matchStatus = selectedStatus === 'all' || d.status === selectedStatus;
      return matchKeyword && matchStatus;
    });

    // Render Tabel Berkas Akta
    const tbody = document.getElementById('deedsTableBody');
    const actionColHeader = document.getElementById('actionColHeader');
    actionColHeader.style.display = isAdmin ? 'table-cell' : 'none';

    if (filteredDeeds.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="${isAdmin ? 6 : 5}" style="text-align:center;padding:2rem;color:#6b7280;">
            Belum ada berkas pengurusan akta yang sesuai pencarian.
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = filteredDeeds
        .map(
          (d) => `
        <tr>
          <td><strong>${d.noReg}</strong><br><span style="font-size:0.78rem;color:#6b7280;">${d.date}</span></td>
          <td><strong>${d.clientName}</strong><br><span style="font-size:0.78rem;color:#6b7280;">${d.clientEmail}</span></td>
          <td>${d.service}</td>
          <td><span class="badge-status ${getStatusBadgeClass(d.status)}">${d.status}</span></td>
          <td style="font-size:0.85rem;color:#4b5563;">${d.notes}</td>
          ${
            isAdmin
              ? `<td>
                  <select class="form-control status-changer" data-reg="${d.noReg}" style="padding:0.35rem 0.6rem;font-size:0.82rem;">
                    <option value="Verifikasi Berkas" ${d.status === 'Verifikasi Berkas' ? 'selected' : ''}>Verifikasi Berkas</option>
                    <option value="Sedang Diproses" ${d.status === 'Sedang Diproses' ? 'selected' : ''}>Sedang Diproses</option>
                    <option value="Selesai" ${d.status === 'Selesai' ? 'selected' : ''}>Selesai</option>
                  </select>
                </td>`
              : ''
          }
        </tr>
      `
        )
        .join('');
    }

    // Event ubah status berkas (khusus Admin)
    if (isAdmin) {
      document.querySelectorAll('.status-changer').forEach((sel) => {
        sel.addEventListener('change', (e) => {
          const reg = e.target.dataset.reg;
          const newStatus = e.target.value;
          const updated = getDeeds().map((item) => {
            if (item.noReg === reg) {
              return {
                ...item,
                status: newStatus,
                notes:
                  newStatus === 'Selesai'
                    ? 'Salinan akta resmi selesai dan siap diambil.'
                    : item.notes
              };
            }
            return item;
          });
          saveDeeds(updated);
          renderPortal();
        });
      });
    }

    // Render Tabel Janji Temu Konsultasi
    const apptBody = document.getElementById('appointmentsTableBody');
    if (visibleAppointments.length === 0) {
      apptBody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align:center;padding:1.75rem;color:#6b7280;">
            Belum ada jadwal janji temu konsultasi.
          </td>
        </tr>
      `;
    } else {
      apptBody.innerHTML = visibleAppointments
        .map(
          (a) => `
        <tr>
          <td><strong>${a.id}</strong></td>
          <td><strong>${a.name}</strong><br><span style="font-size:0.78rem;color:#6b7280;">${a.phone}</span></td>
          <td>${a.service}</td>
          <td>${a.date}</td>
          <td><span class="badge-status badge-proses">${a.status}</span></td>
        </tr>
      `
        )
        .join('');
    }
  }

  searchInput.addEventListener('input', renderPortal);
  statusFilter.addEventListener('change', renderPortal);

  // Modal Tambah Berkas (Admin) / Ajukan Konsultasi (Klien)
  const portalModal = document.getElementById('portalModal');
  const closePortalModal = document.getElementById('closePortalModal');
  const adminFormWrap = document.getElementById('adminDeedFormWrap');
  const clientFormWrap = document.getElementById('clientApptFormWrap');
  const portalModalTitle = document.getElementById('portalModalTitle');

  primaryActionBtn.addEventListener('click', () => {
    if (isAdmin) {
      portalModalTitle.textContent = 'Tambah Berkas Pengurusan Akta Baru';
      adminFormWrap.style.display = 'block';
      clientFormWrap.style.display = 'none';
    } else {
      portalModalTitle.textContent = 'Ajukan Jadwal Konsultasi Notaris';
      adminFormWrap.style.display = 'none';
      clientFormWrap.style.display = 'block';
    }
    portalModal.classList.add('open');
  });

  closePortalModal.addEventListener('click', () => portalModal.classList.remove('open'));
  portalModal.addEventListener('click', (e) => {
    if (e.target === portalModal) portalModal.classList.remove('open');
  });

  // Submit Tambah Berkas Baru (Admin)
  document.getElementById('addDeedForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const deeds = getDeeds();
    const newDeed = {
      noReg: 'AKT-2026-' + String(deeds.length + 25).padStart(3, '0'),
      clientName: document.getElementById('deedClientName').value.trim(),
      clientEmail: document.getElementById('deedClientEmail').value.trim(),
      service: document.getElementById('deedService').value,
      date: new Date().toISOString().slice(0, 10),
      status: 'Verifikasi Berkas',
      notes: document.getElementById('deedNotes').value.trim() || 'Dokumen awal telah diterima'
    };
    deeds.unshift(newDeed);
    saveDeeds(deeds);
    e.target.reset();
    portalModal.classList.remove('open');
    renderPortal();
  });

  // Submit Jadwal Konsultasi Baru (Klien)
  document.getElementById('addClientApptForm').addEventListener('submit', (e) => {
    e.preventDefault();
    addAppointment({
      name: user.name,
      email: user.email,
      phone: user.phone || '-',
      service: document.getElementById('clientApptService').value,
      date: document.getElementById('clientApptDate').value,
      message: document.getElementById('clientApptNotes').value.trim()
    });
    e.target.reset();
    portalModal.classList.remove('open');
    renderPortal();
  });

  renderPortal();
});
