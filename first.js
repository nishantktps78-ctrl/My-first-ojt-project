const questions = [
  { q: "What is 2 + 2?", a: "4" },
  { q: "What comes after B?", a: "C" },
  { q: "Reverse of 'tpircSavaJ'?", a: "JavaScript" },
  { q: "What is 5 * 3?", a: "15" },
  { q: "What is the capital of India?", a: "Delhi" },
  { q: "What comes next? 2, 4, 6, ?", a: "8" },
  { q: "What is 10 divided by 2?", a: "5" },
  { q: "What is the first letter of 'Python'?", a: "P" },
  { q: "What color is the sky on a clear day?", a: "Blue" },
  { q: "Type a word that starts and ends with same letter", custom: true }
];

let currentLevel = 0;
let selectedQuestions = [];

function getRandomQuestions() {
  const shuffled = questions.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 5);
}

function loadQuestion() {
  const questionBox = document.getElementById("question-box");
  const questionText = document.getElementById("question-text");
  const input = document.getElementById("user-answer");

  if (currentLevel < selectedQuestions.length) {
    questionBox.classList.add("active");
    document.getElementById("win").classList.remove("active");
    input.value = "";
    questionText.textContent = `Level ${currentLevel + 1}: ${selectedQuestions[currentLevel].q}`;
  } else {
    questionBox.classList.remove("active");
    document.getElementById("win").classList.add("active");
  }
}


function submitAnswer() {
  const input = document.getElementById("user-answer").value.trim();
  const currentQ = selectedQuestions[currentLevel];

  if (currentQ.custom) {
    if (input.length >= 2 && input[0].toLowerCase() === input[input.length - 1].toLowerCase()) {
      currentLevel++;
      loadQuestion();
    } else {
      alert("❌ Word must start and end with same letter.");
    }
  } else {
    if (input.toLowerCase() === currentQ.a.toLowerCase()) {
      currentLevel++;
      loadQuestion();
    } else {
      alert("❌ Wrong answer! Try again.");
    }
  }
}

function restartGame() {
  currentLevel = 0;
  selectedQuestions = getRandomQuestions();
  loadQuestion();
}

window.onload = restartGame;