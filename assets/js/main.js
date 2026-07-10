// ===== MAIN.JS — Navbar, Footer, Shared UI =====

document.addEventListener('DOMContentLoaded', function() {
  injectNavbar();
  injectFooter();
  initNavbar();
});

function getBase() {
  // determine relative path depth
  const path = window.location.pathname;
  const depth = (path.match(/\//g) || []).length - 1;
  let base = '';
  for (let i = 0; i < depth; i++) base += '../';
  return base;
}

function injectNavbar() {
  if (document.getElementById('navInjected')) return;
  const base = getBase();
  const nav = document.createElement('div');
  nav.id = 'navInjected';
  nav.innerHTML = `
  <nav>
    <div class="nav-inner">
      <a class="nav-logo" href="${base}index.html">
        <div class="nav-logo-icon">
          <img src="${base}assets/img/logo-dll/logo.png" alt="Logo">
        </div>
        <span class="nav-brand">JEJAK<span>PAHLAWAN</span></span>
      </a>
      <div class="nav-links">
        <a class="nav-link" href="${base}index.html">Beranda</a>
        <a class="nav-link" href="${base}user/pahlawan/daftar.html">Daftar Pahlawan</a>
        <a class="nav-link" href="${base}user/artikel/arsip.html">Artikel</a>
        <a class="nav-link" href="${base}user/produk/katalog.html">Produk</a>
      </div>
      <div class="nav-actions">
        <button class="nav-btn" id="searchToggle" title="Cari">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </button>
        <button class="nav-btn" id="cartBtn" title="Keranjang" onclick="window.location.href='${base}user/transaksi/keranjang.html'" style="display:none">
          <svg viewBox="0 0 24 24"><path d="M11 9h2V6h3V4h-3V1h-2v3H8v2h3v3zm-4 9c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zm-8.9-5h7.45c.75 0 1.41-.41 1.75-1.03l3.86-7.01L19.42 4l-3.87 7H8.53L4.27 2H1v2h2l3.6 8.59-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7l1.1-2z"/></svg>
          <span class="cart-badge" id="cartBadge"></span>
        </button>
        <button class="nav-btn" id="profilBtn" title="Profil">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
        </button>
        <button class="hamburger" id="hamburger">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
        </button>
      </div>
    </div>
    <div class="search-overlay" id="searchOverlay">
      <input type="text" placeholder="Cari pahlawan, artikel, produk..." id="searchInput">
    </div>
  </nav>
  <div class="mobile-menu" id="mobileMenu">
    <a href="${base}index.html">Beranda</a>
    <a href="${base}user/pahlawan/daftar.html">Daftar Pahlawan</a>
    <a href="${base}user/artikel/arsip.html">Artikel</a>
    <a href="${base}user/produk/katalog.html">Produk</a>
  </div>`;
  document.body.insertBefore(nav, document.body.firstChild);
}

function injectFooter() {
  if (document.getElementById('footerInjected')) return;
  const base = getBase();
  const footer = document.createElement('footer');
  footer.id = 'footerInjected';
  footer.innerHTML = `
    <div class="footer-inner">
      <div>
        <div class="footer-brand">JEJAK<span>PAHLAWAN</span></div>
        <p class="footer-desc">Platform informasi dan penghormatan para pahlawan nasional di Kabupaten Jombang, Jawa Timur.</p>
      </div>
      <div class="footer-col">
        <h4>Navigasi</h4>
        <ul>
          <li><a href="${base}index.html">Beranda</a></li>
          <li><a href="${base}user/pahlawan/daftar.html">Daftar Pahlawan</a></li>
          <li><a href="${base}user/artikel/arsip.html">Artikel</a></li>
          <li><a href="${base}user/produk/katalog.html">Produk</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Kontak</h4>
        <ul>
          <li><a>WhatsApp: 0853-4030-3015</a></li>
          <li><a>admin@tmpjombang.com</a></li>
          <li><a>Jl. Kusuma Bangsa, Pulo Lor, Jombang</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">© 2025 Jejak Pahlawan — Taman Makam Pahlawan Kabupaten Jombang</div>`;
  document.body.appendChild(footer);
}

function initNavbar() {
  // Hamburger
  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobileMenu');
  if (ham && mob) ham.addEventListener('click', () => mob.classList.toggle('open'));

  // Search toggle
  const st = document.getElementById('searchToggle');
  const so = document.getElementById('searchOverlay');
  const si = document.getElementById('searchInput');
  if (st && so) {
    st.addEventListener('click', () => {
      so.classList.toggle('open');
      if (so.classList.contains('open') && si) si.focus();
    });
    if (si) si.addEventListener('keydown', e => {
      if (e.key === 'Enter' && si.value.trim()) {
        showToast('Mencari: ' + si.value.trim());
        so.classList.remove('open');
      }
    });
  }

  // Profile / cart
  const pb = document.getElementById('profilBtn');
  if (pb) pb.addEventListener('click', () => {
    const base = getBase();
    if (DATA.isLoggedIn) window.location.href = base + 'user/profil.html';
    else window.location.href = base + 'auth/login.html';
  });

  // Show cart if logged in
  const cb = document.getElementById('cartBtn');
  if (cb && DATA.isLoggedIn) cb.style.display = 'flex';

  // Cart badge
  updateCartBadge();

  // Active nav
  const path = window.location.pathname;
  document.querySelectorAll('.nav-link').forEach(a => {
    if (a.href && path.endsWith(new URL(a.href, window.location.href).pathname.split('/').pop())) {
      a.classList.add('active');
    }
  });
}