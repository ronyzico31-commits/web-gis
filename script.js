// =====================================================
// Peta Sekolah Kluwut - Web GIS dengan Leaflet.js
// Isi file:
//   1. Data: kategori, sekolah (Point), jalan (Line), desa (Polygon)
//   2. Membuat peta dan peta dasar
//   3. Polygon dan polyline
//   4. Marker dan popup
//   5. Memilih sekolah dan mengisi panel informasi
//   6. Radius 1 km
//   7. Daftar, pencarian, dan filter
// =====================================================


// ---------- 1. DATA ----------

// Kategori jenjang. "kelas" adalah nama class warna di style.css.
const KATEGORI = {
  TK:  { nama: "TK",          kelas: "tk" },
  SD:  { nama: "SD",          kelas: "sd" },
  SMP: { nama: "SMP/MTs",     kelas: "smp" },
  SMA: { nama: "SMA/SMK",     kelas: "sma" }
};

// Data titik (Point). posisi = [latitude, longitude].
// siswa dan npsn boleh null kalau datanya tidak tersedia.
// label dan geser tidak wajib, hanya untuk tampilan marker.
const SEKOLAH = [
  { nama: "SDN 1 Kluwut", kategori: "SD", posisi: [-8.115612, 112.508518],
    alamat: "Jl. Desa Kluwut, Kluwut, Kec. Wonosari",
    deskripsi: "Sekolah dasar negeri di Kluwut bagian selatan, dekat Masjid Al-Hidayah.",
    siswa: 104, npsn: "20518679" },
  { nama: "SDN 2 Kluwut", kategori: "SD", posisi: [-8.098799, 112.503158],
    alamat: "Jl. Raya Gunung Kawi No. 267, Ngrejo, Kluwut, Kec. Wonosari",
    deskripsi: "Sekolah dasar negeri di Dusun Ngrejo, di tepi jalan utama.",
    siswa: 141, npsn: "20518493", geser: 15 },
  { nama: "SDN 3 Kluwut", kategori: "SD", posisi: [-8.119763, 112.501241],
    alamat: "Mulyosari, Kluwut, Kec. Wonosari",
    deskripsi: "Sekolah dasar negeri di Mulyosari, Kluwut bagian barat daya.",
    siswa: 30, npsn: "20518557" },
  { nama: "TK Dharma Wanita Persatuan 02 Kluwut", kategori: "TK", posisi: [-8.100197, 112.502958],
    alamat: "Ngrejo, Kluwut, Kec. Wonosari",
    deskripsi: "Taman kanak-kanak di Dusun Ngrejo, berdekatan dengan SDN 2 Kluwut.",
    siswa: null, npsn: null, geser: -15 },
  { nama: "SDN 2 Plandi", kategori: "SD", posisi: [-8.113717, 112.512914],
    alamat: "Jl. Juanda No. 16, Plandi, Kec. Wonosari",
    deskripsi: "Sekolah dasar negeri di Desa Plandi, dekat batas timur Desa Kluwut.",
    siswa: null, npsn: null },
  { nama: "SDN 1 Ngadirejo", kategori: "SD", posisi: [-8.128609, 112.516087],
    alamat: "Jl. Raya Ngadirejo No. 133, Ngadirejo, Kec. Kromengan",
    deskripsi: "Sekolah dasar negeri di Desa Ngadirejo, dekat SMPN 1 Kromengan.",
    siswa: 176, npsn: "20517196", geser: 15 },
  { nama: "SMPN 1 Kromengan", kategori: "SMP", posisi: [-8.127325, 112.515950],
    alamat: "Jl. Keramat, Ngadirejo, Kec. Kromengan",
    deskripsi: "Sekolah menengah pertama negeri di sebelah tenggara Desa Kluwut.",
    siswa: 562, npsn: "20517474", geser: -15 },
  { nama: "MTs Miftahul Huda Kromengan", kategori: "SMP", label: "MTs", posisi: [-8.133169, 112.498597],
    alamat: "Jl. Raya Krajan, Kromengan, Kec. Kromengan",
    deskripsi: "Madrasah tsanawiyah (setingkat SMP), satu lokasi dengan MA Miftahul Huda.",
    siswa: null, npsn: null },
  { nama: "SMA PGRI 1 Kromengan", kategori: "SMA", posisi: [-8.128238, 112.491175],
    alamat: "Jl. Dr. Soetomo No. 1, Kromengan, Kec. Kromengan",
    deskripsi: "Sekolah menengah atas swasta, satu lokasi dengan SMP PGRI 1 Kromengan.",
    siswa: 55, npsn: "20517819" },
  { nama: "SMK PGRI Kromengan", kategori: "SMA", label: "SMK", posisi: [-8.142961, 112.525249],
    alamat: "Jl. Kalibiru No. 20, Slorok, Kec. Kromengan",
    deskripsi: "Sekolah menengah kejuruan swasta di Desa Slorok.",
    siswa: 130, npsn: "20549522" }
];

// Data garis (Line): jalan utama yang melewati Desa Kluwut
const JALAN_UTAMA = [
  [-8.07516, 112.49990], [-8.07628, 112.50017], [-8.07668, 112.50033], [-8.07681, 112.50049],
  [-8.07735, 112.50084], [-8.07812, 112.50162], [-8.07924, 112.50176], [-8.07983, 112.50192],
  [-8.08023, 112.50189], [-8.08029, 112.50195], [-8.08119, 112.50184], [-8.08304, 112.50187],
  [-8.08322, 112.50200], [-8.08496, 112.50189], [-8.08616, 112.50192], [-8.09215, 112.50260],
  [-8.09348, 112.50268], [-8.09784, 112.50324], [-8.09824, 112.50324], [-8.09832, 112.50316],
  [-8.09890, 112.50316], [-8.09898, 112.50324], [-8.09989, 112.50330], [-8.10024, 112.50340],
  [-8.10184, 112.50351], [-8.10240, 112.50346], [-8.10395, 112.50349], [-8.10513, 112.50359],
  [-8.10596, 112.50376], [-8.10654, 112.50376], [-8.10791, 112.50354], [-8.10865, 112.50354],
  [-8.11159, 112.50419], [-8.11253, 112.50462], [-8.11266, 112.50462], [-8.11392, 112.50529],
  [-8.11450, 112.50613], [-8.11456, 112.50651], [-8.11469, 112.50667], [-8.11480, 112.50670],
  [-8.11480, 112.50680], [-8.11536, 112.50699], [-8.11571, 112.50726], [-8.11571, 112.50751],
  [-8.11549, 112.50805], [-8.11530, 112.50834], [-8.11528, 112.50856], [-8.11536, 112.50869],
  [-8.11557, 112.50883], [-8.11573, 112.50885], [-8.11589, 112.50904], [-8.11597, 112.51026],
  [-8.11595, 112.51252], [-8.11656, 112.51255], [-8.11768, 112.51242], [-8.12075, 112.51247],
  [-8.12201, 112.51255], [-8.12377, 112.51298], [-8.12468, 112.51328], [-8.12650, 112.51350],
  [-8.12791, 112.51355], [-8.12799, 112.51360], [-8.12821, 112.51487], [-8.12866, 112.51654]
];

// Data area (Polygon): batas Desa Kluwut yang sudah disederhanakan
const BATAS_DESA = [
  [-8.08467, 112.50191], [-8.08491, 112.50305], [-8.08550, 112.50300], [-8.08541, 112.50369],
  [-8.08598, 112.50374], [-8.08661, 112.50447], [-8.08794, 112.50419], [-8.08836, 112.50360],
  [-8.08928, 112.50390], [-8.09012, 112.50375], [-8.09147, 112.50388], [-8.09301, 112.50451],
  [-8.09344, 112.50450], [-8.09555, 112.50553], [-8.09598, 112.50623], [-8.09642, 112.50795],
  [-8.09624, 112.50866], [-8.09674, 112.50918], [-8.09689, 112.50965], [-8.09751, 112.51016],
  [-8.09850, 112.50941], [-8.09913, 112.50950], [-8.09980, 112.50924], [-8.10148, 112.50905],
  [-8.10256, 112.50912], [-8.10327, 112.50939], [-8.10353, 112.51126], [-8.10491, 112.51102],
  [-8.10744, 112.51021], [-8.10773, 112.51058], [-8.10833, 112.51080], [-8.10951, 112.51036],
  [-8.11030, 112.51118], [-8.11053, 112.51118], [-8.11105, 112.51167], [-8.11189, 112.51196],
  [-8.11284, 112.51273], [-8.11650, 112.51255], [-8.11647, 112.51234], [-8.11735, 112.51226],
  [-8.12018, 112.51233], [-8.12142, 112.51219], [-8.12202, 112.51225], [-8.12232, 112.51240],
  [-8.12241, 112.51267], [-8.12414, 112.51313], [-8.12517, 112.51035], [-8.12658, 112.50998],
  [-8.12665, 112.50984], [-8.12621, 112.50867], [-8.12625, 112.50804], [-8.12565, 112.50739],
  [-8.12546, 112.50630], [-8.12499, 112.50605], [-8.12465, 112.50607], [-8.12411, 112.50642],
  [-8.12389, 112.50632], [-8.12376, 112.50602], [-8.12332, 112.50594], [-8.12226, 112.50628],
  [-8.12170, 112.50672], [-8.12130, 112.50670], [-8.12126, 112.50513], [-8.12049, 112.50499],
  [-8.11937, 112.50522], [-8.11936, 112.50495], [-8.11959, 112.50493], [-8.11973, 112.50426],
  [-8.11959, 112.50396], [-8.12092, 112.50363], [-8.12096, 112.50302], [-8.12140, 112.50270],
  [-8.12236, 112.50368], [-8.12366, 112.50348], [-8.12387, 112.50401], [-8.12420, 112.50408],
  [-8.12463, 112.50383], [-8.12549, 112.50375], [-8.12562, 112.50321], [-8.12582, 112.50307],
  [-8.12617, 112.50311], [-8.12625, 112.50337], [-8.12669, 112.50324], [-8.12634, 112.50150],
  [-8.12738, 112.50108], [-8.12682, 112.49982], [-8.12685, 112.49893], [-8.12647, 112.49888],
  [-8.12597, 112.49851], [-8.12404, 112.49841], [-8.12394, 112.49859], [-8.12303, 112.49866],
  [-8.12261, 112.49858], [-8.12168, 112.49796], [-8.11919, 112.49805], [-8.11846, 112.49883],
  [-8.11657, 112.49939], [-8.11642, 112.50011], [-8.11671, 112.50138], [-8.11688, 112.50139],
  [-8.11696, 112.50220], [-8.11612, 112.50235], [-8.11565, 112.50277], [-8.11453, 112.50295],
  [-8.11393, 112.50214], [-8.11284, 112.50262], [-8.11248, 112.50259], [-8.11163, 112.50210],
  [-8.11040, 112.50175], [-8.10996, 112.50123], [-8.10954, 112.50121], [-8.10904, 112.50146],
  [-8.10846, 112.50120], [-8.10805, 112.50153], [-8.10685, 112.50184], [-8.10613, 112.50072],
  [-8.10591, 112.49981], [-8.10555, 112.49978], [-8.10480, 112.50024], [-8.10429, 112.50026],
  [-8.10411, 112.50003], [-8.10406, 112.49939], [-8.10388, 112.49925], [-8.10183, 112.50016],
  [-8.10084, 112.49923], [-8.10017, 112.50002], [-8.09968, 112.50021], [-8.09923, 112.49952],
  [-8.09878, 112.49932], [-8.09837, 112.49878], [-8.09837, 112.49776], [-8.09814, 112.49753],
  [-8.09748, 112.49733], [-8.09706, 112.49666], [-8.09682, 112.49685], [-8.09655, 112.49751],
  [-8.09537, 112.49694], [-8.09388, 112.49679], [-8.09219, 112.49694], [-8.09197, 112.49973],
  [-8.09221, 112.50109], [-8.09208, 112.50254], [-8.08625, 112.50190]
];

const LUAS_DESA = "4,49";   // km2, dihitung dengan QGIS
const RADIUS = 1000;        // meter


// ---------- 2. MEMBUAT PETA DAN PETA DASAR ----------

const map = L.map("map", { zoomControl: false });
L.control.zoom({ position: "topright", zoomInTitle: "Perbesar", zoomOutTitle: "Perkecil" }).addTo(map);
L.control.scale({ imperial: false }).addTo(map);

const petaJalan = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  referrerPolicy: "strict-origin-when-cross-origin",
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const petaSatelit = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
  maxZoom: 18,
  attribution: "Citra &copy; Esri dan penyedia datanya"
});

// Tampilkan pesan kalau gambar peta gagal dimuat, sembunyikan kalau berhasil
const pesanPeta = document.getElementById("pesan-peta");
[petaJalan, petaSatelit].forEach(function (peta) {
  peta.on("tileerror", function () { pesanPeta.hidden = false; });
  peta.on("tileload", function () { pesanPeta.hidden = true; });
});


// ---------- 3. POLYGON DAN POLYLINE ----------

const areaDesa = L.polygon(BATAS_DESA, {
  color: "#1b7f4b", weight: 3, fillColor: "#1b7f4b", fillOpacity: 0.12
}).addTo(map);
areaDesa.bindPopup(
  "<h3>Desa Kluwut</h3><p class='popup-kategori'>Area (Polygon)</p>" +
  "<p>Kecamatan Wonosari, Kabupaten Malang. Luas sekitar " + LUAS_DESA + " km².</p>"
);

// Panjang garis = jumlah jarak antartitik yang berurutan
function hitungPanjang(titik) {
  let total = 0;
  for (let i = 1; i < titik.length; i++) {
    total += map.distance(titik[i - 1], titik[i]);
  }
  return total;
}

const garisJalan = L.polyline(JALAN_UTAMA, { color: "#7a3e9d", weight: 5, opacity: 0.85 }).addTo(map);
garisJalan.bindPopup(
  "<h3>Jalan utama Wonosari–Ngadirejo</h3><p class='popup-kategori'>Garis (Polyline)</p>" +
  "<p>Melewati Desa Kluwut. Panjang yang digambar sekitar " + formatJarak(hitungPanjang(JALAN_UTAMA)) + ".</p>"
);

function formatJarak(meter) {
  if (meter < 1000) return Math.round(meter) + " m";
  return (meter / 1000).toFixed(1).replace(".", ",") + " km";
}


// ---------- 4. MARKER DAN POPUP ----------

const lapisanSekolah = L.layerGroup().addTo(map);

// Lencana berwarna berisi singkatan jenjang, misalnya SD atau SMP
function buatLencana(s, gaya) {
  return "<span class='lencana " + KATEGORI[s.kategori].kelas + "' style='" + (gaya || "") + "'>" +
    (s.label || s.kategori) + "</span>";
}

// geser = pergeseran label ke kiri (-) atau kanan (+) dalam piksel,
// dipakai supaya marker yang berdekatan tidak saling menutupi.
function buatIkon(s) {
  return L.divIcon({
    className: "marker-sekolah",
    html: buatLencana(s, "left:" + (s.geser || 0) + "px"),
    iconSize: [44, 37],
    iconAnchor: [22, 37],     // ujung bawah marker tepat di titik lokasi
    popupAnchor: [0, -34]
  });
}

function isiPopup(s) {
  return "<h3>" + s.nama + "</h3>" +
    "<p class='popup-kategori'>Kategori: " + KATEGORI[s.kategori].nama + "</p>" +
    "<p>" + s.alamat + "</p>" +
    "<p>" + s.deskripsi + "</p>" +
    (s.siswa ? "<p>Jumlah siswa: " + s.siswa + "</p>" : "");
}

SEKOLAH.forEach(function (s) {
  s.marker = L.marker(s.posisi, { icon: buatIkon(s), title: s.nama, riseOnHover: true });
  s.marker.bindPopup(isiPopup(s), {
    maxWidth: 270,
    autoPanPaddingTopLeft: [10, 54],      // beri ruang untuk tombol di pojok peta
    autoPanPaddingBottomRight: [58, 10]
  });
  s.marker.on("click", function () { tampilkanInfo(s); });
  s.marker.addTo(lapisanSekolah);
});

// Tombol pengatur layer
L.control.layers(
  { "Peta jalan": petaJalan, "Satelit": petaSatelit },
  { "Sekolah": lapisanSekolah, "Jalan utama": garisJalan, "Batas Desa Kluwut": areaDesa },
  { position: "topright", collapsed: window.innerWidth <= 800 }
).addTo(map);

// Tombol untuk kembali ke tampilan awal
function lihatSemua() {
  const semuaTitik = SEKOLAH.map(function (s) { return s.posisi; });
  map.fitBounds(areaDesa.getBounds().extend(L.latLngBounds(semuaTitik)), { padding: [24, 24] });
}

const tombolSemua = L.control({ position: "topleft" });
tombolSemua.onAdd = function () {
  const wadah = L.DomUtil.create("div", "leaflet-bar");
  const tombol = L.DomUtil.create("button", "tombol-semua", wadah);
  tombol.type = "button";
  tombol.textContent = "Lihat semua";
  L.DomEvent.disableClickPropagation(wadah);
  L.DomEvent.on(tombol, "click", lihatSemua);
  return wadah;
};
tombolSemua.addTo(map);
lihatSemua();


// ---------- 5. MEMILIH SEKOLAH DAN PANEL INFORMASI ----------

const panelInfo = document.getElementById("info-lokasi");
let sekolahTerpilih = null;

function tampilkanInfo(s) {
  sekolahTerpilih = s;
  hapusRadius();

  panelInfo.innerHTML =
    "<div class='info-judul'>" +
      buatLencana(s) +
      "<h2>" + s.nama + "</h2>" +
    "</div>" +
    "<p class='deskripsi'>" + s.deskripsi + "</p>" +
    "<dl class='rincian'>" +
      "<dt>Kategori</dt><dd>" + KATEGORI[s.kategori].nama + "</dd>" +
      "<dt>Alamat</dt><dd>" + s.alamat + "</dd>" +
      (s.siswa ? "<dt>Siswa</dt><dd>" + s.siswa + " orang</dd>" : "") +
      (s.npsn ? "<dt>NPSN</dt><dd>" + s.npsn + "</dd>" : "") +
      "<dt>Koordinat</dt><dd>" + s.posisi[0] + ", " + s.posisi[1] + "</dd>" +
    "</dl>" +
    "<button type='button' class='tombol-radius' id='tombol-radius'>Cari sekolah lain dalam 1 km</button>" +
    "<p class='hasil-radius' id='hasil-radius'></p>";

  document.getElementById("tombol-radius").addEventListener("click", function () { tampilkanRadius(s); });
  document.querySelector(".panel").scrollTop = 0;
  tandaiDaftar();
}

// Dipanggil saat sekolah dipilih dari daftar
function pilihDariDaftar(s) {
  if (!map.hasLayer(lapisanSekolah)) lapisanSekolah.addTo(map);
  tampilkanInfo(s);
  map.closePopup();
  // Buka popup setelah peta selesai bergeser, supaya popup tidak terpotong
  map.once("moveend", function () { s.marker.openPopup(); });
  map.setView(s.posisi, 16);
}


// ---------- 6. RADIUS 1 KM ----------

let lingkaran = null;

function hapusRadius() {
  if (lingkaran) lingkaran.remove();
  lingkaran = null;
}

function tampilkanRadius(s) {
  hapusRadius();
  map.closePopup();
  lingkaran = L.circle(s.posisi, {
    radius: RADIUS, color: "#b36b00", weight: 2, dashArray: "6 6", fillColor: "#f2a900", fillOpacity: 0.15
  }).addTo(map);
  map.fitBounds(lingkaran.getBounds());

  // Hitung jarak garis lurus ke semua sekolah lain, ambil yang <= 1 km
  const terdekat = SEKOLAH
    .filter(function (lain) { return lain !== s; })
    .map(function (lain) { return { nama: lain.nama, jarak: map.distance(s.posisi, lain.posisi) }; })
    .filter(function (lain) { return lain.jarak <= RADIUS; })
    .sort(function (a, b) { return a.jarak - b.jarak; });

  document.getElementById("hasil-radius").textContent = terdekat.length === 0
    ? "Tidak ada sekolah lain di peta ini dalam radius 1 km."
    : "Dalam radius 1 km ada " + terdekat.length + " sekolah: " +
      terdekat.map(function (t) { return t.nama + " (" + formatJarak(t.jarak) + ")"; }).join(", ") + ".";
}


// ---------- 7. DAFTAR, PENCARIAN, DAN FILTER ----------

const daftar = document.getElementById("daftar");
const inputCari = document.getElementById("input-cari");
const wadahFilter = document.getElementById("filter");
let kategoriAktif = "semua";

// Buat satu tombol filter untuk tiap kategori
function buatTombolFilter(kode, teks) {
  const tombol = document.createElement("button");
  tombol.type = "button";
  tombol.textContent = teks;
  tombol.setAttribute("aria-pressed", kode === kategoriAktif);
  tombol.addEventListener("click", function () {
    kategoriAktif = kode;
    wadahFilter.querySelectorAll("button").forEach(function (b) {
      b.setAttribute("aria-pressed", b === tombol);
    });
    perbaruiDaftar();
  });
  wadahFilter.appendChild(tombol);
}
buatTombolFilter("semua", "Semua");
Object.keys(KATEGORI).forEach(function (kode) { buatTombolFilter(kode, KATEGORI[kode].nama); });

// Tampilkan hanya sekolah yang cocok, baik di daftar maupun di peta
function perbaruiDaftar() {
  const kata = inputCari.value.trim().toLowerCase();
  const hasil = SEKOLAH.filter(function (s) {
    const cocokKategori = kategoriAktif === "semua" || s.kategori === kategoriAktif;
    const cocokKata = (s.nama + " " + s.alamat).toLowerCase().includes(kata);
    return cocokKategori && cocokKata;
  });

  daftar.innerHTML = "";
  SEKOLAH.forEach(function (s) {
    if (hasil.includes(s)) lapisanSekolah.addLayer(s.marker);
    else lapisanSekolah.removeLayer(s.marker);
  });

  hasil.forEach(function (s) {
    const li = document.createElement("li");
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.innerHTML =
      buatLencana(s) +
      "<span><strong>" + s.nama + "</strong><small>" + s.alamat + "</small></span>";
    tombol.addEventListener("click", function () { pilihDariDaftar(s); });
    s.tombol = tombol;
    li.appendChild(tombol);
    daftar.appendChild(li);
  });

  if (hasil.length === 0) {
    daftar.innerHTML = "<li class='daftar-kosong'>Tidak ada sekolah yang cocok. Coba kata lain atau pilih Semua.</li>";
  }
  document.getElementById("judul-daftar").textContent = "Daftar sekolah (" + hasil.length + ")";
  tandaiDaftar();
}

// Beri tanda pada sekolah yang sedang dipilih
function tandaiDaftar() {
  SEKOLAH.forEach(function (s) {
    if (s.tombol) s.tombol.setAttribute("aria-current", s === sekolahTerpilih);
    const ikon = s.marker.getElement();
    if (ikon) ikon.classList.toggle("terpilih", s === sekolahTerpilih);
  });
}

inputCari.addEventListener("input", perbaruiDaftar);
perbaruiDaftar();
