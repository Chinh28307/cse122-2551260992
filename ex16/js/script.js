const MAX_TASK_LENGTH = 120;

const INITIAL_TASKS = [
  { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, title: "Làm bài tập CSS Grid", done: false },
  { id: 3, title: "Quay video OBS nộp bài", done: false },
];

function createInitialTasks() {
  return INITIAL_TASKS.map((task) => ({ ...task }));
}

function normalizeTaskTitle(rawTitle) {
  if (typeof rawTitle !== "string") {
    return "";
  }
  return rawTitle.trim().replace(/\s+/g, " ");
}

function getNextTaskId(tasks) {
  if (!Array.isArray(tasks) || tasks.length === 0) {
    return 1;
  }
  let maxId = 0;
  for (let i = 0; i < tasks.length; i += 1) {
    const id = tasks[i] && Number.isInteger(tasks[i].id) ? tasks[i].id : 0;
    if (id > maxId) {
      maxId = id;
    }
  }
  return maxId + 1;
}

function addTask(tasks, rawTitle) {
  const safeTasks = Array.isArray(tasks) ? tasks : [];
  const title = normalizeTaskTitle(rawTitle);

  if (!title) {
    return {
      tasks: safeTasks,
      added: false,
      error: "Vui lòng nhập tên công việc trước khi thêm.",
    };
  }

  if (title.length > MAX_TASK_LENGTH) {
    return {
      tasks: safeTasks,
      added: false,
      error: `Tên công việc tối đa ${MAX_TASK_LENGTH} ký tự.`,
    };
  }

  const newTask = {
    id: getNextTaskId(safeTasks),
    title,
    done: false,
  };

  return {
    tasks: [...safeTasks, newTask],
    added: true,
    error: "",
  };
}

function toggleTask(tasks, taskId) {
  if (!Array.isArray(tasks) || !Number.isInteger(taskId)) {
    return Array.isArray(tasks) ? tasks : [];
  }
  return tasks.map((task) =>
    task.id === taskId ? { ...task, done: !task.done } : task
  );
}

function deleteTask(tasks, taskId) {
  if (!Array.isArray(tasks) || !Number.isInteger(taskId)) {
    return Array.isArray(tasks) ? tasks : [];
  }
  return tasks.filter((task) => task.id !== taskId);
}

function countRemaining(tasks) {
  if (!Array.isArray(tasks)) {
    return 0;
  }
  return tasks.reduce((count, task) => count + (task.done ? 0 : 1), 0);
}

function formatRemainingText(tasks) {
  return `Còn ${countRemaining(tasks)} việc chưa hoàn thành`;
}

function createTaskItemElement(task) {
  const itemEl = document.createElement("li");
  itemEl.dataset.id = String(task.id);
  itemEl.classList.toggle("done", Boolean(task.done));

  const checkBtn = document.createElement("button");
  checkBtn.type = "button";
  checkBtn.className = "o-kiem";
  checkBtn.setAttribute("role", "checkbox");
  checkBtn.setAttribute("aria-checked", String(Boolean(task.done)));
  checkBtn.setAttribute(
    "aria-label",
    task.done
      ? `Bỏ đánh dấu hoàn thành: ${task.title}`
      : `Đánh dấu hoàn thành: ${task.title}`
  );

  const titleEl = document.createElement("span");
  titleEl.className = "ten-viec";
  titleEl.textContent = task.title;

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "nut-xoa";
  deleteBtn.textContent = "Xoá";
  deleteBtn.setAttribute("aria-label", `Xoá công việc: ${task.title}`);

  itemEl.append(checkBtn, titleEl, deleteBtn);
  return itemEl;
}

function renderTasks(listEl, footerEl, tasks) {
  if (!listEl || !footerEl) {
    return;
  }

  const fragment = document.createDocumentFragment();

  if (tasks.length === 0) {
    const emptyEl = document.createElement("li");
    emptyEl.className = "trang-thai-trong";
    emptyEl.textContent = "Chưa có công việc nào. Hãy thêm việc mới ở trên.";
    fragment.appendChild(emptyEl);
  } else {
    for (let i = 0; i < tasks.length; i += 1) {
      fragment.appendChild(createTaskItemElement(tasks[i]));
    }
  }

  listEl.replaceChildren(fragment);
  footerEl.textContent = formatRemainingText(tasks);
}

function setErrorMessage(errorEl, message) {
  if (!errorEl) {
    return;
  }
  errorEl.textContent = message;
  errorEl.hidden = !message;
}

function initTodoForm(formEl, inputEl, errorEl, onAdd) {
  if (!formEl || !inputEl || typeof onAdd !== "function") {
    return;
  }

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const outcome = onAdd(inputEl.value);

    if (outcome.added) {
      inputEl.value = "";
      setErrorMessage(errorEl, "");
    } else {
      setErrorMessage(errorEl, outcome.error);
    }

    inputEl.focus();
  });

  inputEl.addEventListener("input", () => {
    if (errorEl && !errorEl.hidden) {
      setErrorMessage(errorEl, "");
    }
  });
}

function initTodoList(listEl, onToggle, onDelete) {
  if (
    !listEl ||
    typeof onToggle !== "function" ||
    typeof onDelete !== "function"
  ) {
    return;
  }

  listEl.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const deleteBtn = target.closest(".nut-xoa");
    if (deleteBtn && listEl.contains(deleteBtn)) {
      const itemEl = deleteBtn.closest("li[data-id]");
      if (!itemEl) {
        return;
      }
      const taskId = Number(itemEl.dataset.id);
      if (Number.isInteger(taskId)) {
        onDelete(taskId);
      }
      return;
    }

    const itemEl = target.closest("li[data-id]");
    if (!itemEl || !listEl.contains(itemEl)) {
      return;
    }

    const taskId = Number(itemEl.dataset.id);
    if (!Number.isInteger(taskId)) {
      return;
    }

    const restoreCheckFocus = target.closest(".o-kiem") !== null;
    onToggle(taskId, restoreCheckFocus);
  });
}

function initTodoApp() {
  const formEl = document.querySelector(".thanh-nhap");
  const inputEl = document.querySelector(".o-nhap");
  const errorEl = document.querySelector(".thong-bao-loi");
  const listEl = document.querySelector(".danh-sach");
  const footerEl = document.querySelector(".chan-trang");

  if (!formEl || !inputEl || !listEl || !footerEl) {
    return;
  }

  let tasks = createInitialTasks();

  function refresh() {
    renderTasks(listEl, footerEl, tasks);
  }

  function handleAdd(rawTitle) {
    const result = addTask(tasks, rawTitle);
    if (result.added) {
      tasks = result.tasks;
      refresh();
    }
    return result;
  }

  function handleToggle(taskId, restoreCheckFocus) {
    tasks = toggleTask(tasks, taskId);
    refresh();

    if (restoreCheckFocus) {
      const nextCheckBtn = listEl.querySelector(
        `li[data-id="${taskId}"] .o-kiem`
      );
      if (nextCheckBtn instanceof HTMLElement) {
        nextCheckBtn.focus();
      }
    }
  }

  function handleDelete(taskId) {
    const currentIndex = tasks.findIndex((task) => task.id === taskId);
    tasks = deleteTask(tasks, taskId);
    refresh();

    const remainingButtons = listEl.querySelectorAll(".nut-xoa");
    if (remainingButtons.length > 0 && currentIndex >= 0) {
      const nextIndex = Math.min(currentIndex, remainingButtons.length - 1);
      const nextFocusBtn = remainingButtons[nextIndex];
      if (nextFocusBtn instanceof HTMLElement) {
        nextFocusBtn.focus();
      }
    } else {
      inputEl.focus();
    }
  }

  refresh();
  initTodoForm(formEl, inputEl, errorEl, handleAdd);
  initTodoList(listEl, handleToggle, handleDelete);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    MAX_TASK_LENGTH,
    createInitialTasks,
    normalizeTaskTitle,
    getNextTaskId,
    addTask,
    toggleTask,
    deleteTask,
    countRemaining,
    formatRemainingText,
  };
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    initTodoApp();
  });
}