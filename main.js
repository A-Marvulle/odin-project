const display = document.querySelector(".calculator__display");

const buttonsNumber = document.querySelectorAll(".number");
const buttonsCalc = document.querySelectorAll(".calc");

const buttonClear = document.querySelector(".clear");
const buttonBackspace = document.querySelector(".backspace");

let firstNumber = "";
let secondNumber = "";
let currentOperator = null;
let showingResult = false;

display.textContent = "0";

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    display.textContent = "Error";
    reset();
    return null;
  }

  return a / b;
}

function operate(a, b, operator) {
  switch (operator) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "*":
      return multiply(a, b);
    case "/":
      return divide(a, b);
  }
}

function updateDisplay() {
  if (currentOperator === null) {
    display.textContent = firstNumber || "0";
  } else {
    display.textContent = `${firstNumber}${currentOperator}${secondNumber}`;
  }
}

function reset() {
  firstNumber = "";
  secondNumber = "";
  currentOperator = null;
  showingResult = false;
}

buttonsNumber.forEach((button) => {
  button.addEventListener("click", () => {
    const number = button.textContent;

    if (showingResult && currentOperator === null) {
      reset();
    }

    if (currentOperator === null) {
      firstNumber += number;
    } else {
      secondNumber += number;
    }

    updateDisplay();
  });
});

buttonsCalc.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "=") {
      if (
        firstNumber === "" ||
        secondNumber === "" ||
        currentOperator === null
      ) {
        return;
      }

      const result = operate(
        Number(firstNumber),
        Number(secondNumber),
        currentOperator,
      );

      if (result === null) return;

      display.textContent = result;

      firstNumber = String(result);
      secondNumber = "";
      currentOperator = null;
      showingResult = true;

      return;
    }

    if (value === ".") {
      if (currentOperator === null) {
        if (!firstNumber.includes(".")) {
          firstNumber += firstNumber === "" ? "0." : ".";
        }
      } else {
        if (!secondNumber.includes(".")) {
          secondNumber += secondNumber === "" ? "0." : ".";
        }
      }

      updateDisplay();
      return;
    }

    if (firstNumber === "") return;

    if (currentOperator !== null && secondNumber !== "") {
      const result = operate(
        Number(firstNumber),
        Number(secondNumber),
        currentOperator,
      );

      if (result === null) return;

      firstNumber = String(result);
      secondNumber = "";
    }

    currentOperator = value;
    showingResult = false;
    updateDisplay();
  });
});

buttonBackspace.addEventListener("click", () => {
  if (showingResult) return;

  if (secondNumber !== "") {
    secondNumber = secondNumber.slice(0, -1);
  } else if (currentOperator !== null) {
    currentOperator = null;
  } else {
    firstNumber = firstNumber.slice(0, -1);
  }

  updateDisplay();
});

buttonClear.addEventListener("click", () => {
  reset();
  display.textContent = "0";
});
