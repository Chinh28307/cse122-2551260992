const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 100;
const MIN_PASSWORD_LENGTH = 6;
const MAX_PASSWORD_LENGTH = 128;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function validateFullName(rawValue) {
  const name =
    typeof rawValue === "string" ? rawValue.trim().replace(/\s+/g, " ") : "";

  if (!name) {
    return { valid: false, message: "Vui lòng nhập họ và tên" };
  }
  if (name.length < MIN_NAME_LENGTH) {
    return {
      valid: false,
      message: `Họ và tên phải có ít nhất ${MIN_NAME_LENGTH} ký tự`,
    };
  }
  if (name.length > MAX_NAME_LENGTH) {
    return {
      valid: false,
      message: `Họ và tên tối đa ${MAX_NAME_LENGTH} ký tự`,
    };
  }
  return { valid: true, message: "Hợp lệ" };
}

function validateEmail(rawValue) {
  const email = typeof rawValue === "string" ? rawValue.trim() : "";

  if (!email) {
    return { valid: false, message: "Vui lòng nhập địa chỉ email" };
  }
  if (/\s/.test(email)) {
    return { valid: false, message: "Email không được chứa khoảng trắng" };
  }

  const parts = email.split("@");
  if (parts.length === 1) {
    return { valid: false, message: "Email không hợp lệ (thiếu ký tự @)" };
  }
  if (parts.length > 2) {
    return {
      valid: false,
      message: "Email không hợp lệ (chỉ được có một ký tự @)",
    };
  }

  const localPart = parts[0];
  const domainPart = parts[1];

  if (!localPart) {
    return {
      valid: false,
      message: "Email không hợp lệ (thiếu phần tên trước @)",
    };
  }
  if (!domainPart) {
    return { valid: false, message: "Email không hợp lệ (thiếu tên miền)" };
  }
  if (
    localPart.startsWith(".") ||
    localPart.endsWith(".") ||
    localPart.includes("..")
  ) {
    return {
      valid: false,
      message: "Email không hợp lệ (dấu chấm đặt sai vị trí)",
    };
  }
  if (!domainPart.includes(".")) {
    return {
      valid: false,
      message: "Email không hợp lệ (tên miền thiếu đuôi như .vn, .com)",
    };
  }

  const domainLabels = domainPart.split(".");
  const hasInvalidLabel = domainLabels.some(
    (label) => !label || label.startsWith("-") || label.endsWith("-")
  );
  if (hasInvalidLabel || !EMAIL_REGEX.test(email)) {
    return {
      valid: false,
      message: "Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)",
    };
  }

  return { valid: true, message: "Hợp lệ" };
}

function validatePassword(rawValue) {
  const password = typeof rawValue === "string" ? rawValue : "";

  if (!password) {
    return { valid: false, message: "Vui lòng nhập mật khẩu" };
  }
  if (password.trim().length === 0) {
    return {
      valid: false,
      message: "Mật khẩu không được chỉ chứa khoảng trắng",
    };
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return {
      valid: false,
      message: `Mật khẩu phải có ít nhất ${MIN_PASSWORD_LENGTH} ký tự`,
    };
  }
  if (password.length > MAX_PASSWORD_LENGTH) {
    return {
      valid: false,
      message: `Mật khẩu tối đa ${MAX_PASSWORD_LENGTH} ký tự`,
    };
  }
  return { valid: true, message: "Hợp lệ" };
}

function validateConfirmPassword(rawConfirm, rawPassword) {
  const confirm = typeof rawConfirm === "string" ? rawConfirm : "";
  const password = typeof rawPassword === "string" ? rawPassword : "";

  if (!confirm) {
    return { valid: false, message: "Vui lòng xác nhận lại mật khẩu" };
  }
  if (confirm !== password) {
    return { valid: false, message: "Mật khẩu xác nhận không khớp" };
  }
  return { valid: true, message: "Hợp lệ" };
}

function validateAllFields(values) {
  const safeValues = values && typeof values === "object" ? values : {};
  const results = {
    fullName: validateFullName(safeValues.fullName),
    email: validateEmail(safeValues.email),
    password: validatePassword(safeValues.password),
    confirmPassword: validateConfirmPassword(
      safeValues.confirmPassword,
      safeValues.password
    ),
  };

  const isValid =
    results.fullName.valid &&
    results.email.valid &&
    results.password.valid &&
    results.confirmPassword.valid;

  return { isValid, results };
}

function applyFieldState(inputEl, feedbackEl, result) {
  if (!inputEl || !feedbackEl || !result) {
    return;
  }

  inputEl.classList.remove("ok", "loi");

  if (result.valid) {
    inputEl.classList.add("ok");
    inputEl.setAttribute("aria-invalid", "false");
    feedbackEl.className = "tb ok";
    feedbackEl.textContent = `✓ ${result.message}`;
  } else {
    inputEl.classList.add("loi");
    inputEl.setAttribute("aria-invalid", "true");
    feedbackEl.className = "tb loi";
    feedbackEl.textContent = `✗ ${result.message}`;
  }
}

function setSummaryMessage(summaryEl, message) {
  if (!summaryEl) {
    return;
  }
  summaryEl.textContent = message;
  summaryEl.hidden = !message;
}

function initFieldListeners(fields, summaryEl) {
  if (
    !fields ||
    !fields.fullName ||
    !fields.email ||
    !fields.password ||
    !fields.confirmPassword
  ) {
    return;
  }

  fields.fullName.input.addEventListener("input", () => {
    setSummaryMessage(summaryEl, "");
    applyFieldState(
      fields.fullName.input,
      fields.fullName.feedback,
      validateFullName(fields.fullName.input.value)
    );
  });

  fields.email.input.addEventListener("input", () => {
    setSummaryMessage(summaryEl, "");
    applyFieldState(
      fields.email.input,
      fields.email.feedback,
      validateEmail(fields.email.input.value)
    );
  });

  fields.password.input.addEventListener("input", () => {
    setSummaryMessage(summaryEl, "");
    applyFieldState(
      fields.password.input,
      fields.password.feedback,
      validatePassword(fields.password.input.value)
    );

    const confirmInput = fields.confirmPassword.input;
    const confirmTouched =
      confirmInput.value.length > 0 ||
      confirmInput.classList.contains("ok") ||
      confirmInput.classList.contains("loi");

    if (confirmTouched) {
      applyFieldState(
        confirmInput,
        fields.confirmPassword.feedback,
        validateConfirmPassword(confirmInput.value, fields.password.input.value)
      );
    }
  });

  fields.confirmPassword.input.addEventListener("input", () => {
    setSummaryMessage(summaryEl, "");
    applyFieldState(
      fields.confirmPassword.input,
      fields.confirmPassword.feedback,
      validateConfirmPassword(
        fields.confirmPassword.input.value,
        fields.password.input.value
      )
    );
  });
}

function initFormSubmit(formEl, fields, summaryEl) {
  if (!formEl || !fields) {
    return;
  }

  const orderedKeys = ["fullName", "email", "password", "confirmPassword"];

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();

    const validation = validateAllFields({
      fullName: fields.fullName.input.value,
      email: fields.email.input.value,
      password: fields.password.input.value,
      confirmPassword: fields.confirmPassword.input.value,
    });

    let firstInvalidInput = null;

    for (let i = 0; i < orderedKeys.length; i += 1) {
      const key = orderedKeys[i];
      const field = fields[key];
      const result = validation.results[key];
      applyFieldState(field.input, field.feedback, result);

      if (!result.valid && !firstInvalidInput) {
        firstInvalidInput = field.input;
      }
    }

    if (!validation.isValid) {
      setSummaryMessage(summaryEl, "");
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
      return;
    }

    const cleanName = fields.fullName.input.value.trim().replace(/\s+/g, " ");
    const cleanEmail = fields.email.input.value.trim();
    setSummaryMessage(
      summaryEl,
      `✓ Dữ liệu hợp lệ! Đã hoàn tất kiểm tra đăng ký cho ${cleanName} (${cleanEmail}).`
    );
  });
}

function initFormValidation() {
  const formEl = document.querySelector(".the-dk");
  const fullNameInput = document.getElementById("ho-ten");
  const fullNameFeedback = document.getElementById("tb-ho-ten");
  const emailInput = document.getElementById("email");
  const emailFeedback = document.getElementById("tb-email");
  const passwordInput = document.getElementById("mat-khau");
  const passwordFeedback = document.getElementById("tb-mat-khau");
  const confirmInput = document.getElementById("xac-nhan-mat-khau");
  const confirmFeedback = document.getElementById("tb-xac-nhan-mat-khau");
  const summaryEl = document.getElementById("thong-bao-tong");

  if (
    !formEl ||
    !fullNameInput ||
    !fullNameFeedback ||
    !emailInput ||
    !emailFeedback ||
    !passwordInput ||
    !passwordFeedback ||
    !confirmInput ||
    !confirmFeedback
  ) {
    return;
  }

  const fields = {
    fullName: { input: fullNameInput, feedback: fullNameFeedback },
    email: { input: emailInput, feedback: emailFeedback },
    password: { input: passwordInput, feedback: passwordFeedback },
    confirmPassword: { input: confirmInput, feedback: confirmFeedback },
  };

  initFieldListeners(fields, summaryEl);
  initFormSubmit(formEl, fields, summaryEl);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    MIN_NAME_LENGTH,
    MAX_NAME_LENGTH,
    MIN_PASSWORD_LENGTH,
    MAX_PASSWORD_LENGTH,
    EMAIL_REGEX,
    validateFullName,
    validateEmail,
    validatePassword,
    validateConfirmPassword,
    validateAllFields,
  };
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    initFormValidation();
  });
}