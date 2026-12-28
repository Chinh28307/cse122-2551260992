const assert = require("node:assert/strict");
const {
  splitDigits,
  digitToGifPath,
  getTimeParts,
  formatTimeLabel,
  getClockFrames,
  layLoiChao,
} = require("../js/clock-logic.js");

let passed = 0;

function runTest(name, fn) {
  fn();
  passed += 1;
}

runTest("splitDigits tach so 0 va 9 co chu so 0 dau", () => {
  assert.deepEqual(splitDigits(0), { chuc: 0, donVi: 0 });
  assert.deepEqual(splitDigits(9), { chuc: 0, donVi: 9 });
});

runTest("splitDigits tach so hai chu so 10, 23, 59", () => {
  assert.deepEqual(splitDigits(10), { chuc: 1, donVi: 0 });
  assert.deepEqual(splitDigits(23), { chuc: 2, donVi: 3 });
  assert.deepEqual(splitDigits(59), { chuc: 5, donVi: 9 });
});

runTest("splitDigits tu choi gia tri khong hop le", () => {
  assert.throws(() => splitDigits(-1), RangeError);
  assert.throws(() => splitDigits(100), RangeError);
  assert.throws(() => splitDigits(1.5), RangeError);
});

runTest("digitToGifPath anh xa 0..9 sang images/00.gif..09.gif", () => {
  assert.equal(digitToGifPath(0), "images/00.gif");
  assert.equal(digitToGifPath(7), "images/07.gif");
  assert.equal(digitToGifPath(9), "images/09.gif");
});

runTest("digitToGifPath tu choi chu so ngoai 0..9", () => {
  assert.throws(() => digitToGifPath(-1), RangeError);
  assert.throws(() => digitToGifPath(10), RangeError);
});

runTest("formatTimeLabel dinh dang hh:mm:ss cho cac moc bien", () => {
  assert.equal(formatTimeLabel(new Date(2026, 11, 26, 0, 0, 0)), "00:00:00");
  assert.equal(formatTimeLabel(new Date(2026, 11, 26, 8, 5, 9)), "08:05:09");
  assert.equal(formatTimeLabel(new Date(2026, 11, 26, 23, 59, 58)), "23:59:58");
});

runTest("getTimeParts tu choi Date khong hop le", () => {
  assert.throws(() => getTimeParts(new Date("invalid")), TypeError);
});

runTest("layLoiChao tra ve buoi sang cho 0..11 gio", () => {
  assert.equal(layLoiChao(0), "Chào buổi sáng!");
  assert.equal(layLoiChao(8), "Chào buổi sáng!");
  assert.equal(layLoiChao(11), "Chào buổi sáng!");
});

runTest("layLoiChao tra ve buoi chieu cho 12..17 gio", () => {
  assert.equal(layLoiChao(12), "Chào buổi chiều!");
  assert.equal(layLoiChao(17), "Chào buổi chiều!");
});

runTest("layLoiChao tra ve buoi toi cho 18..23 gio", () => {
  assert.equal(layLoiChao(18), "Chào buổi tối!");
  assert.equal(layLoiChao(23), "Chào buổi tối!");
});

runTest("layLoiChao tu choi gio ngoai 0..23", () => {
  assert.throws(() => layLoiChao(-1), RangeError);
  assert.throws(() => layLoiChao(24), RangeError);
});

runTest("getClockFrames tao dung 8 khung anh luc giay chan", () => {
  const frames = getClockFrames(new Date(2026, 11, 26, 9, 4, 2));
  assert.equal(frames.length, 8);
  assert.deepEqual(
    frames.map((frame) => frame.src),
    [
      "images/00.gif",
      "images/09.gif",
      "images/haicham.gif",
      "images/00.gif",
      "images/04.gif",
      "images/haicham.gif",
      "images/00.gif",
      "images/02.gif",
    ]
  );
  assert.equal(frames[2].dim, false);
  assert.equal(frames[5].dim, false);
});

runTest("getClockFrames lam mo dau hai cham luc giay le", () => {
  const frames = getClockFrames(new Date(2026, 11, 26, 9, 4, 3));
  assert.equal(frames[2].dim, true);
  assert.equal(frames[5].dim, true);
  assert.equal(frames[7].src, "images/03.gif");
});

console.log(`Tat ca nhom kiem thu clock-logic deu dat (${passed}/${passed}).`);