const display = document.querySelector(".calculator-display")
const keypad = document.querySelector(".calculator-keypad")
const historyList = document.querySelector('.history-list')

if (!display) {
  throw new Error("No se encontró el display de la calculadora")
}

if (!keypad) {
  throw new Error("No se encontró el keypad de la calculadora")
}

if (!historyList) {
  throw new Error("No se encontró el historial de la calculadora")
}

const calculatorState = {
  currentValue: "0",
  previousValue: null,
  operator: null
}

const buttons = [
  { label: "C", type: "clear" },
  { label: "^", type: "operator" },
  { label: "%", type: "operator" },
  { label: "←", type: "delete" },
  { label: "7", type: "number" },
  { label: "8", type: "number" },
  { label: "9", type: "number" },
  { label: "/", type: "operator" },
  { label: "4", type: "number" },
  { label: "5", type: "number" },
  { label: "6", type: "number" },
  { label: "*", type: "operator" },
  { label: "1", type: "number" },
  { label: "2", type: "number" },
  { label: "3", type: "number" },
  { label: "-", type: "operator" },
  { label: "0", type: "number" },
  { label: ",", type: "decimal" },
  { label: "=", type: "equals" },
  { label: "+", type: "operator" }
]

function renderDisplay () {
  display.textContent = calculatorState.currentValue
  display.scrollLeft = display.scrollWidth
}

function createButton () {
  const button = document.createElement("button")
  return button
}

buttons.forEach(function (buttonConfig) {
  const button = createButton()

  button.textContent = buttonConfig.label
  button.dataset.type = buttonConfig.type
  button.dataset.value = buttonConfig.label
  button.classList.add("calculator-button")

  if (buttonConfig.type === "operator") {
    button.classList.add("operator")
  }

  if (buttonConfig.type === "equals") {
    button.classList.add("equals")
  }

  if (buttonConfig.type === "clear") {
    button.classList.add("clear")
  }

  if (buttonConfig.type === "delete") {
    button.classList.add("delete")
  }

  keypad.append(button)
})

function handleNumber (value) {
  if (["0", "Error", "NaN"].includes(calculatorState.currentValue)) {
    calculatorState.currentValue = value
    return
  }

  calculatorState.currentValue += value
}

function handleDecimal () {
  if (calculatorState.currentValue.includes(",")) {
    return
  }

  if (["Error", "NaN"].includes(calculatorState.currentValue)) {
    calculatorState.currentValue = "0"
  }

  calculatorState.currentValue += ",";
}

function handleOperator (operator) {
  calculatorState.previousValue = calculatorState.currentValue
  calculatorState.operator = operator
  calculatorState.currentValue = "0"
}

function clearCalculator () {
  calculatorState.currentValue = "0"
  calculatorState.previousValue = null
  calculatorState.operator = null
}

function deleteDigit() {
  if (["0", "Error", "NaN"].includes(calculatorState.currentValue)) {
    calculatorState.currentValue = "0"
    return
  }
  if (calculatorState.currentValue.length === 1) {
    calculatorState.currentValue = "0"
    return
  }
  const newCurrentValue = calculatorState.currentValue.split('')
  newCurrentValue.pop()
  calculatorState.currentValue = newCurrentValue.join('') 
}

function saveInHistory(formula) {
  const item = document.createElement('article')
  historyList.appendChild(item)
  item.classList.add('history-items')
  item.textContent = formula
}

function calculateResult () {
  if (calculatorState.previousValue === null || calculatorState.operator === null) {
    return
  }

  const detectedError1 = ["Error", "NaN"].includes(calculatorState.currentValue)
  const detectedError2 = ["Error", "NaN"].includes(calculatorState.previousValue)
  
  if (detectedError1 || detectedError2) {
    calculatorState.currentValue = "0"
    calculatorState.previousValue = null
    calculatorState.operator = null
    return    
  }

  const previous = Number(calculatorState.previousValue.replace(",","."))
  const current = Number(calculatorState.currentValue.replace(",","."))
  const operator = calculatorState.operator;
  let result = 0

  if (operator === "+") {
    result = previous + current
  }

  if (operator === "-") {
    result = previous - current
  }

  if (operator === "*") {
    result = previous * current
  }

  if (operator === "/") {
    if (current === 0) {
      console.log("Error: No se puede dividir por cero")
      result = "Error"
    } else {
      result = previous / current
    }
  }

  if (operator === "^") {
    result = previous ** current
  }

  if (operator === "%") {
    result = previous * (current / 100)
  }

  if (result !== "Error") {
    result = parseFloat(result.toFixed(4))
  }

  const formula = previous+' '+operator+' '+current+' = '+result;
  saveInHistory(formula.replaceAll(".",","));

  calculatorState.currentValue = String(result).replace(".",",")
  calculatorState.previousValue = null
  calculatorState.operator = null
}

function buttonPress (event) {
  const button = event.target.closest("button")

  if (!button) {
    return
  }

  const type = button.dataset.type
  const value = button.dataset.value

  console.log("Button clicked:", type, value)

  if (type === "number") {
    handleNumber(value)
  }

  if (type === "decimal") {
    handleDecimal(value)
  }

  if (type === "operator") {
    handleOperator(value)
  }

  if (type === "clear") {
    clearCalculator()
  }

  if (type === "delete") {
    deleteDigit(value)
  }

  if (type === "equals") {
    calculateResult();
  }

  renderDisplay()
}

keypad.addEventListener("click", buttonPress)