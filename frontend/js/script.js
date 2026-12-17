
// Menampilkan tahun otomatis pada footer
const tahunSekarang = new Date().getFullYear();
document.getElementById("tahun").textContent = tahunSekarang;

// Mengambil elemen HTML
const formLaporan = document.getElementById("formLaporan");
const daftarLaporan = document.getElementById("daftarLaporan");

// Mengambil data laporan dari LocalStorage
let dataLaporan = JSON.parse(
    localStorage.getItem("laporanBarang")
) || [];

// Fungsi membuat kartu laporan
function tampilkanLaporan(data) {
    const kartu = document.createElement("div");
    kartu.classList.add("report-card");

    const judul = document.createElement("h3");
    judul.textContent = data.nama;

    const status = document.createElement("p");
    status.textContent = "Status: Barang " + data.status;

    const lokasi = document.createElement("p");
    lokasi.textContent = "Lokasi: " + data.lokasi;

    kartu.append(judul, status, lokasi);

    daftarLaporan.prepend(kartu);
}

// Menampilkan laporan yang tersimpan
dataLaporan.forEach(function(data) {
    tampilkanLaporan(data);
});

// Menambahkan laporan baru
formLaporan.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document
        .getElementById("namaBarang").value.trim();

    const status = document
        .getElementById("statusBarang").value;

    const lokasi = document
        .getElementById("lokasiBarang").value.trim();

    // Membuat objek laporan
    const laporanBaru = {
        nama: nama,
        status: status,
        lokasi: lokasi
    };

    // Menyimpan laporan ke array
    dataLaporan.push(laporanBaru);

    // Menyimpan data ke LocalStorage
    localStorage.setItem(
        "laporanBarang",
        JSON.stringify(dataLaporan)
    );

    // Menampilkan laporan baru
    tampilkanLaporan(laporanBaru);

    // Mengosongkan form
    formLaporan.reset();

    alert("Laporan berhasil ditambahkan!");
});


// Fitur pencarian laporan
const pencarianLaporan = document.getElementById("pencarianLaporan");

pencarianLaporan.addEventListener("input", function() {

    // Mengambil kata yang dicari
    const kataKunci = pencarianLaporan.value.toLowerCase();

    // Mengambil semua kartu laporan
    const semuaKartu = document.querySelectorAll(
        "#daftarLaporan .report-card"
    );

    // Memeriksa nama setiap barang
    semuaKartu.forEach(function(kartu) {

        const namaBarang = kartu.querySelector("h3")
            .textContent.toLowerCase();

        if (namaBarang.includes(kataKunci)) {
            kartu.style.display = "block";
        } else {
            kartu.style.display = "none";
        }

    });

});
