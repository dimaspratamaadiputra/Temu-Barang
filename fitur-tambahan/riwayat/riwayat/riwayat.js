(() => {
  const KEY = "laporanBarang";
  const list = document.getElementById("daftarRiwayat");
  const notice = document.getElementById("notifikasi");

  function getReports() {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (error) { return []; }
  }
  function notify(message, type) {
    notice.textContent = message;
    notice.className = "notice " + type;
  }
  function addText(parent, tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    parent.appendChild(element);
  }
  function render() {
    const reports = getReports();
    list.replaceChildren();
    if (!reports.length) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = "Belum ada laporan tersimpan. Silakan buat laporan dari halaman utama.";
      list.appendChild(empty);
      return;
    }
    reports.forEach((report, index) => {
      const card = document.createElement("article");
      card.className = "card";
      addText(card, "h2", report.nama || "Laporan tanpa nama");
      addText(card, "p", "Status: " + (report.status || "-"));
      addText(card, "p", "Lokasi: " + (report.lokasi || "-"));
      addText(card, "p", "Deskripsi: " + (report.deskripsi || "-"));
      addText(card, "p", "Tanggal kejadian: " + (report.tanggal || "-"));
      const actions = document.createElement("div");
      actions.className = "actions";
      const edit = document.createElement("a");
      edit.className = "action";
      edit.href = "../laporan/edit-laporan.html?index=" + index;
      edit.textContent = "Edit";
      const remove = document.createElement("button");
      remove.className = "action danger";
      remove.type = "button";
      remove.textContent = "Hapus";
      remove.addEventListener("click", () => {
        if (!window.confirm("Yakin ingin menghapus laporan ini?")) return;
        const latest = getReports();
        if (index < 0 || index >= latest.length) {
          notify("Laporan tidak ditemukan. Muat ulang halaman.", "error");
          render();
          return;
        }
        latest.splice(index, 1);
        try {
          localStorage.setItem(KEY, JSON.stringify(latest));
          notify("Laporan berhasil dihapus.", "success");
          render();
        } catch (error) {
          notify("Laporan gagal dihapus.", "error");
        }
      });
      actions.append(edit, remove);
      card.appendChild(actions);
      list.appendChild(card);
    });
  }
  render();
})();
