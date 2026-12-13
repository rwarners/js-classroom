//DOM elementen
const countElem = document.getElementById("count");
const stepElem = document.getElementById("step");
const plusBtn = document.getElementById("plus-btn");
const minusBtn = document.getElementById("minus-btn");
const resetBtn = document.getElementById("reset-btn");

//de stand van de teller
let count = 0;

function getStep() {
  return Number(stepElem.value);
}

function plus() {
  let count = count + getStep();
  updateUI();
}

function minus() {
  count = count - getStep();
  updateUI();
}

function reset() {
  count = 0;
  updateUI();
}

//laat de stand zien: groen als hij boven 0 is, rood als hij onder 0 is
function updateUI() {
  countElem.innerText = count;

  if (count > 0) {
    countElem.className = "count positive";
  } else if (count < 0) {
    countElem.className = "count negative";
  } else {
    countElem.className = "count";
  }
}

plusBtn.addEventListener("click", plus);
minusBtn.addEventListener("click", minus);
resetBtn.addEventListener("click", reset);
