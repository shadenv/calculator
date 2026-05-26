function add(a, b) { return a + b;}
function subtract(a, b) { return a - b;}
function multiply(a, b) { return a * b;}
function divide(a, b) {
  if (b === 0) return "ERR";
  return a / b;
}

let firstNumber = '';
let currentOperator = null;
let secondNumber = '';
let shouldResetDisplay = false;

function operate(Operator, num1, num2) {
  num1 = Number(num1);
  num2 = Number(num2);

  switch (Operator) {
    case '+': return add(num1, num2);
    case '-': return subtract(num1, num2);
    case '*': return multiply(num1,num2);
    case '/': return divide(num1, num2);
    default: return null;
  }
}

const display = document.getElementById("display");

function inputDigit(digit) {
  if (shouldResetDisplay){
    display.textContent = '';
    shouldResetDisplay = false;
  }

  if (currentOperator === null) {
    if (firstNumber === '0' && digit == "0") return;
    if (digit === '.' &&  firstNumber.includes('.'))return;
    if (digit === '.' && firstNumber === '')
    firstNumber = '0';
    firstNumber = (firstNumber === '0' || firstNumber === '') ? digit : firstNumber + digit;
    display.textContent = firstNumber;
  } else {
    if (secondNumber === '0' && digit === '0') return;
    if (digit === '.' &&  secondNumber.includes('.'))return;
    if (digit === '.' && secondNumber === '')
    firstNumber = '0';
    secondNumber = (secondNumber === '0' || secondNumber === '') ? digit : secondNumber + digit;
    display.textContent = secondNumber;
  }
}

function handleOperator(nextOperator){
  if (currentOperator !== null && shouldResetDisplay){
    currentOperator = nextOperator;
    return;
  }

  if (firstNumber !== '' && currentOperator !== null && secondNumber !== '') {
    let result = operate(currentOperator, firstNumber, secondNumber);
    updateDisplay(result);
    if (result === "ERR") {
      clearCalculator();
      display.textContent = "ERR";
      return;
    }
    firstNumber = String(result);
    secondNumber = '';
  } else if (firstNumber === '') {
    firstNumber = display.textContent;
  }

  currentOperator = nextOperator;
  shouldResetDisplay = true;
}

function handleEqual(){
  if (currentOperator === null || secondNumber === '') return;
  let result = operate(currentOperator, firstNumber, secondNumber);
  updateDisplay(result);
  if (result === "ERR") {
    clearCalculator();
    display.textContent = "ERR";
    return;
  }
  firstNumber = String(result);
  secondNumber = '';
  currentOperator = null;
  shouldResetDisplay = true;
}

function percentage() {
  if (currentOperator === null) {
    if (firstNumber === '') return;
    firstNumber = String(Number(firstNumber) / 100);
    updateDisplay(Number(firstNumber));
  } else {
    if (secondNumber === '') return;
    secondNumber = String((Number(firstNumber) * Number(secondNumber)) / 100);
    updateDisplay(Number(secondNumber));
  }
}

function clearCalculator(){
  firstNumber = '';
  secondNumber = '';
  currentOperator = null;
  shouldResetDisplay = false;
  display.textContent = '0';
}

function updateDisplay(value){
  if (typeof value === 'number') {
    value = Math.round(value * 1000000000) / 1000000000;
  }
  display.textContent = value;
}

function del() {
  if (shouldResetDisplay) return;

  if (currentOperator === null) {
    if (firstNumber !== '') {
      firstNumber = firstNumber.slice(0, -1);
      display.textContent = (firstNumber === '') ? '0' : firstNumber;
    }
  } else {
    if (secondNumber !== '') {
      secondNumber = secondNumber.slice(0, -1);
      display.textContent = (secondNumber === '') ? '0' : secondNumber;
    }
  }
}
