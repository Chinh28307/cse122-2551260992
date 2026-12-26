const COLON_GIF_PATH = "images/haicham.gif";

function splitDigits(value) {
  if (!Number.isInteger(value) || value < 0 || value > 99) {
    throw new RangeError("Giá trị phải là số nguyên từ 0 đến 99");
  }
  return {
    chuc: Math.floor(value / 10),
    donVi: value % 10,
  };
}

function digitToGifPath(digit) {
  if (!Number.isInteger(digit) || digit < 0 || digit > 9) {
    throw new RangeError("Chữ số phải là số nguyên từ 0 đến 9");
  }
  return `images/0${digit}.gif`;
}

function getTimeParts(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError("Tham số phải là đối tượng Date hợp lệ");
  }
  return {
    hours: date.getHours(),
    minutes: date.getMinutes(),
    seconds: date.getSeconds(),
  };
}

function padTwo(value) {
  const { chuc, donVi } = splitDigits(value);
  return `${chuc}${donVi}`;
}

function formatTimeLabel(date) {
  const { hours, minutes, seconds } = getTimeParts(date);
  return `${padTwo(hours)}:${padTwo(minutes)}:${padTwo(seconds)}`;
}

function createDigitFrame(digit) {
  return {
    src: digitToGifPath(digit),
    alt: String(digit),
    isColon: false,
    dim: false,
  };
}

function createColonFrame(dim) {
  return {
    src: COLON_GIF_PATH,
    alt: ":",
    isColon: true,
    dim: Boolean(dim),
  };
}

function getClockFrames(date) {
  const { hours, minutes, seconds } = getTimeParts(date);
  const h = splitDigits(hours);
  const m = splitDigits(minutes);
  const s = splitDigits(seconds);
  const isColonDim = seconds % 2 === 1;

  return [
    createDigitFrame(h.chuc),
    createDigitFrame(h.donVi),
    createColonFrame(isColonDim),
    createDigitFrame(m.chuc),
    createDigitFrame(m.donVi),
    createColonFrame(isColonDim),
    createDigitFrame(s.chuc),
    createDigitFrame(s.donVi),
  ];
}

function layLoiChao(hour) {
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
    throw new RangeError("Giờ phải là số nguyên từ 0 đến 23");
  }
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

const ClockLogic = {
  COLON_GIF_PATH,
  splitDigits,
  digitToGifPath,
  getTimeParts,
  padTwo,
  formatTimeLabel,
  getClockFrames,
  layLoiChao,
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = ClockLogic;
}

if (typeof window !== "undefined") {
  window.ClockLogic = ClockLogic;
}