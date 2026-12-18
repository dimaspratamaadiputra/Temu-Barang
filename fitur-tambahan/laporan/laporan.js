(() => {
  const KEY = "laporanBarang";
  const params = new URLSearchParams(window.location.search);
  const index = Number(params.get("index"));
  const form = document.getElementById("formEdit");
  const notice = document.getElementById("notifikasi");
  const fields = ["nama", "status", "lokasi", "deskripsi", "tanggal"];

  function readReports() {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (error) { return []; }
  }
  function notify(message, type) {
    notice.textContent = message;
    notice.className = "notice " + type;
  }

  let reports = readReports();
  if (!params.has("index") || !Number.isInteger(index) || index < 0 || index >= reports.length) {
    form.hidden = true;
    notify("Laporan tidak ditemukan. Silakan kembali ke halaman riwayat.", "error");
    return;
  }

  const report = reports[index];
  document.getElementById("nama").value = report.nama || "";
  document.getElementById("status").value = report.status || "";
  document.getElementById("lokasi").value = report.lokasi || "";
  document.getElementById("deskripsi").value = report.deskripsi || "";
  document.getElementById("tanggal").value = report.tanggal || "";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const updated = {};
    fields.forEach((field) => updated[field] = document.getElementById(field).value.trim());
    if (!updated.nama || !updated.status || !updated.lokasi || !updated.tanggal) {
      notify("Nama, status, lokasi, dan tanggal wajib diisi.", "error");
      return;
    }
    reports = readReports();
    if (index >= reports.length) {
      notify("Laporan sudah tidak tersedia. Muat ulang halaman riwayat.", "error");
      return;
    }
    reports[index] = { ...reports[index], ...updated };
    try {
      localStorage.setItem(KEY, JSON.stringify(reports));
      notify("Laporan berhasil diperbarui.", "success");
      window.setTimeout(() => window.location.href = "../riwayat/riwayat.html", 700);
    } catch (error) {
      notify("Perubahan gagal disimpan.", "error");
    }
  });
})();
