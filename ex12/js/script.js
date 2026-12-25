const form = document.getElementById("form-lich");
const inputNgay = document.getElementById("nhap-ngay");
const inputThang = document.getElementById("nhap-thang");
const inputNam = document.getElementById("nhap-nam");
const allInputs = [inputNgay, inputThang, inputNam];

const hienNam = document.getElementById("hien-nam");
const hienThang = document.getElementById("hien-thang");
const hienNgay = document.getElementById("hien-ngay");
const hienThu = document.getElementById("hien-thu");
const loiChao = document.getElementById("loi-chao");
const ketQua = document.getElementById("ket-qua");
const thongBaoLoi = document.getElementById("thong-bao-loi");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function chuanHoaThu(date) {
  const raw = weekdayFormatter.format(date).trim();
  return raw
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function layLoiChao(hour) {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function parseSoNguyenDuong(value) {
  const trimmed = String(value).trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }
  return Number.parseInt(trimmed, 10);
}

function xoaLoi() {
  thongBaoLoi.hidden = true;
  thongBaoLoi.textContent = "";
  allInputs.forEach((input) => {
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
  });
}

function hienLoi(message, invalidFields) {
  xoaLoi();
  thongBaoLoi.textContent = message;
  thongBaoLoi.hidden = false;

  invalidFields.forEach((input) => {
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", "thong-bao-loi");
  });

  if (invalidFields.length > 0) {
    invalidFields[0].focus();
  }
}

function hienThiToLich(date) {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  const thu = chuanHoaThu(date);

  hienNam.textContent = String(year);
  hienThang.textContent = `Tháng ${month}`;
  hienNgay.textContent = String(day);
  hienThu.textContent = thu;
  ketQua.setAttribute("aria-label", `${thu}, ngày ${day} tháng ${month} năm ${year}`);
}

function capNhatMacDinh() {
  const now = new Date();
  const today = new Date(0);
  today.setFullYear(now.getFullYear(), now.getMonth(), now.getDate());
  today.setHours(12, 0, 0, 0);

  inputNgay.value = String(today.getDate());
  inputThang.value = String(today.getMonth() + 1);
  inputNam.value = String(today.getFullYear());
  loiChao.textContent = layLoiChao(now.getHours());
  hienThiToLich(today);
}

function xuLyTraCuu(event) {
  event.preventDefault();

  const day = parseSoNguyenDuong(inputNgay.value);
  const month = parseSoNguyenDuong(inputThang.value);
  const year = parseSoNguyenDuong(inputNam.value);

  const invalidFields = [];
  if (day === null || day < 1 || day > 31) {
    invalidFields.push(inputNgay);
  }
  if (month === null || month < 1 || month > 12) {
    invalidFields.push(inputThang);
  }
  if (year === null || year < 1 || year > 9999) {
    invalidFields.push(inputNam);
  }

  if (invalidFields.length > 0) {
    hienLoi(
      "Vui lòng nhập số nguyên hợp lệ: Ngày (1–31), Tháng (1–12), Năm (1–9999).",
      invalidFields
    );
    return;
  }

  const targetDate = new Date(0);
  targetDate.setFullYear(year, month - 1, day);
  targetDate.setHours(12, 0, 0, 0);

  const isExactDate =
    targetDate.getFullYear() === year &&
    targetDate.getMonth() === month - 1 &&
    targetDate.getDate() === day;

  if (!isExactDate) {
    const dayStr = String(day).padStart(2, "0");
    const monthStr = String(month).padStart(2, "0");
    if (month === 2 && day === 29 && !isLeapYear(year)) {
      hienLoi(
        `Ngày ${dayStr}/${monthStr}/${year} không tồn tại (năm ${year} không phải năm nhuận).`,
        [inputNgay, inputNam]
      );
      return;
    }
    hienLoi(`Ngày ${dayStr}/${monthStr}/${year} không hợp lệ trên lịch dương.`, [inputNgay]);
    return;
  }

  xoaLoi();
  hienThiToLich(targetDate);
  loiChao.textContent = layLoiChao(new Date().getHours());
}

form.addEventListener("submit", xuLyTraCuu);
capNhatMacDinh();