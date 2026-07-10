// ===== CART.JS =====

let cartQty = 1;

function addToCart(produkId, nama, warna, ukuran, harga) {
  if (!requireLogin()) return;
  const produk = DATA.produkList.find(p => p.id === produkId);
  const gambar = produk ? (produk.gambarVarian && warna && produk.gambarVarian[warna] ? produk.gambarVarian[warna] : produk.gambar) : null;
  const existing = DATA.keranjang.find(i => i.produkId === produkId && i.warna === warna && i.ukuran === ukuran);
  if (existing) existing.qty += cartQty;
  else DATA.keranjang.push({ id: Date.now(), produkId, nama, warna, ukuran, harga, qty: cartQty, checked: true, gambar });
  updateCartBadge();
  showToast('Berhasil ditambahkan ke keranjang!', 'success');
}

function removeFromCart(id) {
  DATA.keranjang = DATA.keranjang.filter(i => i.id !== id);
  updateCartBadge();
  if (typeof renderKeranjang === 'function') renderKeranjang();
}

function updateCartQty(id, delta) {
  const item = DATA.keranjang.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  updateCartBadge();
  if (typeof renderKeranjang === 'function') renderKeranjang();
}

function getCartTotal() {
  return DATA.keranjang.filter(i => i.checked).reduce((a, i) => a + i.harga * i.qty, 0);
}

function getCartSubtotal() { return getCartTotal(); }
const ONGKIR = 2000;

function getCartItemImage(item) {
  if (item.gambar) return item.gambar;
  const produk = DATA.produkList.find(p => p.id === item.produkId);
  if (produk) {
    if (produk.gambarVarian && item.warna && produk.gambarVarian[item.warna]) return produk.gambarVarian[item.warna];
    if (produk.gambar) return produk.gambar;
  }
  return 'poster1.png';
}

function hitungTotal() {
  const sub = getCartSubtotal();
  return sub > 0 ? sub + ONGKIR : 0;
}

function renderKeranjang() {
  const tbody = document.getElementById('keranjangBody');
  if (!tbody) return;
  if (DATA.keranjang.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="keranjang-empty-state"><div class="empty-cart-card">Keranjang kamu masih kosong. Pilih produk favorit untuk melanjutkan belanja.</div></td></tr>`;
  } else {
    tbody.innerHTML = DATA.keranjang.map(item => `
      <tr class="keranjang-item-row">
        <td data-label="Pilih" class="keranjang-select-cell"><input type="checkbox" ${item.checked ? 'checked' : ''} onchange="toggleCheck(${item.id}, this.checked)"></td>
        <td data-label="Produk" class="keranjang-product-cell">
          <div class="keranjang-product-meta">
            <div class="keranjang-item-img">
              <img src="../../assets/img/produk/${getCartItemImage(item)}" alt="${item.nama}" />
            </div>
            <div class="keranjang-product-info">
              <div class="keranjang-product-title">${item.nama}</div>
              <div class="keranjang-product-variant">Warna: ${item.warna}, Ukuran: ${item.ukuran||'-'}</div>
            </div>
          </div>
        </td>
        <td data-label="Harga" class="keranjang-price-cell">${rupiah(item.harga)}</td>
        <td data-label="Kuantitas" class="keranjang-qty-cell">
          <div class="keranjang-qty">
            <button onclick="updateCartQty(${item.id},-1)">−</button>
            <span>${item.qty}</span>
            <button onclick="updateCartQty(${item.id},1)">+</button>
          </div>
        </td>
        <td data-label="Total" class="keranjang-total-cell">${rupiah(item.harga * item.qty)}</td>
        <td data-label="Aksi" class="keranjang-action-cell"><button class="delete-btn" onclick="removeFromCart(${item.id})">${svgTrash()}</button></td>
      </tr>`).join('');
  }
  updateRingkasan();
}

function toggleCheck(id, val) {
  const item = DATA.keranjang.find(i => i.id === id);
  if (item) item.checked = val;
  updateRingkasan();
}

function updateRingkasan() {
  const sub = getCartSubtotal();
  const total = hitungTotal();
  const subEl = document.getElementById('subtotalProduk');
  const totalEl = document.getElementById('grandTotal');
  const ongkirEl = document.getElementById('biayaOngkir');
  if (subEl) subEl.textContent = rupiah(sub);
  if (totalEl) totalEl.textContent = rupiah(total);
  if (ongkirEl) ongkirEl.textContent = sub > 0 ? rupiah(ONGKIR) : rupiah(0);
}

function svgShirt() {
  return `<svg viewBox="0 0 24 24" style="width:24px;height:24px;fill:var(--navy);opacity:0.25"><path d="M16 2v2l-1 1-3-2-3 2-1-1V2L5 4v4l2-1v13h10V7l2 1V4z"/></svg>`;
}
function svgTrash() {
  return `<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>`;
}