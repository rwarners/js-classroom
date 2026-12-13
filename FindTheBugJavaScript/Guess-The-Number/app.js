//DOM elementen
const guessInput = document.getElementById("guess");
const guessBtn = document.getElementById("guess-btn");
const restartBtn = document.getElementById("restart-btn");
const messageElem = document.getElementById("message");
const attemptsElem = document.getElementById("attempts");

//het geheime getal (tussen 1 en 100) en het aantal pogingen
let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  let guess = Number(guessInput.value);

  //alleen getallen tussen 1 en 100 zijn toegestaan
  if (guess < 1 || guess > 100) {
    messageElem.innerText = "Kies een getal tussen 1 en 100";
    return;
  }

  attempts++;
  attemptsElem.innerText = attempts;

  if (guess = secretNumber) {
    messageElem.innerText = `Goed geraden! Het getal was ${secretNumber} 🎉`;
  } else if (guess < secretNumber) {
    messageElem.innerText = "Hoger!";
  } else {
    messageElem.innerText = "Lager!";
  }
}

function restart() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  attemptsElem.innerText = attempts;
  messageElem.innerText = "";
  guessInput.value = "";
}

guessBtn.addEventListener("click", checkGuess);
restartBtn.addEventListener("click", restart);
