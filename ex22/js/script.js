const THEME_STORAGE_KEY = "cse122-ex22-theme";

function getCurrentBgColor() {
  if (!document.body) {
    return "";
  }
  return getComputedStyle(document.body).getPropertyValue("--nen").trim();
}

function readStoredTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveTheme(isDark) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "toi" : "sang");
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

function applyTheme(isDark, elements) {
  if (!document.body) {
    return;
  }

  document.body.classList.toggle("toi", isDark);

  if (elements.themeButton) {
    elements.themeButton.setAttribute("aria-checked", String(isDark));
  }

  if (elements.statusText) {
    elements.statusText.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }

  if (elements.metaThemeColor) {
    const bgColor = getCurrentBgColor();
    if (bgColor) {
      elements.metaThemeColor.setAttribute("content", bgColor);
    }
  }
}

function initThemeToggle() {
  if (!document.body) {
    return;
  }

  const elements = {
    themeButton: document.getElementById("nut-doi-giao-dien"),
    statusText: document.getElementById("trang-thai"),
    metaThemeColor: document.querySelector('meta[name="theme-color"]'),
  };

  const storedTheme = readStoredTheme();
  if (storedTheme === "toi") {
    applyTheme(true, elements);
  } else if (storedTheme === "sang") {
    applyTheme(false, elements);
  } else {
    applyTheme(document.body.classList.contains("toi"), elements);
  }

  if (!elements.themeButton) {
    return;
  }

  elements.themeButton.addEventListener("click", () => {
    const nextIsDark = !document.body.classList.contains("toi");
    applyTheme(nextIsDark, elements);
    saveTheme(nextIsDark);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
});