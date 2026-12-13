//DOM elementen
const diceElem = document.getElementById("dice");
const numberElem = document.getElementById("number");
const rollBtn = document.getElementById("roll-btn");
const statsElem = document.getElementById("stats");

//de zes kanten van een dobbelsteen
const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

//hoe vaak is elk getal gegooid? (1, 2, 3, 4, 5 en 6)
const counts = [0, 0, 0, 0, 0, 0];

function rollDice() {
  //een willekeurig getal van 1 tot en met 6
  const roll = Math.floor(Math.random() * 6) + 1;

  diceElem.innerText = diceFaces[roll - 1];
  numberElem.innerText = roll;

  counts[roll]++;
  showStats();
}

function showStats() {
  statsElem.innerHTML = "";

  for (let i = 0; i < counts.length; i++) {
    const listItem = document.createElement("li");
    listItem.innerText = `${diceFaces[i]}  ${i + 1} is ${counts[i]} keer gegooid`;
    statsElem.appendChild(listItem);
  }
}

showStats();
rollBtn.addEventListener("click", rollDice);
