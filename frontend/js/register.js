
// Mengambil elemen form register
const formRegister = document.getElementById("formRegister");

const nama = document.getElementById("nama");
const email = document.getElementById("email");
const password = document.getElementById("password");
const konfirmasiPassword = document.getElementById("konfirmasiPassword");
const pesanError = document.getElementById("pesanError");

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
        pesanError.textContent = "Nama lengkap wajib diisi.";
        return;
    }

    // Validasi email
    if (emailValue === "") {
        pesanError.textContent = "Email wajib diisi.";
        return;
    }

    // Validasi password
    if (passwordValue.length < 6) {
        pesanError.textContent = "Password minimal 6 karakter.";
        return;
    }

    // Validasi konfirmasi password
    if (passwordValue !== konfirmasiValue) {
        pesanError.textContent = "Konfirmasi password tidak sama.";
        return;
    }

    // Pesan sementara sebelum integrasi backend
    pesanError.style.color = "green";
    pesanError.textContent =
        "Pendaftaran berhasil divalidasi. Data akan dihubungkan ke server PHP.";
});
