const assert = require("node:assert/strict");
const {
  MAX_NAME_LENGTH,
  MAX_PASSWORD_LENGTH,
  validateFullName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateAllFields,
} = require("../js/script.js");

let passed = 0;

function runTest(name, fn) {
  fn();
  passed += 1;
}

runTest("validateFullName tu choi chuoi rong va chi chua khoang trang", () => {
  assert.equal(validateFullName("").valid, false);
  assert.equal(validateFullName("    ").valid, false);
});

runTest("validateFullName tu choi ten chi co 1 ky tu", () => {
  const result = validateFullName(" A ");
  assert.equal(result.valid, false);
  assert.ok(result.message.includes("2"));
});

runTest("validateFullName chap nhan ten 2 ky tu va ten tieng Viet co dau", () => {
  assert.deepEqual(validateFullName("An"), { valid: true, message: "Hợp lệ" });
  assert.deepEqual(validateFullName("Nguyễn Văn An"), {
    valid: true,
    message: "Hợp lệ",
  });
});

runTest("validateFullName tu choi ten vuot qua MAX_NAME_LENGTH", () => {
  const result = validateFullName("A".repeat(MAX_NAME_LENGTH + 1));
  assert.equal(result.valid, false);
});

runTest("validateEmail tu choi chuoi rong va khoang trang", () => {
  assert.equal(validateEmail("").valid, false);
  assert.equal(validateEmail("   ").valid, false);
});

runTest("validateEmail tu choi email thieu ky tu @", () => {
  const result = validateEmail("an.nv.tlu.edu.vn");
  assert.equal(result.valid, false);
  assert.ok(result.message.includes("@"));
});

runTest("validateEmail tu choi email chua khoang trang ben trong", () => {
  assert.equal(validateEmail("an nv@tlu.edu.vn").valid, false);
});

runTest("validateEmail tu choi email thieu phan ten truoc @", () => {
  assert.equal(validateEmail("@tlu.edu.vn").valid, false);
});

runTest("validateEmail tu choi email thieu ten mien sau @", () => {
  const result = validateEmail("an.nv@");
  assert.equal(result.valid, false);
  assert.equal(result.message, "Email không hợp lệ (thiếu tên miền)");
});

runTest("validateEmail tu choi email co nhieu ky tu @", () => {
  assert.equal(validateEmail("an@nv@tlu.edu.vn").valid, false);
});

runTest("validateEmail tu choi dau cham va dau gach noi sai vi tri", () => {
  assert.equal(validateEmail(".an@tlu.edu.vn").valid, false);
  assert.equal(validateEmail("an..nv@tlu.edu.vn").valid, false);
  assert.equal(validateEmail("an.nv@tlu..edu.vn").valid, false);
  assert.equal(validateEmail("an.nv@-tlu.edu.vn").valid, false);
});

runTest("validateEmail tu choi ten mien thieu duoi hoac duoi qua ngan", () => {
  assert.equal(validateEmail("an.nv@tlu").valid, false);
  assert.equal(validateEmail("an.nv@tlu.a").valid, false);
});

runTest("validateEmail chap nhan email hop le", () => {
  assert.deepEqual(validateEmail("an.nv@tlu.edu.vn"), {
    valid: true,
    message: "Hợp lệ",
  });
  assert.deepEqual(validateEmail(" user_01+tag@sub.domain.vn "), {
    valid: true,
    message: "Hợp lệ",
  });
});

runTest("validatePassword tu choi chuoi rong va chi gom khoang trang", () => {
  assert.equal(validatePassword("").valid, false);
  assert.equal(validatePassword("      ").valid, false);
});

runTest("validatePassword tu choi mat khau duoi 6 ky tu", () => {
  const result = validatePassword("12345");
  assert.equal(result.valid, false);
  assert.equal(result.message, "Mật khẩu phải có ít nhất 6 ký tự");
});

runTest("validatePassword chap nhan bien 6 ky tu va tu choi qua gioi han", () => {
  assert.deepEqual(validatePassword("123456"), {
    valid: true,
    message: "Hợp lệ",
  });
  assert.equal(validatePassword("a".repeat(MAX_PASSWORD_LENGTH + 1)).valid, false);
});

runTest("validateConfirmPassword tu choi o xac nhan rong", () => {
  assert.equal(validateConfirmPassword("", "123456").valid, false);
});

runTest("validateConfirmPassword tu choi khi khac hoa thuong hoac lech khoang trang", () => {
  assert.equal(validateConfirmPassword("abc123", "Abc123").valid, false);
  assert.equal(validateConfirmPassword("123456 ", "123456").valid, false);
});

runTest("validateConfirmPassword chap nhan khi khop chinh xac", () => {
  assert.deepEqual(validateConfirmPassword("Secure#1", "Secure#1"), {
    valid: true,
    message: "Hợp lệ",
  });
});

runTest("validateAllFields tra ve isValid false khi co truong loi", () => {
  const check = validateAllFields({
    fullName: "Nguyễn Văn An",
    email: "an.nv@",
    password: "123",
    confirmPassword: "123",
  });
  assert.equal(check.isValid, false);
  assert.equal(check.results.fullName.valid, true);
  assert.equal(check.results.email.valid, false);
  assert.equal(check.results.password.valid, false);
  assert.equal(check.results.confirmPassword.valid, true);
});

runTest("validateAllFields tra ve isValid true khi ca 4 truong deu hop le", () => {
  const check = validateAllFields({
    fullName: "Nguyễn Văn An",
    email: "an.nv@tlu.edu.vn",
    password: "secret123",
    confirmPassword: "secret123",
  });
  assert.equal(check.isValid, true);
});

console.log(`Tat ca nhom kiem thu validation deu dat (${passed}/${passed}).`);