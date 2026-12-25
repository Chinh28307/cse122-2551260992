// 1. Chuyển trạng thái mục đang chọn trên Sidebar (không dùng href="#")
const navLinks = document.querySelectorAll(".sidebar .nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    navLinks.forEach((item) => {
      item.classList.remove("active", "bg-primary", "rounded");
      item.classList.add("fg-opacity-50");
      item.removeAttribute("aria-current");
    });

    link.classList.add("active", "bg-primary", "rounded");
    link.classList.remove("fg-opacity-50");
    link.setAttribute("aria-current", "page");
  });
});

// 2. Mở / đóng native <dialog> cho nút "+ Thêm bài tập"
const addDialog = document.getElementById("dialog-add-task");
const openTriggers = document.querySelectorAll("[data-dialog-open]");

openTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const targetId = trigger.getAttribute("data-dialog-open");
    const dialog = targetId ? document.getElementById(targetId) : null;
    if (dialog && typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  });
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelectorAll("[data-dialog-close]").forEach((closeBtn) => {
    closeBtn.addEventListener("click", () => dialog.close());
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});

// 3. Thêm dòng mới vào danh sách "Tiến độ theo chương" an toàn bằng textContent
const addForm = document.getElementById("form-add-task");
const chapterNameInput = document.getElementById("input-chapter-name");
const badgeTextInput = document.getElementById("input-badge-text");
const badgeThemeSelect = document.getElementById("select-badge-theme");
const dialogError = document.getElementById("dialog-error");
const chapterList = document.getElementById("chapter-list");

if (addForm && chapterList && addDialog) {
  addForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = chapterNameInput.value.trim();
    const badgeText = badgeTextInput.value.trim();
    const themeClass = badgeThemeSelect.value;

    if (!name || !badgeText) {
      dialogError.textContent = "Vui lòng nhập đầy đủ tên bài tập / chương và nhãn tiến độ.";
      dialogError.hidden = false;
      if (!name) {
        chapterNameInput.focus();
      } else {
        badgeTextInput.focus();
      }
      return;
    }

    const li = document.createElement("li");
    li.className =
      "list-group-item chapter-item d-flex justify-content-between align-items-center";

    const titleSpan = document.createElement("span");
    titleSpan.textContent = name;

    const badgeSpan = document.createElement("span");
    badgeSpan.className = `badge ${themeClass}`;
    badgeSpan.textContent = badgeText;

    li.append(titleSpan, badgeSpan);
    chapterList.appendChild(li);

    dialogError.hidden = true;
    dialogError.textContent = "";
    addForm.reset();
    badgeTextInput.value = "Mới mở 10%";
    addDialog.close();
  });
}