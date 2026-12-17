
// Menampilkan tahun secara otomatis
const tahunSekarang = new Date().getFullYear();

document.getElementById("tahun").textContent = tahunSekarang;


// Mengambil elemen form
const formLaporan = document.getElementById("formLaporan");

// Mengambil daftar laporan
const daftarLaporan = document.getElementById("daftarLaporan");

// Menambahkan laporan baru
formLaporan.addEventListener("submit", function(event) {

    // Mencegah halaman melakukan reload
    event.preventDefault();

    // Mengambil nilai input
    const nama = document.getElementById("namaBarang").value.trim();
    const status = document.getElementById("statusBarang").value;
    const lokasi = document.getElementById("lokasiBarang").value.trim();

    // Membuat kartu laporan
    const kartu = document.createElement("div");
    kartu.classList.add("report-card");

    // Membuat judul barang
    const judul = document.createElement("h3");
    judul.textContent = nama;

    // Membuat informasi status
    const infoStatus = document.createElement("p");
    infoStatus.textContent = "Status: Barang " + status;

    // Membuat informasi lokasi
    const infoLokasi = document.createElement("p");
    infoLokasi.textContent = "Lokasi: " + lokasi;

    // Memasukkan informasi ke kartu
    kartu.append(judul, infoStatus, infoLokasi);

    // Menampilkan kartu di halaman
    daftarLaporan.prepend(kartu);

    // Mengosongkan form
    formLaporan.reset();

});
