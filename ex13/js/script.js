const TOTAL_CLOCK_IMAGES = 8;
const TICK_INTERVAL_MS = 1000;

function createClockNodes(clockEl) {
  if (!clockEl) {
    return [];
  }

  const fragment = document.createDocumentFragment();
  const nodes = [];

  for (let i = 0; i < TOTAL_CLOCK_IMAGES; i += 1) {
    const img = document.createElement("img");
    img.decoding = "async";
    nodes.push(img);
    fragment.appendChild(img);
  }

  clockEl.replaceChildren(fragment);
  return nodes;
}

function updateImageNode(img, frame) {
  if (!img || !frame) {
    return;
  }

  if (img.getAttribute("src") !== frame.src) {
    img.setAttribute("src", frame.src);
  }
  if (img.getAttribute("alt") !== frame.alt) {
    img.setAttribute("alt", frame.alt);
  }
  img.classList.toggle("cham-mo", Boolean(frame.isColon && frame.dim));
}

function updateClockView(clockEl, nodes, greetingEl, logic, now) {
  if (
    !clockEl ||
    !greetingEl ||
    !logic ||
    !Array.isArray(nodes) ||
    nodes.length !== TOTAL_CLOCK_IMAGES
  ) {
    return;
  }

  const frames = logic.getClockFrames(now);
  for (let i = 0; i < TOTAL_CLOCK_IMAGES; i += 1) {
    updateImageNode(nodes[i], frames[i]);
  }

  const timeLabel = `Đồng hồ hiện tại ${logic.formatTimeLabel(now)}`;
  if (clockEl.getAttribute("aria-label") !== timeLabel) {
    clockEl.setAttribute("aria-label", timeLabel);
  }

  const greeting = logic.layLoiChao(now.getHours());
  if (greetingEl.textContent !== greeting) {
    greetingEl.textContent = greeting;
  }
}

function initClock() {
  const logic = window.ClockLogic;
  const clockEl = document.getElementById("dong-ho");
  const greetingEl = document.getElementById("loi-chao");

  if (!logic || !clockEl || !greetingEl) {
    return;
  }

  const nodes = createClockNodes(clockEl);
  let intervalId = null;

  function capNhat() {
    updateClockView(clockEl, nodes, greetingEl, logic, new Date());
  }

  function startTimer() {
    if (intervalId !== null) {
      return;
    }
    intervalId = window.setInterval(capNhat, TICK_INTERVAL_MS);
  }

  function stopTimer() {
    if (intervalId === null) {
      return;
    }
    window.clearInterval(intervalId);
    intervalId = null;
  }

  capNhat();
  startTimer();

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      capNhat();
    }
  });

  window.addEventListener("pagehide", stopTimer);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      capNhat();
      startTimer();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initClock();
});