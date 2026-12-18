
// Mengambil data laporan dari LocalStorage
let dataLaporan = JSON.parse(
    localStorage.getItem("laporanBarang")
) || [];

// Mengambil elemen dashboard
const totalLaporan = document.getElementById("totalLaporan");
const barangHilang = document.getElementById("barangHilang");
const barangDitemukan = document.getElementById("barangDitemukan");

// Menghitung jumlah laporan
const jumlahTotal = dataLaporan.length;

const jumlahHilang = dataLaporan.filter(function(laporan) {
    return laporan.status === "Hilang";
}).length;

const jumlahDitemukan = dataLaporan.filter(function(laporan) {
    return laporan.status === "Ditemukan";
}).length;

// Menampilkan hasil perhitungan
totalLaporan.textContent = jumlahTotal;
barangHilang.textContent = jumlahHilang;
barangDitemukan.textContent = jumlahDitemukan;

// Menampilkan tahun otomatis pada footer
const tahun = document.getElementById("tahun");
if (tahun) {
    tahun.textContent = new Date().getFullYear();
}

// Menampilkan laporan terbaru (maksimal 4)
const laporanTerbaru = document.getElementById("laporanTerbaru");
const laporanKosong = document.getElementById("laporanKosong");

if (laporanTerbaru && dataLaporan.length > 0) {
    if (laporanKosong) {
        laporanKosong.remove();
    }

    dataLaporan
        .slice(-4)
        .reverse()
        .forEach(function(data) {
            const status = data.status === "Ditemukan" ? "ditemukan" : "hilang";
            const item = document.createElement("div");
            item.classList.add("recent-item");

            const dot = document.createElement("span");
            dot.classList.add("recent-dot", status);
            dot.textContent = (data.nama || "?").trim().charAt(0).toUpperCase();

            const info = document.createElement("div");
            info.classList.add("recent-info");

            const nama = document.createElement("strong");
            nama.textContent = data.nama || "-";

            const detail = document.createElement("small");
            detail.textContent = (data.lokasi || "-") + " • " + (data.tanggal || "-");

            info.append(nama, detail);

            const badge = document.createElement("span");
            badge.classList.add("recent-badge", status);
            badge.textContent = data.status === "Ditemukan" ? "Ditemukan" : "Hilang";

            item.append(dot, info, badge);
            laporanTerbaru.appendChild(item);
        });
}
