const navLinks = [...document.querySelectorAll(".sidebar .nav-link")];
const statusBanner = document.getElementById("dashboardStatus");
const addTaskBtn = document.getElementById("addTaskBtn");
const dialog = document.getElementById("addTaskDialog");
const form = document.getElementById("addTaskForm");
const taskNameInput = document.getElementById("taskName");
const taskChapterSelect = document.getElementById("taskChapter");
const taskError = document.getElementById("taskError");
const cancelTaskBtn = document.getElementById("cancelTaskBtn");
const actionFeedback = document.getElementById("actionFeedback");

const setActiveNav = (selectedLink) => {
  navLinks.forEach((link) => {
    const isActive = link === selectedLink;
    link.classList.toggle("active", isActive);
    link.classList.toggle("bg-primary", isActive);
    link.classList.toggle("rounded", isActive);
    link.classList.toggle("fg-opacity-50", !isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (statusBanner) {
    const label = selectedLink.dataset.section || selectedLink.textContent.trim();
    statusBanner.textContent = `Đang xem mục ${label}`;
  }
};

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    setActiveNav(link);
  });
});

if (addTaskBtn && dialog && form && taskNameInput && taskChapterSelect) {
  addTaskBtn.addEventListener("click", () => {
    if (taskError) taskError.hidden = true;
    form.reset();
    dialog.showModal();
    taskNameInput.focus();
  });

  cancelTaskBtn?.addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = taskNameInput.value.trim();

    if (!title) {
      if (taskError) taskError.hidden = false;
      taskNameInput.focus();
      return;
    }

    const chapter = taskChapterSelect.value;
    dialog.close();

    if (actionFeedback) {
      actionFeedback.textContent = `Đã ghi nhận bài tập "${title}" vào ${chapter}.`;
      actionFeedback.hidden = false;
    }

    if (statusBanner) {
      statusBanner.textContent = `Đã thêm bài tập ${title} vào ${chapter}`;
    }
  });
}