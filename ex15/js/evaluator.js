function normalizeExpression(raw) {
  if (typeof raw !== "string") {
    return "";
  }
  return raw
    .replace(/\s+/g, "")
    .replace(/−|–|—/g, "-")
    .replace(/×/g, "*")
    .replace(/÷/g, "/");
}

function isBinaryOperator(ch) {
  return ch === "+" || ch === "-" || ch === "*" || ch === "/";
}

function tokenize(raw) {
  const expr = normalizeExpression(raw);
  if (!expr) {
    return [];
  }

  const rawTokens = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    if ((ch >= "0" && ch <= "9") || ch === ".") {
      let numStr = "";
      let dotCount = 0;

      while (
        i < expr.length &&
        ((expr[i] >= "0" && expr[i] <= "9") || expr[i] === ".")
      ) {
        if (expr[i] === ".") {
          dotCount += 1;
          if (dotCount > 1) {
            throw new Error("Số không hợp lệ");
          }
        }
        numStr += expr[i];
        i += 1;
      }

      if (numStr === ".") {
        throw new Error("Số không hợp lệ");
      }

      const value = Number(numStr);
      if (!Number.isFinite(value)) {
        throw new Error("Số vượt phạm vi");
      }

      rawTokens.push({ type: "number", value });
      continue;
    }

    if (isBinaryOperator(ch)) {
      rawTokens.push({ type: "op", value: ch });
      i += 1;
      continue;
    }

    if (ch === "%") {
      rawTokens.push({ type: "percent", value: "%" });
      i += 1;
      continue;
    }

    if (ch === "(") {
      rawTokens.push({ type: "lparen", value: "(" });
      i += 1;
      continue;
    }

    if (ch === ")") {
      rawTokens.push({ type: "rparen", value: ")" });
      i += 1;
      continue;
    }

    throw new Error("Ký tự không hợp lệ");
  }

  // Hỗ trợ nhân ngầm hợp lệ quanh dấu ngoặc: 2(3+4), (2+3)(4+5), (2+3)4
  const tokens = [];
  for (let idx = 0; idx < rawTokens.length; idx += 1) {
    const curr = rawTokens[idx];
    const prev = tokens[tokens.length - 1];

    if (prev) {
      const needMulBeforeLParen =
        (prev.type === "number" || prev.type === "rparen") &&
        curr.type === "lparen";
      const needMulAfterRParen =
        prev.type === "rparen" && curr.type === "number";

      if (needMulBeforeLParen || needMulAfterRParen) {
        tokens.push({ type: "op", value: "*" });
      }
    }

    tokens.push(curr);
  }

  return tokens;
}

function evaluateExpression(raw) {
  const tokens = tokenize(raw);
  if (tokens.length === 0) {
    return 0;
  }

  let pos = 0;

  function peek() {
    return tokens[pos];
  }

  function consume() {
    const token = tokens[pos];
    pos += 1;
    return token;
  }

  function parseExpression() {
    let left = parseTerm();

    while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const right = parseTerm();
      left = op === "+" ? left + right : left - right;
    }

    return left;
  }

  function parseTerm() {
    let left = parseUnary();

    while (peek() && peek().type === "op" && (peek().value === "*" || peek().value === "/")) {
      const op = consume().value;
      const right = parseUnary();

      if (op === "/") {
        if (right === 0) {
          throw new Error("Không thể chia cho 0");
        }
        left /= right;
      } else {
        left *= right;
      }
    }

    return left;
  }

  function parseUnary() {
    const token = peek();
    if (token && token.type === "op" && (token.value === "+" || token.value === "-")) {
      consume();
      const operand = parseUnary();
      return token.value === "-" ? -operand : operand;
    }
    return parsePostfix();
  }

  function parsePostfix() {
    let value = parsePrimary();

    while (peek() && peek().type === "percent") {
      consume();
      value /= 100;
    }

    return value;
  }

  function parsePrimary() {
    const token = peek();
    if (!token) {
      throw new Error("Biểu thức chưa hoàn chỉnh");
    }

    if (token.type === "number") {
      consume();
      return token.value;
    }

    if (token.type === "lparen") {
      consume();
      if (peek() && peek().type === "rparen") {
        throw new Error("Ngoặc rỗng không hợp lệ");
      }
      const inner = parseExpression();
      const closing = peek();
      if (!closing || closing.type !== "rparen") {
        throw new Error("Thiếu dấu ngoặc đóng");
      }
      consume();
      return inner;
    }

    throw new Error("Biểu thức không hợp lệ");
  }

  const result = parseExpression();

  if (pos !== tokens.length) {
    const extra = peek();
    if (extra && extra.type === "rparen") {
      throw new Error("Thừa dấu ngoặc đóng");
    }
    throw new Error("Biểu thức không hợp lệ");
  }

  if (!Number.isFinite(result)) {
    throw new Error("Kết quả vượt phạm vi");
  }

  return result;
}

function formatResult(value) {
  if (!Number.isFinite(value)) {
    throw new Error("Kết quả vượt phạm vi");
  }
  if (value === 0 || Object.is(value, -0)) {
    return "0";
  }

  const cleaned = Number(value.toPrecision(12));
  if (cleaned === 0 || Object.is(cleaned, -0)) {
    return "0";
  }

  if (Math.abs(cleaned) >= 1e12 || Math.abs(cleaned) < 1e-9) {
    return cleaned.toExponential(6).replace(/\.?0+e/, "e");
  }

  return String(cleaned);
}

function formatExpressionForDisplay(raw) {
  const expr = normalizeExpression(raw);
  if (!expr) {
    return "";
  }

  let output = "";
  for (let i = 0; i < expr.length; i += 1) {
    const ch = expr[i];
    const prev = i > 0 ? expr[i - 1] : "";

    if (ch === "*") {
      output += " × ";
    } else if (ch === "/") {
      output += " ÷ ";
    } else if (ch === "+") {
      const isUnaryPlus = !prev || prev === "(" || isBinaryOperator(prev);
      output += isUnaryPlus ? "+" : " + ";
    } else if (ch === "-") {
      const isUnaryMinus = !prev || prev === "(" || isBinaryOperator(prev);
      output += isUnaryMinus ? "−" : " − ";
    } else {
      output += ch;
    }
  }

  return output.trim();
}

function getNextParenthesis(raw) {
  const expr = normalizeExpression(raw);
  let openCount = 0;
  let closeCount = 0;

  for (let i = 0; i < expr.length; i += 1) {
    if (expr[i] === "(") {
      openCount += 1;
    } else if (expr[i] === ")") {
      closeCount += 1;
    }
  }

  const lastChar = expr[expr.length - 1] || "";
  const canClose =
    openCount > closeCount &&
    ((lastChar >= "0" && lastChar <= "9") ||
      lastChar === "." ||
      lastChar === ")" ||
      lastChar === "%");

  return canClose ? ")" : "(";
}

function getCurrentNumberSegment(raw) {
  const expr = normalizeExpression(raw);
  let idx = expr.length - 1;
  while (idx >= 0 && ((expr[idx] >= "0" && expr[idx] <= "9") || expr[idx] === ".")) {
    idx -= 1;
  }
  return expr.slice(idx + 1);
}

function canAppendDecimal(raw) {
  const expr = normalizeExpression(raw);
  const lastChar = expr[expr.length - 1] || "";
  if (lastChar === ")" || lastChar === "%") {
    return false;
  }
  return !getCurrentNumberSegment(expr).includes(".");
}

function hasTrailingOperator(raw) {
  const expr = normalizeExpression(raw);
  const lastChar = expr[expr.length - 1] || "";
  return isBinaryOperator(lastChar);
}

const CalculatorEvaluator = {
  normalizeExpression,
  tokenize,
  evaluateExpression,
  formatResult,
  formatExpressionForDisplay,
  getNextParenthesis,
  getCurrentNumberSegment,
  canAppendDecimal,
  hasTrailingOperator,
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = CalculatorEvaluator;
}

if (typeof window !== "undefined") {
  window.CalculatorEvaluator = CalculatorEvaluator;
}