const display = document.querySelector("#display");
const previousDisplay = document.querySelector("#previous-display");
const keys = document.querySelector("#calculator-keys");

let currentValue = "0";
let previousValue = null;
let selectedOperator = null;
let shouldStartNewNumber = false;
let lastOperator = null;
let lastOperand = null;
let statusText = "";

const operatorSymbols = {
  add: "+",
  subtract: "−",
  multiply: "×",
  divide: "÷"
};

function formatNumber(value) {
  if (!Number.isFinite(value)) return "Error";
  return String(Number.parseFloat(value.toPrecision(12)));
}

function render() {
  display.textContent = currentValue;
  previousDisplay.textContent = selectedOperator && previousValue !== null
    ? `${formatNumber(Number(previousValue))} ${operatorSymbols[selectedOperator]}`
    : statusText;
}

function resetCalculator() {
  currentValue = "0";
  previousValue = null;
  selectedOperator = null;
  shouldStartNewNumber = false;
  lastOperator = null;
  lastOperand = null;
  statusText = "";
  render();
}

function enterNumber(number) {
  if (currentValue === "Error" || shouldStartNewNumber) {
    currentValue = number;
    shouldStartNewNumber = false;
    statusText = "";
  } else if (currentValue === "0") {
    currentValue = number;
  } else if (currentValue.length < 14) {
    currentValue += number;
  }
  render();
}

function enterDecimal() {
  if (currentValue === "Error" || shouldStartNewNumber) {
    currentValue = "0.";
    shouldStartNewNumber = false;
    statusText = "";
  } else if (!currentValue.includes(".")) {
    currentValue += ".";
  }
  render();
}

function calculate(left, right, operator) {
  switch (operator) {
    case "add": return left + right;
    case "subtract": return left - right;
    case "multiply": return left * right;
    case "divide": return right === 0 ? NaN : left / right;
    default: return right;
  }
}

function chooseOperator(operator) {
  if (currentValue === "Error") resetCalculator();

  const inputValue = Number(currentValue);

  if (selectedOperator && !shouldStartNewNumber && previousValue !== null) {
    const result = calculate(Number(previousValue), inputValue, selectedOperator);
    currentValue = formatNumber(result);
    if (currentValue === "Error") {
      statusText = "Không thể chia cho 0";
      previousValue = null;
      selectedOperator = null;
      shouldStartNewNumber = true;
      render();
      return;
    }
    previousValue = currentValue;
  } else {
    previousValue = currentValue;
  }

  selectedOperator = operator;
  shouldStartNewNumber = true;
  lastOperator = null;
  lastOperand = null;
  statusText = "";
  render();
}

function showResult() {
  if (currentValue === "Error") {
    resetCalculator();
    return;
  }

  let operator = selectedOperator;
  let left = previousValue;
  let right = currentValue;

  if (!operator && lastOperator && lastOperand !== null) {
    operator = lastOperator;
    left = currentValue;
    right = lastOperand;
  }

  if (!operator || left === null) return;

  const result = calculate(Number(left), Number(right), operator);
  if (!Number.isFinite(result)) {
    currentValue = "Error";
    statusText = "Không thể chia cho 0";
    previousValue = null;
    selectedOperator = null;
    shouldStartNewNumber = true;
    lastOperator = null;
    lastOperand = null;
    render();
    return;
  }

  currentValue = formatNumber(result);
  statusText = `${formatNumber(Number(left))} ${operatorSymbols[operator]} ${formatNumber(Number(right))} =`;
  lastOperator = operator;
  lastOperand = right;
  previousValue = null;
  selectedOperator = null;
  shouldStartNewNumber = true;
  render();
}

function applyAction(action) {
  switch (action) {
    case "clear":
      resetCalculator();
      break;
    case "decimal":
      enterDecimal();
      break;
    case "equals":
      showResult();
      break;
    case "backspace":
      if (currentValue === "Error" || shouldStartNewNumber) {
        currentValue = "0";
        shouldStartNewNumber = false;
        statusText = "";
      } else {
        currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : "0";
        if (currentValue === "-") currentValue = "0";
      }
      render();
      break;
    case "sign":
      if (currentValue !== "0" && currentValue !== "Error") {
        currentValue = currentValue.startsWith("-") ? currentValue.slice(1) : `-${currentValue}`;
      }
      render();
      break;
    case "percent":
      if (currentValue !== "Error") {
        currentValue = formatNumber(Number(currentValue) / 100);
        shouldStartNewNumber = true;
        statusText = "";
      }
      render();
      break;
    default:
      break;
  }
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.number !== undefined) {
    enterNumber(button.dataset.number);
  } else if (button.dataset.operator) {
    chooseOperator(button.dataset.operator);
  } else if (button.dataset.action) {
    applyAction(button.dataset.action);
  }
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9]$/.test(event.key)) {
    enterNumber(event.key);
    return;
  }

  if (event.key === ".") {
    enterDecimal();
    return;
  }

  const keyboardOperators = {
    "+": "add",
    "-": "subtract",
    "*": "multiply",
    "/": "divide"
  };

  if (keyboardOperators[event.key]) {
    event.preventDefault();
    chooseOperator(keyboardOperators[event.key]);
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    showResult();
  } else if (event.key === "Backspace") {
    applyAction("backspace");
  } else if (event.key === "Escape") {
    resetCalculator();
  } else if (event.key === "%") {
    applyAction("percent");
  }
});

render();
