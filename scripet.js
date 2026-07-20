const previousTextElement = document.getElementById('previous');
const currentTextElement = document.getElementById('current');

let currentOperand = '0';
let previousOperand = '';
let operation = undefined;

function updateDisplay() {
    currentTextElement.innerText = currentOperand;
    if (operation != null) {
        previousTextElement.innerText = `${previousOperand} ${operation}`;
    } else {
        previousTextElement.innerText = '';
    }
}

function clearScreen() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
    updateDisplay();
}

function deleteNumber() {
    if (currentOperand === '0') return;
    currentOperand = currentOperand.toString().slice(0, -1);
    if (currentOperand === '') currentOperand = '0';
    updateDisplay();
}

function appendNumber(number) {
    if (number === '.' && currentOperand.includes('.')) return;
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number.toString();
    } else {
        currentOperand = currentOperand.toString() + number.toString();
    }
    updateDisplay();
}

function chooseOperator(selectedOperation) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        compute(false); 
    }
    operation = selectedOperation;
    previousOperand = currentOperand;
    currentOperand = '0';
    updateDisplay();
}

function compute(isFinal = true) {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    
    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '−':
            computation = prev - current;
            break;
        case '×':
            computation = prev * current;
            break;
        case '÷':
            if (current === 0) {
                alert("Cannot divide by zero");
                clearScreen();
                return;
            }
            computation = prev / current;
            break;
        default:
            return;
    }

    currentOperand = Math.round(computation * 1e12) / 1e12;
    currentOperand = currentOperand.toString();
    
    if (isFinal) {
        operation = undefined;
        previousOperand = '';
    }
    updateDisplay();
}

// Keyboard Support
window.addEventListener('keydown', e => {
    if ((e.key >= 0 && e.key <= 9) || e.key === '.') appendNumber(e.key);
    if (e.key === '+') chooseOperator('+');
    if (e.key === '-') chooseOperator('−');
    if (e.key === '*' || e.key.toLowerCase() === 'x') chooseOperator('×');
    if (e.key === '/') chooseOperator('÷');
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault(); 
        compute();
    }
    if (e.key === 'Backspace') deleteNumber();
    if (e.key === 'Escape') clearScreen();
});