const display = document.getElementById("result");
const history = document.getElementById("history");

let current = "0";
let previous = null;
let operator = null;
let justCalculated = false;

function updateDisplay() {
    display.textContent = current;
    if (previous !== null && operator)
        history.textContent = previous + " " + operator;
    else
        history.textContent = "";
}

function inputNumber(num) {
    if (justCalculated) {
        current = num === "." ? "0." : num;
        justCalculated = false;
        updateDisplay();
        return;
    }

    if (num === "." && current.includes(".")) return;

    if (current === "0" && num !== ".")
        current = num;
    else
        current += num;

    updateDisplay();
}

function setOperator(op) {
    if (previous === null) {
        previous = parseFloat(current);
    } else if (!justCalculated) {
        previous = calculate();
    }

    operator = op;
    current = "0";
    justCalculated = false;
    updateDisplay();
}

function calculate() {
    const a = previous;
    const b = parseFloat(current);
    let result = 0;

    switch (operator) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "×": result = a * b; break;
        case "÷": 
            if (b === 0) {
                alert("Cannot divide by zero!");
                return a;
            }
            result = a / b; 
            break;
    }

    return parseFloat(result.toFixed(10));
}

function compute() {
    if (operator === null || previous === null) return;

    const result = calculate();
    current = result.toString();
    previous = null;
    operator = null;
    justCalculated = true;
    updateDisplay();
}

function clearAll() {
    current = "0";
    previous = null;
    operator = null;
    justCalculated = false;
    updateDisplay();
}

function plusMinus() {
    if (current === "0") return;
    current = current.startsWith("-") ? current.slice(1) : "-" + current;
    updateDisplay();
}

function percent() {
    current = (parseFloat(current) / 100).toString();
    updateDisplay();
}

document.querySelectorAll("[data-num]").forEach(btn => {
    btn.addEventListener("click", () => inputNumber(btn.dataset.num));
});

document.querySelectorAll("[data-op]").forEach(btn => {
    btn.addEventListener("click", () => setOperator(btn.dataset.op));
});

document.getElementById("clear").addEventListener("click", clearAll);
document.getElementById("plusminus").addEventListener("click", plusMinus);
document.getElementById("percent").addEventListener("click", percent);
document.getElementById("equals").addEventListener("click", compute);

updateDisplay();

