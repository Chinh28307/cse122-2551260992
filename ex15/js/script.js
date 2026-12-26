function createCalculatorController(evaluator, elements) {
  const state = {
    expression: "",
    displayResult: "0",
    justEvaluated: false,
    hasError: false,
  };

  function updateDisplay() {
    elements.expressionEl.textContent = evaluator.formatExpressionForDisplay(
      state.expression
    );
    elements.resultEl.textContent = state.displayResult;
    elements.resultEl.classList.toggle("co-loi", state.hasError);
    elements.expressionEl.scrollLeft = elements.expressionEl.scrollWidth;
  }

  function clearAll() {
    state.expression = "";
    state.displayResult = "0";
    state.justEvaluated = false;
    state.hasError = false;
    updateDisplay();
  }

  function appendDigit(digit) {
    if (!digit || digit < "0" || digit > "9") {
      return;
    }

    if (state.hasError || state.justEvaluated) {
      state.expression = digit;
      state.displayResult = "0";
      state.justEvaluated = false;
      state.hasError = false;
      updateDisplay();
      return;
    }

    const lastChar = state.expression[state.expression.length - 1] || "";
    if (lastChar === "%") {
      return;
    }

    const segment = evaluator.getCurrentNumberSegment(state.expression);
    if (segment === "0") {
      if (digit === "0") {
        return;
      }
      state.expression = state.expression.slice(0, -1) + digit;
    } else {
      state.expression += digit;
    }

    updateDisplay();
  }

  function appendDecimal() {
    if (state.hasError || state.justEvaluated) {
      state.expression = "0.";
      state.displayResult = "0";
      state.justEvaluated = false;
      state.hasError = false;
      updateDisplay();
      return;
    }

    if (!evaluator.canAppendDecimal(state.expression)) {
      return;
    }

    const lastChar = state.expression[state.expression.length - 1] || "";
    if (!lastChar || lastChar === "(" || evaluator.hasTrailingOperator(state.expression)) {
      state.expression += "0.";
    } else {
      state.expression += ".";
    }

    updateDisplay();
  }

  function appendOperator(op) {
    if (op !== "+" && op !== "-" && op !== "*" && op !== "/" && op !== "%") {
      return;
    }

    if (state.hasError) {
      state.expression = "";
      state.displayResult = "0";
      state.hasError = false;
    }

    if (state.justEvaluated) {
      state.expression = state.displayResult;
      state.justEvaluated = false;
    }

    const lastChar = state.expression[state.expression.length - 1] || "";

    if (op === "%") {
      const canPercent =
        (lastChar >= "0" && lastChar <= "9") ||
        lastChar === ")" ||
        lastChar === "%";
      if (!canPercent) {
        return;
      }
      state.expression += "%";
      updateDisplay();
      return;
    }

    if (!lastChar) {
      if (op === "-") {
        state.expression = "-";
        updateDisplay();
      }
      return;
    }

    if (lastChar === "(") {
      if (op === "-") {
        state.expression += "-";
        updateDisplay();
      }
      return;
    }

    if (evaluator.hasTrailingOperator(state.expression)) {
      const prevChar = state.expression[state.expression.length - 2] || "";
      if (prevChar === "(" || state.expression === "-") {
        if (op === "-") {
          return;
        }
        if (state.expression === "-") {
          state.expression = "";
          updateDisplay();
        }
        return;
      }
      state.expression = state.expression.slice(0, -1) + op;
      updateDisplay();
      return;
    }

    state.expression += op;
    updateDisplay();
  }

  function appendSmartParen() {
    if (state.hasError || state.justEvaluated) {
      state.expression = "(";
      state.displayResult = "0";
      state.justEvaluated = false;
      state.hasError = false;
      updateDisplay();
      return;
    }

    state.expression += evaluator.getNextParenthesis(state.expression);
    updateDisplay();
  }

  function appendExplicitParen(paren) {
    if (paren === "(") {
      if (state.hasError || state.justEvaluated) {
        state.expression = "(";
        state.displayResult = "0";
        state.justEvaluated = false;
        state.hasError = false;
      } else {
        state.expression += "(";
      }
      updateDisplay();
      return;
    }

    if (paren === ")" && !state.hasError && !state.justEvaluated) {
      if (evaluator.getNextParenthesis(state.expression) === ")") {
        state.expression += ")";
        updateDisplay();
      }
    }
  }

  function backspace() {
    if (state.hasError || state.justEvaluated) {
      clearAll();
      return;
    }

    state.expression = state.expression.slice(0, -1);
    updateDisplay();
  }

  function calculate() {
    if (!state.expression) {
      return;
    }

    try {
      const value = evaluator.evaluateExpression(state.expression);
      state.displayResult = evaluator.formatResult(value);
      state.justEvaluated = true;
      state.hasError = false;
    } catch (error) {
      state.displayResult =
        error instanceof Error && error.message ? error.message : "Lỗi biểu thức";
      state.justEvaluated = false;
      state.hasError = true;
    }

    updateDisplay();
  }

  return {
    updateDisplay,
    clearAll,
    appendDigit,
    appendDecimal,
    appendOperator,
    appendSmartParen,
    appendExplicitParen,
    backspace,
    calculate,
  };
}

function initCalculatorButtons(keypadEl, controller) {
  if (!keypadEl || !controller) {
    return;
  }

  keypadEl.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button || !keypadEl.contains(button)) {
      return;
    }

    const action = button.dataset.action;
    const value = button.dataset.value || "";

    if (action === "digit") {
      controller.appendDigit(value);
    } else if (action === "decimal") {
      controller.appendDecimal();
    } else if (action === "op") {
      controller.appendOperator(value);
    } else if (action === "paren") {
      controller.appendSmartParen();
    } else if (action === "clear") {
      controller.clearAll();
    } else if (action === "equals") {
      controller.calculate();
    }
  });
}

function initKeyboardShortcuts(controller) {
  if (!controller) {
    return;
  }

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    const key = event.key;

    if (key >= "0" && key <= "9") {
      controller.appendDigit(key);
    } else if (key === ".") {
      controller.appendDecimal();
    } else if (key === "+" || key === "-" || key === "*" || key === "/" || key === "%") {
      event.preventDefault();
      controller.appendOperator(key);
    } else if (key === "(" || key === ")") {
      controller.appendExplicitParen(key);
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      controller.calculate();
    } else if (key === "Backspace") {
      event.preventDefault();
      controller.backspace();
    } else if (key === "Escape" || key === "c" || key === "C") {
      controller.clearAll();
    }
  });
}

function initCalculator() {
  const evaluator = window.CalculatorEvaluator;
  const expressionEl = document.querySelector(".phep-tinh");
  const resultEl = document.querySelector(".ket-qua");
  const keypadEl = document.querySelector(".luoi-phim");

  if (!evaluator || !expressionEl || !resultEl || !keypadEl) {
    return;
  }

  const controller = createCalculatorController(evaluator, {
    expressionEl,
    resultEl,
  });

  controller.updateDisplay();
  initCalculatorButtons(keypadEl, controller);
  initKeyboardShortcuts(controller);
}

document.addEventListener("DOMContentLoaded", () => {
  initCalculator();
});