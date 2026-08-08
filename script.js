/* =========================
   DISPLAY ELEMENTS
========================= */

const previousDisplay =
    document.getElementById("previousDisplay");

const currentDisplay =
    document.getElementById("currentDisplay");


/* =========================
   CALCULATOR VARIABLES
========================= */

let currentNumber = "";

let previousNumber = "";

let operator = null;

let shouldResetDisplay = false;


/* =========================
   UPDATE DISPLAY
========================= */

function updateDisplay() {

    currentDisplay.textContent =
        currentNumber || "0";

    previousDisplay.textContent =
        previousNumber && operator
            ? `${previousNumber} ${getDisplayOperator(operator)}`
            : "";

}


/* =========================
   DISPLAY OPERATOR
========================= */

function getDisplayOperator(operator) {

    const operators = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷",
        "%": "%"
    };

    return operators[operator] || operator;

}


/* =========================
   NUMBER INPUT
========================= */

function inputNumber(number) {

    if (shouldResetDisplay) {

        currentNumber = "";

        shouldResetDisplay = false;

    }


    // Prevent multiple decimal points

    if (
        number === "." &&
        currentNumber.includes(".")
    ) {
        return;
    }


    // Prevent leading zero

    if (
        currentNumber === "0" &&
        number !== "."
    ) {

        currentNumber = number;

    } else {

        currentNumber += number;

    }


    updateDisplay();

}


/* =========================
   OPERATOR INPUT
========================= */

function chooseOperator(selectedOperator) {

    if (currentNumber === "" &&
        previousNumber === "") {

        return;

    }


    // If operator already exists,
    // calculate previous operation first

    if (
        operator !== null &&
        currentNumber !== ""
    ) {

        calculate();

    }


    previousNumber =
        currentNumber;

    currentNumber = "";

    operator =
        selectedOperator;

    shouldResetDisplay = false;

    updateDisplay();

}


/* =========================
   CALCULATE
========================= */

function calculate() {

    if (
        previousNumber === "" ||
        currentNumber === "" ||
        operator === null
    ) {
        return;
    }


    const first =
        parseFloat(previousNumber);

    const second =
        parseFloat(currentNumber);

    let result;


    switch (operator) {

        case "+":
            result = first + second;
            break;


        case "-":
            result = first - second;
            break;


        case "*":
            result = first * second;
            break;


        case "/":

            if (second === 0) {

                currentNumber =
                    "Cannot divide by 0";

                previousNumber = "";

                operator = null;

                updateDisplay();

                return;

            }

            result = first / second;

            break;


        case "%":
            result = first % second;
            break;


        default:
            return;

    }


    // Avoid very long floating-point numbers

    result =
        Number(result.toFixed(10));


    currentNumber =
        String(result);

    previousNumber = "";

    operator = null;

    shouldResetDisplay = true;

    updateDisplay();

}


/* =========================
   CLEAR
========================= */

function clearCalculator() {

    currentNumber = "";

    previousNumber = "";

    operator = null;

    shouldResetDisplay = false;

    updateDisplay();

}


/* =========================
   DELETE
========================= */

function deleteNumber() {

    if (shouldResetDisplay) {

        clearCalculator();

        return;

    }


    currentNumber =
        currentNumber.slice(0, -1);


    updateDisplay();

}


/* =========================
   BUTTON EVENTS
========================= */

document.querySelectorAll(
    "[data-number]"
).forEach(button => {

    button.addEventListener(
        "click",
        () => {

            inputNumber(
                button.dataset.number
            );

        }
    );

});


/* =========================
   OPERATOR EVENTS
========================= */

document.querySelectorAll(
    "[data-operator]"
).forEach(button => {

    button.addEventListener(
        "click",
        () => {

            chooseOperator(
                button.dataset.operator
            );

        }
    );

});


/* =========================
   ACTION BUTTONS
========================= */

document.querySelector(
    '[data-action="clear"]'
).addEventListener(
    "click",
    clearCalculator
);


document.querySelector(
    '[data-action="delete"]'
).addEventListener(
    "click",
    deleteNumber
);


document.querySelector(
    '[data-action="calculate"]'
).addEventListener(
    "click",
    calculate
);


/* =========================
   KEYBOARD SUPPORT
========================= */

document.addEventListener(
    "keydown",
    (event) => {

        const key =
            event.key;


        // Numbers

        if (
            /^[0-9.]$/.test(key)
        ) {

            inputNumber(key);

            return;

        }


        // Operators

        if (
            ["+", "-", "*", "/", "%"]
            .includes(key)
        ) {

            chooseOperator(key);

            return;

        }


        // Enter / =

        if (
            key === "Enter" ||
            key === "="
        ) {

            event.preventDefault();

            calculate();

            return;

        }


        // Backspace

        if (
            key === "Backspace"
        ) {

            deleteNumber();

            return;

        }


        // Escape

        if (
            key === "Escape"
        ) {

            clearCalculator();

        }

    }
);


/* =========================
   INITIAL DISPLAY
========================= */

updateDisplay();