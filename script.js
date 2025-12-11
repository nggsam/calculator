let currentInput = '';
const resultDisplay = document.getElementById('result');

function appendNumber(number) {
    if (number === '.' && currentInput.includes('.')) {
         // Check if the last number segment already has a decimal
        const parts = currentInput.split(/[\+\-\*\/%]/);
        const currentPart = parts[parts.length - 1];
        if (currentPart.includes('.')) return;
    }
    currentInput += number;
    updateDisplay();
}

function appendOperator(operator) {
    if (currentInput === '' && operator !== '-') return;

    // Check if the last character is an operator
    const lastChar = currentInput.slice(-1);
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        // Replace the last operator with the new one
        currentInput = currentInput.slice(0, -1) + operator;
    } else {
        currentInput += operator;
    }
    updateDisplay();
}

function clearDisplay() {
    currentInput = '';
    updateDisplay();
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        // Using eval is dangerous in general, but acceptable for a simple client-side calculator
        // provided we restrict input. Here inputs are controlled by buttons.
        // We might want to handle division by zero or other math errors gracefully.

        // Evaluate the expression
        let result = eval(currentInput);

        // Handle floating point errors (e.g. 0.1 + 0.2)
        if (!Number.isInteger(result)) {
            result = parseFloat(result.toFixed(10));
        }

        currentInput = result.toString();
        updateDisplay();
    } catch (error) {
        currentInput = '';
        resultDisplay.value = 'Error';
        setTimeout(() => {
            updateDisplay();
        }, 1500);
    }
}

function updateDisplay() {
    resultDisplay.value = currentInput;
}
