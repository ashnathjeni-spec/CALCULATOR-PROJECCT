let currentInput = "0";

const displayElement = document.getElementById('display');

// Function to update the display screen
function updateDisplay() {
    displayElement.innerText = currentInput; // Use InnerText to update the UI [cite: 11]
}

// Function to append numbers and decimals [cite: 6]
function appendNumber(number) {
    if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

// Function to append operators (+, -, *, /, %)
function appendOperator(operator) {
    currentInput += " " + operator + " ";
    updateDisplay();
}

// Square functionality: Multiplies the current value by itself [cite: 4]
function calculateSquare() {
    let value = parseFloat(currentInput);
    currentInput = (value * value).toString();
    updateDisplay();
}

// Clear functionality (AC button) [cite: 5]
function clearDisplay() {
    currentInput = "0";
    updateDisplay();
}

// Equals functionality: Evaluates the expression [cite: 5]
function calculateResult() {
    try {
        // eval() is a quick way to process string math, 
        // but for a "build your own logic" project, 
        // we use basic if/else or math parsing [cite: 15]
        currentInput = eval(currentInput).toString(); 
    } catch (error) {
        currentInput = "Error";
    }
    updateDisplay();
}