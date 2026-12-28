const assert = require("node:assert/strict");
const {
  evaluateExpression,
  formatResult,
  formatExpressionForDisplay,
  getNextParenthesis,
  canAppendDecimal,
} = require("../js/evaluator.js");

function testEvaluate(expr, expected) {
  const actual = formatResult(evaluateExpression(expr));
  assert.equal(actual, expected, `Biểu thức "${expr}" mong đợi "${expected}", nhận "${actual}"`);
}

function testThrows(expr, expectedMessage) {
  assert.throws(
    () => evaluateExpression(expr),
    (err) => err instanceof Error && err.message === expectedMessage,
    `Biểu thức "${expr}" phải ném lỗi "${expectedMessage}"`
  );
}

// Kiểm tra độ ưu tiên toán tử & ví dụ đặc tả
testEvaluate("12 + 8 × 3", "36");
testEvaluate("(12 + 8) × 3", "60");
testEvaluate("20 ÷ 4 − 2", "3");
testEvaluate("0.1 + 0.2", "0.3");
testEvaluate("-5 + 3", "-2");
testEvaluate("10 − -3", "13");
testEvaluate("−50%", "-0.5");
testEvaluate("200 × 15%", "30");
testEvaluate("(20 + 30)%", "0.5");
testEvaluate("2(3 + 4)", "14");
testEvaluate("(2 + 3)(4 + 5)", "45");
testEvaluate(".5 + .5", "1");
testEvaluate("0 × -5", "0");
testEvaluate("1000000 × 1000000", "1e+12");

// Kiểm tra các ca biên & báo lỗi an toàn
testThrows("10 ÷ 0", "Không thể chia cho 0");
testThrows("5 / (3 - 3)", "Không thể chia cho 0");
testThrows("()", "Ngoặc rỗng không hợp lệ");
testThrows("((1 + 2)", "Thiếu dấu ngoặc đóng");
testThrows("1 + 2)", "Thừa dấu ngoặc đóng");
testThrows("12 +", "Biểu thức chưa hoàn chỉnh");
testThrows("1.2.3 + 4", "Số không hợp lệ");
testThrows("5%2", "Biểu thức không hợp lệ");
testThrows("alert(1)", "Ký tự không hợp lệ");

// Kiểm tra định dạng hiển thị, dấu ngoặc thông minh & dấu thập phân
assert.equal(formatExpressionForDisplay("12+8*3"), "12 + 8 × 3");
assert.equal(formatExpressionForDisplay("-5+3"), "−5 + 3");
assert.equal(getNextParenthesis(""), "(");
assert.equal(getNextParenthesis("(12+8"), ")");
assert.equal(getNextParenthesis("(12+"), "(");
assert.equal(canAppendDecimal("12.3"), false);
assert.equal(canAppendDecimal("12.3+4"), true);
assert.equal(canAppendDecimal("50%"), false);

console.log("Tat ca kiem thu evaluator deu dat (31/31).");