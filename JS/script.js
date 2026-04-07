const display = document.getElementById("display");
let currentExpression = "";

function appendNumber(number) {
  currentExpression += number;
  updateDisplay();
}

function appendOperator(operator) {
  if (currentExpression === "") return;

  const lastChar = currentExpression.slice(-1);
  if (["+", "-", "*", "/", "%"].includes(lastChar)) {
    currentExpression = currentExpression.slice(0, -1) + operator;
  } else {
    currentExpression += operator;
  }
  updateDisplay();
}

function clearDisplay() {
  currentExpression = "";
  updateDisplay();
}

function deleteLast() {
  currentExpression = currentExpression.toString().slice(0, -1);
  updateDisplay();
}

function calculate() {
  try {
    if (currentExpression !== "") {
      let result = eval(currentExpression);

      if (!Number.isInteger(result)) {
        result = parseFloat(result.toFixed(8));
      }

      currentExpression = result.toString();
      updateDisplay();
    }
  } catch (error) {
    display.value = "خطأ";
    setTimeout(() => clearDisplay(), 1500);
  }
}

function updateDisplay() {
  let formattedExpression = currentExpression
    .replace(/\*/g, "×")
    .replace(/\//g, "÷");
  display.value = formattedExpression || "0";
}
