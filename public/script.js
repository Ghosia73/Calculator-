let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetScreen = false;

const displayElement = document.getElementById('display');
const prevOpElement = document.getElementById('prev-operation');

function updateDisplay() {
    displayElement.innerText = currentInput;
    if (operation != null) {
        prevOpElement.innerText = `${previousInput} ${operation}`;
    } else {
        prevOpElement.innerText = '';
    }
}

function appendNum(number) {
    if (currentInput === '0' || shouldResetScreen) {
        currentInput = number;
        shouldResetScreen = false;
    } else {
        currentInput += number;
    }
    updateDisplay();
    playClickEffect();
}

function appendOp(op) {
    if (operation !== null) calculate();
    previousInput = currentInput;
    operation = op;
    shouldResetScreen = true;
    updateDisplay();
    playClickEffect();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    updateDisplay();
    playClickEffect();
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
    playClickEffect();
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert("Cannot divide by zero");
                clearDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    operation = null;
    previousInput = '';
    shouldResetScreen = true;
    updateDisplay();
    playClickEffect();
}

// UI feedback effect
function playClickEffect() {
    const card = document.querySelector('.calculator-card');
    card.style.transform = 'scale(0.98) translateY(-5px)';
    setTimeout(() => {
        card.style.transform = 'scale(1) translateY(-5px)';
    }, 100);
}

// Keyboard support
window.addEventListener('keydown', (e) => {
    if (e.key >= 0 && e.key <= 9) appendNum(e.key);
    if (e.key === '.') appendNum('.');
    if (e.key === '=' || e.key === 'Enter') calculate();
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearDisplay();
    if (['+', '-', '*', '/'].includes(e.key)) appendOp(e.key);
});
