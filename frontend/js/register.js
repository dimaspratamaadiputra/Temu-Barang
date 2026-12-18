// Mengambil elemen form register
const formRegister = document.getElementById("formRegister");

const nama = document.getElementById("nama");
const email = document.getElementById("email");
const password = document.getElementById("password");
const konfirmasiPassword = document.getElementById("konfirmasiPassword");
const pesanError = document.getElementById("pesanError");

// Menampilkan pesan (error / sukses)
function tampilkanPesan(pesan, tipe) {
    pesanError.textContent = pesan;
    pesanError.classList.toggle("success", tipe === "sukses");
}

// Menangani proses submit form
formRegister.addEventListener("submit", function(event) {
    event.preventDefault();

    // Mengambil nilai input
    const namaValue = nama.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value;
    const konfirmasiValue = konfirmasiPassword.value;

    // Validasi nama
    if (namaValue === "") {
        tampilkanPesan("Nama lengkap wajib diisi.");
        nama.focus();
        return;
    }

    // Validasi email
    if (emailValue === "") {
        tampilkanPesan("Email wajib diisi.");
        email.focus();
        return;
    }

    // Validasi password
    if (passwordValue.length < 6) {
        tampilkanPesan("Password minimal 6 karakter.");
        password.focus();
        return;
    }

    // Validasi konfirmasi password
    if (passwordValue !== konfirmasiValue) {
        tampilkanPesan("Konfirmasi password tidak sama.");
        konfirmasiPassword.focus();
        return;
    }

    // Pesan sementara sebelum integrasi backend
    tampilkanPesan(
        "Pendaftaran berhasil divalidasi. Data akan dihubungkan ke server PHP.",
        "sukses"
    );
});

// Tampilkan / sembunyikan password
document.querySelectorAll(".toggle-password").forEach(function(tombol) {
    tombol.addEventListener("click", function() {
        const input = document.getElementById(tombol.dataset.target);
        if (!input) return;

        const akanDitampilkan = input.type === "password";
        input.type = akanDitampilkan ? "text" : "password";
        tombol.classList.toggle("active", akanDitampilkan);
        tombol.setAttribute(
            "aria-label",
            akanDitampilkan ? "Sembunyikan password" : "Tampilkan password"
        );
    });
});
