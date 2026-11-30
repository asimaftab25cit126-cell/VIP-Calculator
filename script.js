 
// HTML elements select karna
let display = document.getElementById("display");
let history = document.getElementById("history");

let buttons = document.querySelectorAll(".row button");


// Calculator variables
let currentInput = "0";
let firstNumber = null;
let operator = null;
let waitingForSecond = false;


// Display update function
function updateDisplay() {
    display.value = currentInput;
}


// All buttons par click event
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let value = button.dataset.value;
        let action = button.dataset.action;


        // Clear button
        if (action === "clear") {
            clearCalculator();
            return;
        }


        // Delete button
        if (action === "delete") {
            deleteNumber();
            return;
        }


        // Equal button
        if (action === "calculate") {
            calculate();
            return;
        }


        // Number and operator buttons
        if (value !== undefined) {

            if (!isNaN(value) || value === ".") {
                enterNumber(value);
            }

            else {
                chooseOperator(value);
            }

        }

    });

});


// Number enter karna
function enterNumber(number) {

    if (waitingForSecond) {

        currentInput = number === "." ? "0." : number;

        waitingForSecond = false;

    }

    else if (number === ".") {

        if (!currentInput.includes(".")) {
            currentInput += ".";
        }

    }

    else {

        if (currentInput === "0") {
            currentInput = number;
        }

        else {
            currentInput += number;
        }

    }

    updateDisplay();
}


// Operator select karna
function chooseOperator(selectedOperator) {

    if (selectedOperator === "%") {

        currentInput = String(Number(currentInput) / 100);

        updateDisplay();

        return;
    }

    firstNumber = Number(currentInput);

    operator = selectedOperator;

    history.innerText = currentInput + " " + operator;

    waitingForSecond = true;

}


// Calculation function
function calculate() {

    if (operator === null || firstNumber === null) {
        return;
    }

    let secondNumber = Number(currentInput);

    let result;


    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;


        case "-":
            result = firstNumber - secondNumber;
            break;


        case "*":
            result = firstNumber * secondNumber;
            break;


        case "/":

            if (secondNumber === 0) {

                currentInput = "Error";

                updateDisplay();

                resetCalculator();

                return;
            }

            result = firstNumber / secondNumber;

            break;

    }


    history.innerText =
        firstNumber + " " + operator + " " + secondNumber + " =";


    currentInput = String(Number(result.toPrecision(12)));

    updateDisplay();

    resetCalculator();

}


// Clear all
function clearCalculator() {

    currentInput = "0";

    history.innerText = "";

    resetCalculator();

    updateDisplay();

}


// Delete last number
function deleteNumber() {

    if (waitingForSecond) {
        return;
    }

    currentInput = currentInput.slice(0, -1);

    if (currentInput === "" || currentInput === "-") {
        currentInput = "0";
    }

    updateDisplay();

}


// Reset operation
function resetCalculator() {

    firstNumber = null;

    operator = null;

    waitingForSecond = false;

}


// Keyboard support
document.addEventListener("keydown", function(event) {

    let key = event.key;

    if (/^[0-9]$/.test(key)) {
        enterNumber(key);
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteNumber();
    }

    else if (key === "Escape") {
        clearCalculator();
    }

    else if (key === ".") {
        enterNumber(".");
    }

    else if (key === "%") {
        chooseOperator("%");
    }

});
