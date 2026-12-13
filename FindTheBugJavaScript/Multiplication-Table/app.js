//DOM elementen
const tableNumberElem = document.getElementById("table-number");
const questionElem = document.getElementById("question");
const answerElem = document.getElementById("answer");
const checkBtn = document.getElementById("check-btn");
const startBtn = document.getElementById("start-btn");
const feedbackElem = document.getElementById("feedback");
const scoreElem = document.getElementById("score");
const totalElem = document.getElementById("total");

let correctAnswer = 0;
let score = 0;
let total = 0;

//maak een nieuwe som, bijvoorbeeld 4 x 7
function newQuestion() {
  const tableNumber = Number(tableNumberElem.value);
  const randomNumber = Math.floor(Math.random() * 10) + 1;

  correctAnswer = randomNumber * tableNumber;
  questionElem.innerText = `${randomNumber} x ${tableNumber} = ?`;

  answerElem.value = "";
  feedbackElem.innerText = "";
  answerElem.focus();
}

//kijk of het antwoord goed is
function checkAnswer() {
  const answer = answerElem.value;
  if (answer === "") return;

  total++;

  if (answer === correctAnswer) {
    score++;
    feedbackElem.innerText = "Goed zo! ✅";
    feedbackElem.style.color = "green";
  } else {
    feedbackElem.innerText = `Helaas, het antwoord was ${correctAnswer} ❌`;
    feedbackElem.style.color = "red";
  }

  scoreElem.innerText = score;
  totalElem.innerText = total;
}

startBtn.addEventListener("click", newQuestion);
checkBtn.addEventListener("click", checkAnswer);
