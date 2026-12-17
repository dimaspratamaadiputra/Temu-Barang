
// Mengambil elemen form login
const formLogin = document.getElementById("formLogin");
const email = document.getElementById("email");
const password = document.getElementById("password");
const pesanError = document.getElementById("pesanError");

// Menangani proses submit form
formLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    // Mengambil nilai input
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    // Validasi input
    if (emailValue === "" || passwordValue === "") {
        pesanError.textContent = "Email dan password wajib diisi.";
        return;
    }

    if (passwordValue.length < 6) {
        pesanError.textContent = "Password minimal 6 karakter.";
        return;
    }

    // Pesan sementara sebelum integrasi backend
    pesanError.style.color = "green";
    pesanError.textContent =
        "Form berhasil divalidasi. Login akan dihubungkan ke server PHP.";
});
