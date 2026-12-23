const form = document.getElementById("form-lich");
const dayInput = document.getElementById("nhap-ngay");
const monthInput = document.getElementById("nhap-thang");
const yearInput = document.getElementById("nhap-nam");
const yearEl = document.getElementById("hien-nam");
const monthEl = document.getElementById("hien-thang");
const dayEl = document.getElementById("hien-ngay");
const weekdayEl = document.getElementById("hien-thu");
const greetingEl = document.getElementById("loi-chao");
const errorEl = document.getElementById("thong-bao-loi");
const resultCard = document.getElementById("ket-qua");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function getGreeting(hour) {
  if (hour < 12) return "Chào buổi sáng!";
  if (hour < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function updateGreeting() {
  if (!greetingEl) return;
  const currentHour = new Date().getHours();
  greetingEl.textContent = getGreeting(currentHour);
}

function clearError() {
  if (!errorEl) return;
  errorEl.textContent = "";
  errorEl.hidden = true;
  dayInput.removeAttribute("aria-invalid");
  monthInput.removeAttribute("aria-invalid");
  yearInput.removeAttribute("aria-invalid");
}

function showError(message, field) {
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.hidden = false;
  }
  [dayInput, monthInput, yearInput].forEach((input) => {
    input.removeAttribute("aria-invalid");
  });
  if (field) {
    field.setAttribute("aria-invalid", "true");
    field.focus();
  }
}

function parsePositiveInteger(value) {
  const trimmed = value.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const parsed = Number(trimmed);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

function buildValidDate(year, month, day) {
  const date = new Date(year, month - 1, day);
  if (year < 100) {
    date.setFullYear(year, month - 1, day);
  }
  const isValid =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;
  return isValid ? date : null;
}

function renderCalendar(date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = weekdayFormatter.format(date);

  yearEl.textContent = String(year);
  monthEl.textContent = `Tháng ${month}`; dayEl.textContent = String(day); weekdayEl.textContent = weekday;  if (resultCard) { resultCard.setAttribute( "aria-label", `${weekday}, ngày ${day} tháng ${month} năm ${year}` ); } }  function initCalendar() { const today = new Date(); dayInput.value = String(today.getDate()); monthInput.value = String(today.getMonth() + 1); yearInput.value = String(today.getFullYear()); renderCalendar(today); updateGreeting(); }  if ( form && dayInput && monthInput && yearInput && yearEl && monthEl && dayEl && weekdayEl ) { initCalendar();  form.addEventListener("submit", (event) => { event.preventDefault(); clearError(); updateGreeting();  const day = parsePositiveInteger(dayInput.value); const month = parsePositiveInteger(monthInput.value); const year = parsePositiveInteger(yearInput.value);  if (day === null || day < 1 || day > 31) { showError("Vui lòng nhập Ngày là số nguyên từ 1 đến 31.", dayInput); return; }  if (month === null || month < 1 || month > 12) { showError("Vui lòng nhập Tháng là số nguyên từ 1 đến 12.", monthInput); return; }  if (year === null || year < 1 || year > 9999) { showError("Vui lòng nhập Năm là số nguyên từ 1 đến 9999.", yearInput); return; }  const selectedDate = buildValidDate(year, month, day); if (!selectedDate) { showError( `Ngày ${day}/${month}/${year} không tồn tại trong lịch dương.`,
        dayInput
      );
      return;
    }

    renderCalendar(selectedDate);
  });
}