
// menyesuaikan wakktu
function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return { text: "Selamat Pagi", icon: "🌤️" };
  if (hour >= 12 && hour < 15) return { text: "Selamat Siang", icon: "☀️" };
  if (hour >= 15 && hour < 19) return { text: "Selamat Sore", icon: "🌇" };
  return { text: "Selamat Malam", icon: "🌙" };
}

// Ambil nama user
function getNamaUser() {
  return sessionStorage.getItem("namaUser") || "Pengguna";
}

// cek login
function cekLogin() {
  const sudahLogin = sessionStorage.getItem("sudahLogin");
  if (!sudahLogin) {
    window.location.href = "index.html";
  }
}

// format mata uang
function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(angka);
}

// format tanggal
function formatTanggal(str) {
  const d = new Date(str);
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
}

// memberi peringatan
function showAlert(containerId, message, type = "danger") {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `
    <div class="alert alert-${type}">
      <span>${type === "danger" ? "⚠️" : type === "success" ? "✅" : "ℹ️"}</span>
      <span>${message}</span>
    </div>`;
  setTimeout(() => { container.innerHTML = ""; }, 4000);
}

// navbar ( bagian atas web)
function renderNavbar(activePage) {
  const nama = getNamaUser();
  const initial = nama.charAt(0).toUpperCase();
  const pages = {
    dashboard: "dashboard.html",
    stok: "stok.html",
    tracking: "tracking.html",
    histori: "dashboard.html#histori"
  };

  const navHTML = `
    <nav class="navbar">
      <a href="dashboard.html" class="navbar-brand">
        🎓 <span>SITTA</span>
      </a>
      <ul class="navbar-nav">
        <li class="nav-item">
          <a href="stok.html" class="nav-link ${activePage === 'stok' ? 'active' : ''}">
            📦 Informasi Bahan Ajar
          </a>
        </li>
        <li class="nav-item">
          <a href="tracking.html" class="nav-link ${activePage === 'tracking' ? 'active' : ''}">
            🚚 Tracking Pengiriman
          </a>
        </li>
        <li class="nav-item">
          <span class="nav-link">
            📊 Laporan <span class="arrow">▾</span>
          </span>
          <div class="dropdown-menu">
            <a href="dashboard.html#monitoring" class="dropdown-item">📈 Monitoring Progress DO Bahan Ajar</a>
            <a href="dashboard.html#rekap" class="dropdown-item">📋 Rekap Bahan Ajar</a>
          </div>
        </li>
        <li class="nav-item">
          <a href="dashboard.html#histori" class="nav-link">
            🗂️ Histori Transaksi Bahan Ajar
          </a>
        </li>
      </ul>
      <div class="navbar-right">
        <div class="navbar-user">
          <div class="avatar">${initial}</div>
          <span>${nama}</span>
        </div>
        <button class="btn btn-outline btn-sm" onclick="logout()" style="color:white;border-color:rgba(255,255,255,0.4);">
          Keluar
        </button>
      </div>
    </nav>
  `;
  const placeholder = document.getElementById("navbar-placeholder");
  if (placeholder) placeholder.outerHTML = navHTML;
  else document.body.insertAdjacentHTML("afterbegin", navHTML);
}

// membuat fungsi log out akun
function logout() {
  sessionStorage.clear();
  window.location.href = "index.html";
}

// update waktu
function startClock(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;
  function tick() {
    const now = new Date();
    el.textContent = now.toLocaleTimeString("id-ID") + " · " +
      now.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }
  tick();
  setInterval(tick, 1000);
}
