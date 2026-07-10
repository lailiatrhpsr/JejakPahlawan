// ===== ADMIN.JS — Shared logic for all admin dashboard pages =====

document.addEventListener('DOMContentLoaded', function () {
  guardAdmin();
  initAdminTopbar();
  initAdminSidebarToggle();
});

// ----- Auth guard -----
function guardAdmin() {
  if (!DATA.isAdmin) {
    window.location.href = '../auth/login.html';
  }
}

function doLogout() {
  logout();
  window.location.href = '../auth/login.html';
}

// ----- Topbar -----
function initAdminTopbar() {
  const nameEl = document.getElementById('adminName');
  if (nameEl && DATA.currentUser) nameEl.textContent = DATA.currentUser.nama || 'Admin';
}

// ----- Sidebar mobile toggle -----
function initAdminSidebarToggle() {
  const btn = document.querySelector('.admin-hamburger');
  const sidebar = document.getElementById('adminSidebar');
  if (!btn || !sidebar) return;

  // create reusable backdrop element for mobile sidebar
  let backdrop = document.querySelector('.admin-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'admin-backdrop';
    backdrop.addEventListener('click', () => {
      sidebar.classList.remove('open');
      document.body.classList.remove('no-scroll');
      backdrop.remove();
    });
  }

  const openSidebar = () => {
    sidebar.classList.add('open');
    document.body.classList.add('no-scroll');
    if (!document.body.contains(backdrop)) document.body.appendChild(backdrop);
  };
  const closeSidebar = () => {
    sidebar.classList.remove('open');
    document.body.classList.remove('no-scroll');
    if (document.body.contains(backdrop)) backdrop.remove();
  };

  btn.addEventListener('click', () => {
    if (sidebar.classList.contains('open')) closeSidebar();
    else openSidebar();
  });

  // close sidebar when Escape pressed
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSidebar(); });
}

// ----- Modal helpers (shared across kelola-* pages) -----
function openModalById(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}

// ----- Generic client-side pagination helper -----
function paginate(list, page, perPage) {
  const start = (page - 1) * perPage;
  const end = start + perPage;
  return {
    slice: list.slice(start, end),
    start,
    end,
    total: list.length,
    totalPages: Math.max(1, Math.ceil(list.length / perPage)),
  };
}

function renderPaginationControls(containerIdBtns, containerIdInfo, page, totalPages, totalItems, start, end, gotoFnName) {
  const info = document.getElementById(containerIdInfo);
  if (info) info.textContent = `Menampilkan ${Math.min(start + 1, totalItems)}–${Math.min(end, totalItems)} dari ${totalItems} hasil`;
  const btns = document.getElementById(containerIdBtns);
  if (btns) {
    btns.innerHTML = Array.from({ length: Math.min(totalPages, 7) }, (_, i) =>
      `<div class="pag-btn${i + 1 === page ? ' active' : ''}" onclick="${gotoFnName}(${i + 1})">${i + 1}</div>`
    ).join('');
  }
}

// ----- Dashboard chart bar renderer -----
function renderChartBars(containerId, values) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const maxV = Math.max(...values);
  el.innerHTML = values.map(v =>
    `<div class="chart-bar" style="height:${Math.round((v / maxV) * 100)}%;min-height:4px" title="${v}k"></div>`
  ).join('');
}

// ----- Confirm + delete helper -----
function confirmDelete(message, callback) {
  if (confirm(message || 'Hapus item ini?')) callback();
}