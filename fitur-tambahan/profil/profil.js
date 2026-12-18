(() => {
  const KEY = "profilPengguna";
  const form = document.getElementById("formProfil");
  const notice = document.getElementById("notifikasi");
  const fields = ["nama", "email", "telepon", "alamat"];

  function notify(message, type) {
    notice.textContent = message;
    notice.className = "notice " + type;
  }
  function readProfile() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (error) { return {}; }
  }

  const profile = readProfile();
  fields.forEach((field) => {
    document.getElementById(field).value = profile[field] || "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const updated = {};
    fields.forEach((field) => updated[field] = document.getElementById(field).value.trim());
    if (!updated.nama || !updated.email) {
      notify("Nama dan email wajib diisi.", "error");
      return;
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(updated));
      notify("Profil berhasil diperbarui.", "success");
    } catch (error) {
      notify("Profil gagal disimpan. Periksa ruang penyimpanan browser.", "error");
    }
  });
})();
