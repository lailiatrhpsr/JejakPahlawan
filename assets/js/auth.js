// ===== AUTH.JS =====

function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  if (!email || !pass) { showToast('Mohon isi semua kolom.', 'error'); return; }
  const asAdmin = email.toLowerCase().includes('admin');
  login(email, pass, asAdmin);
  showToast('Berhasil masuk!', 'success');
  const base = getBase();
  setTimeout(() => {
    if (DATA.isAdmin) window.location.href = base + '../admin/dashboard.html';
    else window.location.href = base + '../index.html';
  }, 600);
}

function doRegister() {
  const nd = document.getElementById('regNamaDepan').value.trim();
  const nb = document.getElementById('regNamaBelakang').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass = document.getElementById('regPass').value;
  if (!nd || !nb || !email || !pass) { showToast('Mohon isi semua kolom.', 'error'); return; }
  const isAdmin = email.toLowerCase().includes('admin');
  login(email, pass, isAdmin);
  DATA.currentUser.nama = nd + ' ' + nb;
  localStorage.setItem('jp_user', JSON.stringify(DATA.currentUser));
  showToast('Akun berhasil dibuat!', 'success');
  const base = getBase();
  setTimeout(() => window.location.href = base + (isAdmin ? '../admin/dashboard.html' : '../index.html'), 600);
}

function requireLogin() {
  if (!DATA.isLoggedIn) {
    window.location.href = getBase() + '../auth/login.html';
    return false;
  }
  return true;
}

function requireAdmin() {
  if (!DATA.isAdmin) {
    window.location.href = getBase() + '../auth/login.html';
    return false;
  }
  return true;
}