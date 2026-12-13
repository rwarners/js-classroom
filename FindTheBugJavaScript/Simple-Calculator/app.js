//DOM elementen
const number1Elem = document.getElementById("number-1");
const number2Elem = document.getElementById("number-2");
const operatorElem = document.getElementById("operator");
const calcBtn = document.getElementById("calc-btn");
const resultElem = document.getElementById("result");

function calculate() {
  //haal de getallen uit de invoervelden
  const number1 = Number(number1Elem.value);
  const number2 = number2Elem.value;
  const operator = operatorElem.value;

  let result;

  if (operator === "+") {
    result = number1 + number2;
  } else if (operator === "-") {
    result = number1 - number2;
  } else if (operator === "*") {
    result = number1 * number2;
  } else if (operator === "/") {
    if (number2 == 0) {
      result = "Delen door 0 kan niet!";
    } else {
      result = number1 / number2;
    }
  }

  resultElem.innerText = result;
}

calcBtn.addEventListener("click", calculate);
