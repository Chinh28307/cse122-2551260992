const assert = require("node:assert/strict");
const {
  MAX_TASK_LENGTH,
  createInitialTasks,
  normalizeTaskTitle,
  getNextTaskId,
  addTask,
  toggleTask,
  deleteTask,
  countRemaining,
  formatRemainingText,
} = require("../js/script.js");

let passed = 0;

function runTest(name, fn) {
  fn();
  passed += 1;
}

runTest("createInitialTasks tao dung 3 cong viec mau (1 done, 2 chua xong)", () => {
  const tasks = createInitialTasks();
  assert.equal(tasks.length, 3);
  assert.equal(tasks[0].title, "Đọc chương HTML5 cơ bản");
  assert.equal(tasks[0].done, true);
  assert.equal(tasks[1].done, false);
  assert.equal(tasks[2].done, false);
});

runTest("createInitialTasks tra ve ban sao doc lap moi lan goi", () => {
  const first = createInitialTasks();
  first[0].title = "Da sua";
  const second = createInitialTasks();
  assert.equal(second[0].title, "Đọc chương HTML5 cơ bản");
});

runTest("normalizeTaskTitle cat khoang trang thua hai dau va ben trong", () => {
  assert.equal(normalizeTaskTitle("   Học   CSS   Grid  "), "Học CSS Grid");
});

runTest("normalizeTaskTitle tra ve chuoi rong khi du lieu khong hop le", () => {
  assert.equal(normalizeTaskTitle("   \t  "), "");
  assert.equal(normalizeTaskTitle(null), "");
});

runTest("getNextTaskId tra ve 1 khi mang rong va tranh trung ID sau khi xoa", () => {
  assert.equal(getNextTaskId([]), 1);
  assert.equal(
    getNextTaskId([
      { id: 1, title: "A", done: false },
      { id: 4, title: "B", done: true },
    ]),
    5
  );
});

runTest("addTask them cong viec moi o trang thai chua hoan thanh", () => {
  const initial = createInitialTasks();
  const result = addTask(initial, "Hoàn thành bài tập Lập trình Web");
  assert.equal(result.added, true);
  assert.equal(result.error, "");
  assert.equal(result.tasks.length, 4);
  assert.deepEqual(result.tasks[3], {
    id: 4,
    title: "Hoàn thành bài tập Lập trình Web",
    done: false,
  });
  assert.equal(initial.length, 3);
});

runTest("addTask tu choi chuoi rong hoac chi co khoang trang", () => {
  const initial = createInitialTasks();
  const result = addTask(initial, "     ");
  assert.equal(result.added, false);
  assert.equal(result.tasks.length, 3);
  assert.ok(result.error.length > 0);
});

runTest("addTask tu choi tieu de vuot qua MAX_TASK_LENGTH", () => {
  const initial = createInitialTasks();
  const tooLong = "a".repeat(MAX_TASK_LENGTH + 1);
  const result = addTask(initial, tooLong);
  assert.equal(result.added, false);
  assert.equal(result.tasks.length, 3);
  assert.ok(result.error.includes(String(MAX_TASK_LENGTH)));
});

runTest("toggleTask doi trang thai hai chieu ma khong sua mang goc", () => {
  const initial = createInitialTasks();
  const afterDone = toggleTask(initial, 2);
  assert.equal(initial[1].done, false);
  assert.equal(afterDone[1].done, true);
  const afterUndo = toggleTask(afterDone, 2);
  assert.equal(afterUndo[1].done, false);
});

runTest("toggleTask giu nguyen mang khi khong tim thay ID", () => {
  const initial = createInitialTasks();
  const updated = toggleTask(initial, 999);
  assert.deepEqual(updated, initial);
});

runTest("deleteTask xoa dung phan tu theo ID va giu thu tu con lai", () => {
  const initial = createInitialTasks();
  const updated = deleteTask(initial, 2);
  assert.deepEqual(
    updated.map((task) => task.id),
    [1, 3]
  );
  assert.equal(initial.length, 3);
});

runTest("deleteTask giu nguyen mang khi khong tim thay ID", () => {
  const initial = createInitialTasks();
  const updated = deleteTask(initial, 999);
  assert.deepEqual(updated, initial);
});

runTest("countRemaining dem dung viec chua xong cho cac ca bien", () => {
  assert.equal(countRemaining(createInitialTasks()), 2);
  assert.equal(countRemaining([]), 0);
  const allDone = createInitialTasks().map((task) => ({ ...task, done: true }));
  assert.equal(countRemaining(allDone), 0);
});

runTest("formatRemainingText dinh dang dung mau cau thong ke", () => {
  assert.equal(formatRemainingText(createInitialTasks()), "Còn 2 việc chưa hoàn thành");
  const oneLeft = deleteTask(createInitialTasks(), 2);
  assert.equal(formatRemainingText(oneLeft), "Còn 1 việc chưa hoàn thành");
  assert.equal(formatRemainingText([]), "Còn 0 việc chưa hoàn thành");
});

runTest("luong tong hop: xoa, them moi va danh dau khong trung ID", () => {
  let tasks = createInitialTasks();
  tasks = deleteTask(tasks, 1);
  const added = addTask(tasks, "Nộp bài lên GitHub");
  assert.equal(added.added, true);
  assert.equal(added.tasks[added.tasks.length - 1].id, 4);
  tasks = toggleTask(added.tasks, 4);
  assert.equal(countRemaining(tasks), 2);
});

console.log(`Tat ca nhom kiem thu todo deu dat (${passed}/${passed}).`);