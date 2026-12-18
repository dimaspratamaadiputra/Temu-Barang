
// Menampilkan tahun otomatis pada footer
const tahunSekarang = new Date().getFullYear();
document.getElementById("tahun").textContent = tahunSekarang;

// Mengambil elemen HTML
const formLaporan = document.getElementById("formLaporan");
const daftarLaporan = document.getElementById("daftarLaporan");
const emptyState = document.getElementById("emptyState");

// Mengambil data laporan dari LocalStorage
let dataLaporan = JSON.parse(
    localStorage.getItem("laporanBarang")
) || [];

// Fungsi membuat kartu laporan
function tampilkanLaporan(data) {
    const kartu = document.createElement("div");
    kartu.classList.add("report-card");

    // Header: judul + badge status
    const header = document.createElement("div");
    header.classList.add("card-header");

    const judul = document.createElement("h3");
    judul.textContent = data.nama;

    const badge = document.createElement("span");
    const statusNormal = (data.status || "").trim();
    badge.classList.add("status-badge");
    badge.classList.add(
        statusNormal.toLowerCase() === "hilang"
            ? "status-hilang"
            : "status-ditemukan"
    );
    badge.textContent = "Barang " + statusNormal;
    badge.dataset.status = statusNormal;

    header.append(judul, badge);

    // Lokasi
    const lokasi = document.createElement("p");
    const lokasiLabel = document.createElement("span");
    lokasiLabel.classList.add("meta-label");
    lokasiLabel.textContent = "Lokasi: ";
    const lokasiValue = document.createElement("span");
    lokasiValue.classList.add("meta-value");
    lokasiValue.textContent = data.lokasi || "-";
    lokasi.append(lokasiLabel, lokasiValue);

    // Tanggal kejadian
    const tanggal = document.createElement("p");
    tanggal.classList.add("card-date");
    const tanggalLabel = document.createElement("span");
    tanggalLabel.classList.add("meta-label");
    tanggalLabel.textContent = "Tanggal: ";
    const tanggalValue = document.createElement("span");
    tanggalValue.classList.add("meta-value");
    tanggalValue.textContent = data.tanggal || "-";
    tanggal.append(tanggalLabel, tanggalValue);

    // Cuplikan deskripsi singkat
    const deskripsi = document.createElement("p");
    deskripsi.classList.add("card-desc");
    const deskripsiText = (data.deskripsi || "-").trim();
    deskripsi.textContent = deskripsiText;

    // Tombol detail
    const tombolDetail = document.createElement("button");
    tombolDetail.type = "button";
    tombolDetail.textContent = "Lihat Detail";
    tombolDetail.classList.add("detail-button");

    tombolDetail.addEventListener("click", function() {
        document.getElementById("detailNama").textContent = data.nama;
        document.getElementById("detailStatus").textContent =
            "Barang " + data.status;
        document.getElementById("detailLokasi").textContent = data.lokasi || "-";
        document.getElementById("detailDeskripsi").textContent =
            data.deskripsi || "-";
        document.getElementById("detailTanggal").textContent =
            data.tanggal || "-";

        document.getElementById("modalDetail").style.display = "flex";
    });

    kartu.append(
        header,
        lokasi,
        tanggal,
        deskripsi,
        tombolDetail
    );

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

    const deskripsi = document
        .getElementById("deskripsi").value.trim();

    const tanggal = document
    .getElementById("tanggal").value;

    // Membuat objek laporan
    const laporanBaru = {
    nama: nama,
    status: status,
    lokasi: lokasi,
    deskripsi: deskripsi,
    tanggal: tanggal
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

    // Perbarui empty state setelah laporan ditambahkan
    filterLaporan();

    // Mengosongkan form
    formLaporan.reset();

    alert("Laporan berhasil ditambahkan!");
});



// Fitur pencarian dan filter laporan
const pencarianLaporan = document.getElementById("pencarianLaporan");
const filterStatus = document.getElementById("filterStatus");

// Fungsi pencarian dan filter
function filterLaporan() {

    const kataKunci = pencarianLaporan.value.toLowerCase();
    const statusDipilih = filterStatus.value;

    const semuaKartu = document.querySelectorAll(
        "#daftarLaporan .report-card"
    );

    semuaKartu.forEach(function(kartu) {

        const namaBarang = kartu.querySelector("h3")
            .textContent.toLowerCase();

        const badgeStatus = kartu.querySelector(".status-badge");
        const informasiStatus = badgeStatus
            ? badgeStatus.textContent
            : "";

        const cocokNama = namaBarang.includes(kataKunci);

        const cocokStatus = statusDipilih === "" ||
            informasiStatus.includes("Barang " + statusDipilih);

        if (cocokNama && cocokStatus) {
            kartu.style.display = "";
        } else {
            kartu.style.display = "none";
        }

    });

    const jumlahTampil = Array.from(semuaKartu)
        .filter(function(kartu) {
            return kartu.style.display !== "none";
        }).length;

    emptyState.hidden = jumlahTampil > 0;
}

pencarianLaporan.addEventListener("input", filterLaporan);

filterStatus.addEventListener("change", filterLaporan);

filterLaporan();

const modalDetail = document.getElementById("modalDetail");
const tutupDetail = document.getElementById("tutupDetail");

tutupDetail.addEventListener("click", function(event) {
    event.preventDefault();

    modalDetail.style.display = "none";
});

modalDetail.addEventListener("click", function(event) {
    if (event.target === modalDetail) {
        modalDetail.style.display = "none";
    }
});

const navLinks = document.querySelectorAll(".nav-menu a");

function tandaiMenuAktif(id) {
    navLinks.forEach(function(link) {
        const aktif = link.getAttribute("href") === "#" + id;
        link.classList.toggle("active", aktif);
        if (aktif) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

if (navLinks.length && "IntersectionObserver" in window) {
    const bagian = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                tandaiMenuAktif(entry.target.id);
            }
        });
    }, {
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0
    });

    bagian.forEach(function(sec) {
        observer.observe(sec);
    });
}

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("#")) {
            tandaiMenuAktif(href.slice(1));
        }
    });
});