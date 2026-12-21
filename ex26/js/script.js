(function () {
  const form = document.getElementById("frmClb");
  const ketQua = document.getElementById("ketQua");
  const hoTenInput = document.getElementById("hoTen");
  const maSvInput = document.getElementById("maSv");
  const emailInput = document.getElementById("email");
  const lopSelect = document.getElementById("lop");

  if (
    !form ||
    !ketQua ||
    !hoTenInput ||
    !maSvInput ||
    !emailInput ||
    !lopSelect
  ) {
    return;
  }

  const requiredTextFields = [hoTenInput, maSvInput, emailInput];

  requiredTextFields.forEach((field) => {
    field.addEventListener("input", () => {
      field.setCustomValidity("");
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const hoTen = hoTenInput.value.trim();
    const maSv = maSvInput.value.trim();
    const email = emailInput.value.trim();

    hoTenInput.setCustomValidity(hoTen ? "" : "Vui lòng nhập họ và tên.");
    maSvInput.setCustomValidity(maSv ? "" : "Vui lòng nhập mã sinh viên.");
    emailInput.setCustomValidity(email ? "" : "Vui lòng nhập email hợp lệ.");

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const lop = lopSelect.value;
    const kyNangEl = form.querySelector('input[name="kn"]:checked');
    const kyNang = kyNangEl ? kyNangEl.value : "Chưa chọn";

    ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    ketQua.classList.remove("d-none");
  });

  form.addEventListener("reset", () => {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";

    requiredTextFields.forEach((field) => {
      field.setCustomValidity("");
    });
  });
})();