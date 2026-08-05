let total = "0";
let runningTotal = 0;
let previousSymbol = null;

const screen = document.querySelector(".screen");

function buttonClick(value) {
  if (isNaN(parseInt(value))) {
    handleSymbol(value);
  } else {
    handleNumber(value);
  }
  rerender();
}

function handleNumber(number) {
  if (total === "0") {
    total = number;
  } else {
    total = total + number;
  }
}

function handleMath(value) {
  if (total === "0") {
    return;
  }
  const intTotal = parseInt(total);
  if (runningTotal === 0) {
    runningTotal = intTotal;
  } else {
    mathOperation(intTotal);
  }
  previousSymbol = value;
  total = "0";
}

function mathOperation(intTotal) {
  if (previousSymbol === "+") {
    runningTotal = runningTotal + intTotal;
  } else if (previousSymbol === "-") {
    runningTotal = runningTotal - intTotal;
  } else if (previousSymbol === "×") {
    runningTotal = runningTotal * intTotal;
  } else if (previousSymbol === "÷") {
    runningTotal = runningTotal / intTotal;
  }
}

function handleSymbol(symbol) {
  switch (symbol) {
    case "C":
      total = "0";
      break;
    case "=":
      if (previousSymbol === null) {
        return;
      }
      mathOperation(parseInt(total));
      previousSymbol = null;
      total = "" + runningTotal;
      runningTotal = 0;
      break;
    case "←":
      if (total.length === 1) {
        total = "0";
      } else {
        total = total.substring(0, total.length - 1);
      }
      break;
    case "+":
    case "-":
    case "×":
    case "÷":
      handleMath(symbol);
      break;
  }
}

function init() {
  document.querySelector(".calculator-buttons").addEventListener("click", function (event) {
    buttonClick(event.target.innerText);
  });
}

function rerender() {
  screen.innerText = total;
}

init();
