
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
