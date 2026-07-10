let page = 1;
const perPage = 12;
let filtered = [...DATA.pahlawanList];
let currentView = 'grid';

function getImageSrc(p) {
  if (!p.gambar) return '../../assets/img/pahlawan/pahlawan-placeholder.svg';
  return p.gambar.startsWith('http') ? p.gambar : `../../assets/img/pahlawan/${p.gambar}`;
}

function getBioPreview(p) {
  const words = (p.bio || '').split(' ');
  return words.length > 20 ? `${words.slice(0, 20).join(' ')}…` : (p.bio || '');
}

function getMakamLabel(p) {
  return p.noMakam === 'Tidak dimakamkan di TMP' ? 'Tidak dimakamkan di TMP' : `Makam ${p.noMakam}`;
}

// Warna gradient unik per inisial pahlawan
const gradients = [
  ['#1A2744','#2E4480'], ['#6B1414','#A52020'], ['#1A5C3A','#2E8B57'],
  ['#4A1A6B','#7B2FBE'], ['#1A4A6B','#1E7AB8'], ['#6B4A1A','#B8822E'],
];
function getGradient(name) {
  const idx = name.charCodeAt(0) % gradients.length;
  return gradients[idx];
}

function filterP() {
  const q = document.getElementById('srch').value.toLowerCase();
  const fP = document.getElementById('filterPangkat').value;
  filtered = DATA.pahlawanList.filter(p => {
    const matchQ = !q || p.nama.toLowerCase().includes(q) || p.kesatuan.toLowerCase().includes(q) || p.pangkat.toLowerCase().includes(q);
    const matchP = !fP || p.pangkat === fP;
    return matchQ && matchP;
  });
  page = 1;
  render();
}

function setView(v) {
  currentView = v;
  document.getElementById('cardView').style.display = v === 'grid' ? 'grid' : 'none';
  document.getElementById('listView').style.display = v === 'list' ? 'flex' : 'none';
  document.getElementById('btnGrid').classList.toggle('active', v === 'grid');
  document.getElementById('btnList').classList.toggle('active', v === 'list');
  render();
}

function render() {
  const start = (page - 1) * perPage;
  const end = start + perPage;
  const slice = filtered.slice(start, end);

  document.getElementById('resultCount').innerHTML =
    `Menampilkan <strong>${Math.min(start+1, filtered.length)}–${Math.min(end, filtered.length)}</strong> dari <strong>${filtered.length}</strong> pahlawan`;

  if (currentView === 'grid') {
    document.getElementById('cardView').innerHTML = slice.length
      ? slice.map(p => {
          const [c1, c2] = getGradient(p.nama);
          return `
          <a href="detail.html?no=${p.no}" class="pahlawan-card">
            <div class="pahlawan-card-header" style="background: linear-gradient(135deg, ${c1} 0%, ${c2} 100%)">
              <div class="pahlawan-card-no">${p.no}</div>
              <div class="pahlawan-avatar">
                <img src="${getImageSrc(p)}" alt="${p.nama}">
              </div>
            </div>
            <div class="pahlawan-card-body">
              <div class="pahlawan-card-name">${p.nama}</div>
              <div class="pahlawan-card-badges">
                <span class="ph-badge ph-badge-pangkat">
                  <svg viewBox="0 0 24 24" style="width:10px;height:10px;fill:var(--crimson)"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                  ${p.pangkat}
                </span>
                <span class="ph-badge ph-badge-kesatuan">${p.kesatuan}</span>
              </div>
              <div class="pahlawan-card-preview">${getBioPreview(p)}</div>
              <div class="pahlawan-card-info">
                <div class="ph-info-row">
                  <svg viewBox="0 0 24 24"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>
                  Gugur ${p.tgl}
                </div>
                <div class="ph-info-row">
                  <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                  ${p.asal}
                </div>
              </div>
              <div class="pahlawan-card-footer">
                <span class="makam-tag">
                  <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/></svg>
                  ${getMakamLabel(p)}
                </span>
                <span class="lihat-link">
                  Lihat Biodata
                  <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
                </span>
              </div>
            </div>
          </a>`;
        }).join('')
      : `<div class="empty-state-ph">
           <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
           <h3>Pahlawan tidak ditemukan</h3>
           <p>Coba dengan kata kunci yang berbeda</p>
         </div>`;
  } else {
    document.getElementById('listView').innerHTML = slice.length
      ? slice.map(p => {
          const [c1, c2] = getGradient(p.nama);
          return `
          <a href="detail.html?no=${p.no}" class="pahlawan-list-item">
            <div class="list-avatar" style="background: linear-gradient(135deg, ${c1}, ${c2})">
              <img src="${getImageSrc(p)}" alt="${p.nama}">
            </div>
            <div class="list-info">
              <div class="list-name">${p.nama}</div>
              <div class="list-bio">${getBioPreview(p)}</div>
              <div class="list-meta">
                <span class="list-meta-item">
                  <svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                  ${p.pangkat}
                </span>
                <span class="list-meta-item">
                  <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/></svg>
                  ${p.kesatuan}
                </span>
                <span class="list-meta-item">
                  <svg viewBox="0 0 24 24"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>
                  ${p.tgl}
                </span>
              </div>
            </div>
            <div class="list-right">
              <span class="list-makam">${getMakamLabel(p)}</span>
              <div class="list-arrow">
                <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
              </div>
            </div>
          </a>`;
        }).join('')
      : `<div class="empty-state-ph" style="width:100%;text-align:center;padding:3rem">
           <p style="color:var(--text-muted)">Pahlawan tidak ditemukan.</p>
         </div>`;
  }

  const total = Math.ceil(filtered.length / perPage);
  document.getElementById('pagInfo').textContent = `Halaman ${page} dari ${total}`;
  document.getElementById('btnPrev').classList.toggle('disabled', page <= 1);
  document.getElementById('btnNext').classList.toggle('disabled', page >= total);

  let btns = '';
  const range = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= page - 2 && i <= page + 2)) range.push(i);
  }
  let prev = null;
  range.forEach(i => {
    if (prev && i - prev > 1) btns += `<span style="display:flex;align-items:center;color:var(--text-muted);font-size:13px;padding:0 2px">…</span>`;
    btns += `<div class="ph-pag-btn${i === page ? ' active' : ''}" onclick="goP(${i})">${i}</div>`;
    prev = i;
  });
  document.getElementById('pagBtns').innerHTML = btns;
}

function goP(n) { page = n; render(); window.scrollTo({top:0,behavior:'smooth'}); }
function prevP() { if (page > 1) { page--; render(); window.scrollTo({top:0,behavior:'smooth'}); } }
function nextP() { if (page < Math.ceil(filtered.length / perPage)) { page++; render(); window.scrollTo({top:0,behavior:'smooth'}); } }

render();
