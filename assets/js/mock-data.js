// ===== MOCK DATA JEJAK PAHLAWAN =====

const DATA = {
  artikelList: [
    {id:1,judul:"Ratusan Siswa TK di Jombang Ziarah ke Makam Pahlawan, Tanamkan Patriotisme Sejak Dini",gambar:"artikel1.jpeg",tanggal:"Senin, 15 November 2025",penulis:"Admin Beda",status:"Published",views:1200,komentar:23,isi:["Dalam rangka memperingati Hari Pahlawan 2025, ratusan siswa taman kanak-kanak (TK) di Jombang mengikuti kegiatan ziarah dan tabur bunga di Taman Makam Pahlawan (TMP) Jombang pada Sabtu, 15 November 2025.","Total sekitar 250 anak dari TK Trisila 1, 3, dan 4, TK Pulo Asri, serta TK Pertiwi Kaliwungu turut ambil bagian dalam kegiatan ini.","Kasi Pemberdayaan Kelembagaan Sosial Dinas Sosial Jombang, Subagyo, menjelaskan bahwa pihaknya hanya memfasilitasi kegiatan positif ini.","\"Kami ingin menanamkan nilai-nilai luhur dan mengenalkan jejak perjuangan para pahlawan kepada generasi muda,\" lanjutnya.","Dengan pendampingan langsung para veteran, anak-anak diharapkan dapat mewarisi semangat juang para pahlawan yang telah berjasa bagi Indonesia."]},
    {id:2,judul:"Momen Hari Pahlawan, Ratusan Siswa TK Ziarah dan Tabur Bunga di TMP Jombang",gambar:"artikel2.jpeg",tanggal:"Sabtu, 15 November 2025",penulis:"Admin Andi",status:"Published",views:980,komentar:15,wpLink:"https://jejakpahlawandotblog.wordpress.com/2026/06/23/momen-hari-pahlawan-ratusan-siswa-tk-ziarah-dan-tabur-bunga-di-tmp-jombang-tanamkan-nilai-patriotisme/",isi:["Dalam rangka memperingati Hari Pahlawan, ratusan siswa dari berbagai taman kanak-kanak (TK) di Kabupaten Jombang menggelar kegiatan ziarah dan tabur bunga di TMP Jombang.","Kegiatan tersebut berlangsung di atas lahan seluas tiga hektar dengan diikuti sedikitnya lima lembaga TK.","Ia berharap kegiatan tersebut mampu menumbuhkan rasa cinta tanah air sejak dini."]},
    {id:3,judul:"Jajaran TNI AD dan TNI AU Ziarah ke Taman Makam Pahlawan dalam Rangkaian HUT ke-80 di Jombang",gambar:"artikel3.jpeg",tanggal:"Senin, 29 September 2025",penulis:"Admin Muji",status:"Published",views:1500,komentar:31,isi:["Suasana khidmat terasa di Taman Makam Pahlawan (TMP) pada Senin, 29 September 2025. Jajaran TNI Angkatan Darat dan TNI Angkatan Udara melaksanakan ziarah rombongan.","Upacara ziarah dipimpin oleh Dansatadar 222/Ploso, Letkol Lek Ridar Adi Juliatmono, yang bertindak sebagai Inspektur Upacara.","Ziarah di TMP Jombang ini merupakan salah satu bagian dari rangkaian peringatan HUT ke-80 TNI."]},
    {id:4,judul:"Harlah Kejaksaan RI ke-80, Kejari Jombang Tabur Bunga di Makam Pahlawan",gambar:"artikel4.jpeg",tanggal:"Jumat, 29 Agustus 2025",penulis:"Admin Beda",status:"Published",views:760,komentar:8,isi:["Kejaksaan Negeri (Kejari) Jombang dijadwalkan menggelar kegiatan ziarah di Taman Makam Pahlawan (TMP) Kabupaten Jombang pada Jumat, 29 Agustus 2025.","Ketua Panitia menyampaikan bahwa agenda ziarah ini memang selalu menjadi bentuk penghormatan atas pengorbanan para pahlawan.","\"Ziarah ini adalah cara kami mengenang jasa para pejuang bangsa,\" ujarnya."]},
    {id:5,judul:"Golkar Jombang Ziarah ke TMP",gambar:"artikel5.jpeg",tanggal:"20-10-2025",penulis:"Admin Muji",status:"Draft",views:0,komentar:0,isi:["Draft artikel tentang kunjungan Golkar ke TMP Jombang dalam rangka kegiatan partai."]},
  ],

  produkList: [
    {id:1,
      nama:"Kaos T-Shirt Pahlawan",
      gambar:"bajuhitam.png",
      gambarVarian: {
        "Hitam": "bajuhitam.png",
        "Krem": "bajucoksu.png",
        "Putih": "bajuputih.png",
        "Merah": "bajumerah.png"
      },
      harga:85000,
      hargaBeli:60000,
      stok:280,
      kategori:"T-Shirts",
      sku:"KTP-001",
      deskripsi:"Kaos cotton combed 30s bertema nasionalisme. Nyaman dan adem dipakai sehari-hari.",
      spesifikasi:["Model: Lengan pendek, unisex","Bahan: Cotton combed 30s","Warna: Hitam, Putih, Krem, Merah","Sablon: Screen printing berkualitas","Ukuran: S, M, L, XL (fit normal)"],
      warna:["Hitam","Krem","Putih","Merah"],
      ukuran:["S","M","L","XL","XXL"],
      rating:5,
      ulasan:21},
    {id:2,nama:"Buku Pahlawan",gambar:"buku.png",harga:130000,hargaBeli:80000,stok:13,kategori:"Buku",sku:"BPJ-001",deskripsi:"Buku biografi lengkap pahlawan nasional Jombang. 250 halaman hard cover.",spesifikasi:["Halaman: 250","Ukuran: A5","Cover: Hard cover laminasi doff"],warna:["Standar"],ukuran:[],rating:5,ulasan:8},
    {id:3,nama:"Totebag Pahlawan",gambar:"totebag.png",harga:45000,hargaBeli:25000,stok:45,kategori:"ToteBag",sku:"TBP-001",deskripsi:"Totebag kanvas bertema kepahlawanan. Kuat dan stylish.",spesifikasi:["Material: Canvas 12oz","Ukuran: 35x40cm","Tali: 60cm"],warna:["Navy","Krem"],ukuran:[],rating:4,ulasan:15},
    {id:4,nama:"Topi Komando",gambar:"topikomando.png",harga:35000,hargaBeli:20000,stok:35,kategori:"Topi",sku:"TKM-001",deskripsi:"Topi komando premium logo JEJAKPAHLAWAN.",spesifikasi:["Material: Ripstop nylon","Adjustable strap"],warna:["Army Green","Hitam"],ukuran:[],rating:4,ulasan:6},
    {id:5,nama:"Payung Besar",gambar:"payung.png",harga:90000,hargaBeli:55000,stok:10,kategori:"Payung",sku:"PYB-001",deskripsi:"Payung golf diameter besar dengan motif batik merah putih.",spesifikasi:["Diameter: 130cm","Rangka: Fiberglass"],warna:["Merah Putih"],ukuran:[],rating:4,ulasan:7},
    {id:6,nama:"Poster Pahlawan",gambar:"poster1.png",harga:15000,hargaBeli:6000,stok:150,kategori:"Pin",sku:"PST-001",deskripsi:"Poster artwork A3 pahlawan nasional.",spesifikasi:["Ukuran: A3","Kertas: Art paper 260gsm"],warna:["Standar"],ukuran:[],rating:5,ulasan:33},
    {id:7,
      nama:"Jam Dinding",
      gambar:"jamhitam.png",
      gambarVarian: {
        "Hitam": "jamhitam.png",
        "Merah Muda": "jampink.png",
        "Peach": "jampeach.png",
        "Merah": "jammerah.png"
      },
      harga:45000, 
      hargaBeli:28000, 
      stok:22, 
      kategori:"Pin", 
      sku:"JDG-001", 
      deskripsi:"Jam dinding desain TMP Jombang.", 
      spesifikasi:["Diameter: 25cm"], 
      warna:["Frame Hitam", "Frame Merah Muda", "Frame Peach", "Frame Merah"], 
      ukuran:[], 
      rating:5, 
      ulasan:19
    },
  ],

  pahlawanList: [
    {no:"0001",nama:"KH Bisri Syansuri",pangkat:"Tokoh Agama",kesatuan:"Nahdlatul Ulama",alamat:"Jombang",tgl:"20-10-1944",noMakam:"Tidak dimakamkan di TMP",asal:"Jombang",bio:"KH Bisri Syansuri adalah tokoh ulama dan pemimpin keagamaan yang berpengaruh di Jombang. Beliau dikenal sebagai sosok kharismatik yang memperjuangkan pendidikan dan nilai-nilai keislaman di masyarakat.",gambar:"kh-bisri-syansuri.png"},
    {no:"0002",nama:"KH Abdurrahman Wahid (Gus Dur)",pangkat:"Tokoh Agama",kesatuan:"Nahdlatul Ulama",alamat:"Jombang",tgl:"06-12-2009",noMakam:"Tidak dimakamkan di TMP",asal:"Jombang",bio:"KH Abdurrahman Wahid, yang akrab disapa Gus Dur, adalah tokoh nasional dan pemimpin NU yang dikenal luas karena gagasan moderasi, pluralisme, dan semangat kebangsaan.",gambar:"kh-abdurrahman-wahid.png"},
    {no:"0003",nama:"KH Abdul Wahid Hasyim",pangkat:"Tokoh Agama",kesatuan:"Nahdlatul Ulama",alamat:"Jombang",tgl:"01-01-1957",noMakam:"Tidak dimakamkan di TMP",asal:"Jombang",bio:"KH Abdul Wahid Hasyim merupakan tokoh ulama yang memiliki peran penting dalam pengembangan pendidikan dan dakwah di Jawa Timur, khususnya dalam memperkuat jaringan keagamaan masyarakat.",gambar:"kh-abdul-wahid-hasyim.png"},
    {no:"0004",nama:"KH Abdul Wahab Hasbullah",pangkat:"Tokoh Agama",kesatuan:"Nahdlatul Ulama",alamat:"Jombang",tgl:"24-04-1971",noMakam:"Tidak dimakamkan di TMP",asal:"Jombang",bio:"KH Abdul Wahab Hasbullah adalah tokoh kiai besar yang dikenal sebagai pelopor pendidikan pesantren dan penggerak keagamaan di Indonesia, terutama di wilayah Jombang.",gambar:"kh-abdul-wahab-hasbullah.png"},
    {no:"0005",nama:"KH Hasyim Asy'ari",pangkat:"Tokoh Agama",kesatuan:"Nahdlatul Ulama",alamat:"Jombang",tgl:"25-07-1947",noMakam:"Tidak dimakamkan di TMP",asal:"Jombang",bio:"KH Hasyim Asy'ari adalah pendiri Nahdlatul Ulama yang sangat berpengaruh dalam memperjuangkan keislaman, pendidikan, dan kemerdekaan bangsa Indonesia.",gambar:"kh-hasyim-asyari.png"},
    {no:"0006",nama:"Soedjadi",pangkat:"Prajurit",kesatuan:"Hisbullah",alamat:"Diwek",tgl:"01-02-1945",noMakam:"A-1",asal:"Diwek, Jombang",bio:"Soedjadi adalah seorang pejuang kemerdekaan yang berjuang bersama laskar Hisbullah melawan penjajah Belanda. Ia gugur pada tanggal 1 Februari 1945 dalam pertempuran mempertahankan wilayah Diwek, Jombang. Pengorbanannya menjadi inspirasi bagi generasi penerus bangsa yang tak pernah lekang oleh waktu.",gambar:"pahlawan.png"},
    {no:"0007",nama:"Samirah",pangkat:"Prajurit",kesatuan:"Hisbullah",alamat:"Diwek",tgl:"01-02-1945",noMakam:"A-2",asal:"Diwek, Jombang",bio:"Samirah merupakan salah satu pejuang perempuan yang bergabung dalam barisan Hisbullah. Keberaniannya menghadapi pasukan musuh menjadi catatan penting dalam sejarah perjuangan kemerdekaan di Jombang.",gambar:"perempuan.png"},
    {no:"0008",nama:"Nurawi",pangkat:"Prajurit",kesatuan:"Hisbullah",alamat:"Diwek",tgl:"01-02-1945",noMakam:"A-3",asal:"Diwek, Jombang",bio:"Nurawi adalah pejuang setia yang membela tanah air bersama rekan-rekannya di barisan Hisbullah. Ia rela mengorbankan jiwa dan raga demi kemerdekaan Indonesia dari cengkeraman penjajah.",gambar:"pahlawan.png"},
    {no:"0009",nama:"Dhudhori",pangkat:"Prajurit",kesatuan:"Hisbullah",alamat:"Diwek",tgl:"01-02-1945",noMakam:"A-4",asal:"Diwek, Jombang",bio:"Dhudhori tercatat sebagai salah satu pejuang muda yang gugur dalam usia muda demi membela kemerdekaan Indonesia.",gambar:"pahlawan.png"},
    {no:"0010",nama:"Djayusman",pangkat:"Prajurit",kesatuan:"Gipin",alamat:"Diwek",tgl:"01-02-1945",noMakam:"A-5",asal:"Diwek, Jombang",bio:"Djayusman adalah pejuang dari barisan Gipin. Keberaniannya dalam setiap pertempuran menjadi teladan bagi seluruh pejuang kemerdekaan.",gambar:"pahlawan.png"},
    {no:"0011",nama:"Kartono",pangkat:"Letnan",kesatuan:"Ps Tengkorak",alamat:"Diwek",tgl:"01-02-1945",noMakam:"A-6",asal:"Diwek, Jombang",bio:"Letnan Kartono memimpin pasukan Tengkorak dalam berbagai operasi militer melawan penjajah Belanda. Kepemimpinannya yang tegas menginspirasi seluruh pasukannya.",gambar:"pahlawan.png"},
    {no:"0012",nama:"Djin Soebroto",pangkat:"Prajurit",kesatuan:"Indonesia Saberoto",alamat:"Diwek",tgl:"01-02-1945",noMakam:"A-7",asal:"Diwek, Jombang",bio:"Djin Soebroto bergabung dalam barisan Indonesia Saberoto dan berjuang habis-habisan melawan tentara penjajah.",gambar:"pahlawan.png"},
    {no:"0013",nama:"Manjur",pangkat:"Prajurit",kesatuan:"Hisbullah",alamat:"Diwek",tgl:"01-02-1945",noMakam:"A-8",asal:"Diwek, Jombang",bio:"Manjur adalah pejuang gigih dari barisan Hisbullah. Dedikasi dan kesetiaannya terhadap bangsa terbukti hingga ia gugur di medan pertempuran.",gambar:"pahlawan.png"},
    {no:"0014",nama:"Nuri",pangkat:"Prajurit",kesatuan:"Hisbullah",alamat:"Diwek",tgl:"01-02-1945",noMakam:"A-9",asal:"Diwek, Jombang",bio:"Nuri merupakan pejuang perempuan yang ikut berjuang dalam barisan Hisbullah. Keikhlasannya menjadikannya sosok yang sangat dihormati.",gambar:"perempuan.png"},
    {no:"0015",nama:"Soejito",pangkat:"Prajurit",kesatuan:"TKR",alamat:"Mojoagung",tgl:"01-02-1945",noMakam:"A-10",asal:"Mojoagung, Jombang",bio:"Soejito adalah anggota TKR dari wilayah Mojoagung. Bergabung di usia muda, ia rela mengorbankan segalanya demi kemerdekaan.",gambar:"pahlawan.png"},
  ],

  penggunaList: [
    {id:1,namaDepan:"Beda",namaBelakang:"Aja",email:"bedaaja@gmail.com",role:"Admin",status:"Aktif",bergabung:"01-02-2024"},
    {id:2,namaDepan:"Andi",namaBelakang:"Saputra",email:"andi.saputra@gmail.com",role:"Admin",status:"Tidak Aktif",bergabung:"08-02-2024"},
    {id:3,namaDepan:"Lailia",namaBelakang:"Seger",email:"lailiaseger@gmail.com",role:"Pelanggan",status:"Aktif",bergabung:"20-02-2024"},
    {id:4,namaDepan:"Eko",namaBelakang:"Kurniawan",email:"eko.kurniawan@gmail.com",role:"Pelanggan",status:"Aktif",bergabung:"08-05-2024"},
    {id:5,namaDepan:"Putri",namaBelakang:"Indah",email:"putriindh@gmail.com",role:"Pelanggan",status:"Aktif",bergabung:"05-05-2024"},
  ],

  transaksiList: [
    {id:"ORD-2025-536",pelanggan:"Lailia Seger",email:"lailiaseger@gmail.com",tanggal:"10-10-2025 12:20 WIB",total:257000,statusBayar:"Lunas",statusPesanan:"Selesai",metodeBayar:"Transfer Bank BCA",kurir:"J&T Express",noResi:"JP1234567890",alamat:"Lailia Trihapsari (086785679803) — Jl. Paritan Sanggar No.4 RT/RW 08/10 Jombang, Kabupaten Jombang, Jawa Timur, Indonesia",items:[{nama:"Kaos T-Shirt Pahlawan",warna:"Putih",ukuran:"M",qty:1,harga:85000},{nama:"Kaos T-Shirt Pahlawan",warna:"Hitam",ukuran:"L",qty:2,harga:85000}],subtotal:255000,ongkir:2000,potongan:0},
    {id:"ORD-2025-663",pelanggan:"Eko Kurniawan",email:"eko.kurniawan@gmail.com",tanggal:"10-10-2025 15:30 WIB",total:160000,statusBayar:"Lunas",statusPesanan:"Dikirim",metodeBayar:"E-Wallet Gopay",kurir:"SiCepat",noResi:"SC9876543210",alamat:"Eko Kurniawan (081234567890) — Jl. Merdeka No.5, Jombang, Jawa Timur",items:[{nama:"Totebag Pahlawan",warna:"Navy",ukuran:"-",qty:1,harga:45000},{nama:"Buku Pahlawan",warna:"-",ukuran:"-",qty:1,harga:130000}],subtotal:175000,ongkir:5000,potongan:20000},
    {id:"ORD-2025-674",pelanggan:"Putri Indah",email:"putriindh@gmail.com",tanggal:"12-12-2025 12:20 WIB",total:76000,statusBayar:"Belum Dibayar",statusPesanan:"Menunggu",metodeBayar:"QRIS",kurir:"-",noResi:"-",alamat:"Putri Indah (089876543210) — Jl. Kusuma No.3, Jombang",items:[{nama:"Poster Pahlawan",warna:"Standar",ukuran:"-",qty:1,harga:15000},{nama:"Topi Komando",warna:"Army Green",ukuran:"-",qty:1,harga:35000},{nama:"Jam Dinding",warna:"Standar",ukuran:"-",qty:1,harga:45000}],subtotal:95000,ongkir:0,potongan:19000},
    {id:"ORD-2025-525",pelanggan:"Rina Marlina",email:"rina@gmail.com",tanggal:"11-11-2025 12:20 WIB",total:45000,statusBayar:"Lunas",statusPesanan:"Dikirim",metodeBayar:"COD",kurir:"Pos Indonesia",noResi:"PI1122334455",alamat:"Rina Marlina (082233445566) — Jl. Pahlawan No.10, Jombang",items:[{nama:"Totebag Pahlawan",warna:"Krem",ukuran:"-",qty:1,harga:45000}],subtotal:45000,ongkir:0,potongan:0},
    {id:"ORD-2025-982",pelanggan:"Reza Pratama",email:"reza@gmail.com",tanggal:"11-11-2025 14:40 WIB",total:88000,statusBayar:"Lunas",statusPesanan:"Dikirim",metodeBayar:"E-Wallet OVO",kurir:"JNE",noResi:"JNE5544332211",alamat:"Reza Pratama (087766554433) — Jl. Diponegoro No.7, Jombang",items:[{nama:"Kaos T-Shirt Pahlawan",warna:"Hitam",ukuran:"XL",qty:1,harga:85000}],subtotal:85000,ongkir:3000,potongan:0},
  ],

  keranjang: [
    {id:101,produkId:1,nama:"Kaos T-Shirt Pahlawan",warna:"Putih",ukuran:"M",harga:85000,qty:1,checked:true,gambar:"bajuputih.png"},
    {id:102,produkId:1,nama:"Kaos T-Shirt Pahlawan",warna:"Hitam",ukuran:"L",harga:85000,qty:2,checked:true,gambar:"bajuhitam.png"},
    {id:103,produkId:2,nama:"Buku Pahlawan",warna:"-",ukuran:"-",harga:130000,qty:1,checked:true,gambar:"buku.png"},
  ],

  currentUser: null,
  isLoggedIn: false,
  isAdmin: false,

  alamatUser: null,
};

// Auth helpers
function login(email, pass, asAdmin=false) {
  if (asAdmin) {
    DATA.currentUser = { nama: "Beda Aja", email: "bedaaja@gmail.com", role: "Admin" };
    DATA.isAdmin = true;
  } else {
    DATA.currentUser = { nama: "Lailia Seger", email: email, role: "Pelanggan" };
    DATA.isAdmin = false;
  }
  DATA.isLoggedIn = true;
  localStorage.setItem('jp_user', JSON.stringify(DATA.currentUser));
  localStorage.setItem('jp_loggedIn', '1');
  localStorage.setItem('jp_isAdmin', asAdmin ? '1' : '0');
}

function logout() {
  DATA.currentUser = null;
  DATA.isLoggedIn = false;
  DATA.isAdmin = false;
  localStorage.removeItem('jp_user');
  localStorage.removeItem('jp_loggedIn');
  localStorage.removeItem('jp_isAdmin');
}

function restoreSession() {
  if (localStorage.getItem('jp_loggedIn')) {
    DATA.isLoggedIn = true;
    DATA.currentUser = JSON.parse(localStorage.getItem('jp_user') || '{}');
    DATA.isAdmin = localStorage.getItem('jp_isAdmin') === '1';
  }
}

restoreSession();

// Toast
function showToast(msg, type='info') {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.className = 'toast show ' + type;
  t.textContent = msg;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2800);
}

// Nav active link
function setNavActive(id) {
  document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

// Format currency
function rupiah(n) { return 'Rp ' + Number(n).toLocaleString('id-ID'); }

// Cart count badge
function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  const total = DATA.keranjang.reduce((a, i) => a + i.qty, 0);
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}