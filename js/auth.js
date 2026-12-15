/* ==========================================================================
   MODUL AUTENTIKASI & PENYIMPANAN DATA (localStorage)
   Kantor Notaris & PPAT Pratama Wijaya, S.H., M.Kn.
   ========================================================================== */

const STORAGE_KEYS = {
  USERS: 'notaris_users_v1',
  SESSION: 'notaris_session_v1',
  DEEDS: 'notaris_deeds_v1',
  APPOINTMENTS: 'notaris_appointments_v1'
};

// Inisialisasi akun bawaan (Admin & Klien) serta contoh berkas akta
function initDefaultData() {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const defaultUsers = [
      {
        id: 'USR-001',
        name: 'Pratama Wijaya, S.H., M.Kn.',
        email: 'admin@notariswijaya.id',
        password: 'admin123',
        phone: '0812-8899-7766',
        role: 'admin'
      },
      {
        id: 'USR-002',
        name: 'Budi Santoso',
        email: 'klien@email.com',
        password: 'klien123',
        phone: '0813-2233-4455',
        role: 'klien'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(defaultUsers));
  }

  if (!localStorage.getItem(STORAGE_KEYS.DEEDS)) {
    const defaultDeeds = [
      {
        noReg: 'AKT-2026-014',
        clientName: 'Budi Santoso',
        clientEmail: 'klien@email.com',
        service: 'Pendirian PT (Perseroan Terbatas)',
        date: '2026-12-05',
        status: 'Sedang Diproses',
        notes: 'Menunggu pengesahan SK Kemenkumham AHU Online'
      },
      {
        noReg: 'PPAT-2026-089',
        clientName: 'Budi Santoso',
        clientEmail: 'klien@email.com',
        service: 'Akta Jual Beli (AJB) & Balik Nama SHM',
        date: '2026-11-22',
        status: 'Selesai',
        notes: 'Salinan Akta & Sertifikat siap diambil di kantor'
      },
      {
        noReg: 'AKT-2026-019',
        clientName: 'PT Sinar Abadi Logistik',
        clientEmail: 'legal@sinarabadi.co.id',
        service: 'Akta Perubahan Anggaran Dasar (RUPS)',
        date: '2026-12-12',
        status: 'Verifikasi Berkas',
        notes: 'Kelengkapan NPWP Pengurus baru sedang diverifikasi'
      },
      {
        noReg: 'LEG-2026-102',
        clientName: 'Siti Rahmawati',
        clientEmail: 'siti.rahma@gmail.com',
        service: 'Legalisasi Perjanjian Sewa Ruko',
        date: '2026-12-14',
        status: 'Selesai',
        notes: 'Telah ditandatangani di hadapan Notaris'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.DEEDS, JSON.stringify(defaultDeeds));
  }

  if (!localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) {
    const defaultAppointments = [
      {
        id: 'JNJ-101',
        name: 'Budi Santoso',
        email: 'klien@email.com',
        phone: '0813-2233-4455',
        service: 'Konsultasi AJB & Pajak Jual Beli Tanah',
        date: '2026-12-18',
        message: 'Mohon jadwal pagi sekitar pukul 10.00 WIB.',
        status: 'Terjadwal'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(defaultAppointments));
  }
}

// Ambil sesi user yang sedang login
function getCurrentUser() {
  const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
  return raw ? JSON.parse(raw) : null;
}

// Proses Login
function loginUser(email, password) {
  initDefaultData();
  const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  const cleanEmail = email.trim().toLowerCase();

  const found = users.find(
    (u) => u.email.toLowerCase() === cleanEmail && u.password === password
  );

  if (!found) {
    return {
      ok: false,
      message: 'Email atau kata sandi tidak sesuai. Silakan periksa kembali.'
    };
  }

  const sessionData = {
    id: found.id,
    name: found.name,
    email: found.email,
    phone: found.phone,
    role: found.role,
    loginAt: new Date().toISOString()
  };

  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionData));
  return { ok: true, user: sessionData };
}

// Proses Registrasi Akun Klien Baru
function registerUser({ name, email, phone, password }) {
  initDefaultData();
  const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  const cleanEmail = email.trim().toLowerCase();

  if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
    return {
      ok: false,
      message: 'Email tersebut sudah terdaftar. Silakan masuk menggunakan akun Anda.'
    };
  }

  const newUser = {
    id: 'USR-' + String(users.length + 1).padStart(3, '0'),
    name: name.trim(),
    email: cleanEmail,
    phone: phone.trim(),
    password: password,
    role: 'klien'
  };

  users.push(newUser);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

  // Otomatis login setelah daftar
  const sessionData = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    phone: newUser.phone,
    role: newUser.role,
    loginAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionData));

  return { ok: true, user: sessionData };
}

// Proses Logout
function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  window.location.href = 'login.html';
}

// Ambil & Simpan Data Berkas Akta
function getDeeds() {
  initDefaultData();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.DEEDS) || '[]');
}

function saveDeeds(deeds) {
  localStorage.setItem(STORAGE_KEYS.DEEDS, JSON.stringify(deeds));
}

// Ambil & Simpan Data Janji Temu Konsultasi
function getAppointments() {
  initDefaultData();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS) || '[]');
}

function addAppointment(item) {
  const list = getAppointments();
  const newItem = {
    id: 'JNJ-' + (101 + list.length),
    ...item,
    status: 'Menunggu Konfirmasi'
  };
  list.unshift(newItem);
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(list));
  return newItem;
}

// Jalankan inisialisasi saat file dimuat
initDefaultData();
