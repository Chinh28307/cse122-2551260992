(function () {
  const anh = document.getElementById("anhHieuUng");
  const thanhNut = document.querySelector(".thanh-nut");
  const trangThai = document.getElementById("trangThai");

  if (!anh || !thanhNut || !trangThai) return;

  const danhSachNut = Array.from(thanhNut.querySelectorAll(".nut-hieu-ung"));
  const tatCaLopHieuUng = danhSachNut.map((nut) => `hieu-ung-${nut.dataset.effect}`);

  thanhNut.addEventListener("click", (event) => {
    const nutDuocChon = event.target.closest(".nut-hieu-ung");
    if (!nutDuocChon) return;

    const hieuUngMoi = nutDuocChon.dataset.effect;

    danhSachNut.forEach((nut) => {
      const laNutHienTai = nut === nutDuocChon;
      nut.classList.toggle("active", laNutHienTai);
      nut.setAttribute("aria-pressed", String(laNutHienTai));
    });

    anh.classList.remove(...tatCaLopHieuUng);
    anh.classList.add(`hieu-ung-${hieuUngMoi}`);
    trangThai.textContent = `Đang áp dụng hiệu ứng: ${nutDuocChon.textContent}`;
  });
})();