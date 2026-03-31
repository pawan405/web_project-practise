const startBtn = document.getElementById("start-btn");
const quizBox = document.getElementById("quiz-box");
const questionText = document.getElementById("question");
const optionsDiv = document.getElementById("options");
const answerBox = document.getElementById("answer-box");
const nextBtn = document.getElementById("next-btn");

const questions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
    answer: "Delhi",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: "Mars",
  },
  {
    question: "Who developed the theory of relativity?",
    options: ["Newton", "Einstein", "Tesla", "Edison"],
    answer: "Einstein",
  },
  {
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Pacific", "Arctic"],
    answer: "Pacific",
  },
];

let currentIndex = 0;
let score = 0;

startBtn.onclick = function () {
  startBtn.style.display = "none";
  quizBox.classList.remove("hidden");
  showQuestion(currentIndex);
};

function showQuestion(index) {
  const current = questions[index];
  questionText.textContent = current.question;
  optionsDiv.innerHTML = "";
  answerBox.textContent = "";
  nextBtn.classList.add("hidden");

  current.options.forEach((opt) => {
    const button = document.createElement("button");
    button.textContent = opt;
    button.className = "option-btn";
    button.onclick = function () {
      selectOption(button, opt, current.answer);
    };
    optionsDiv.appendChild(button);
  });
}

function selectOption(button, selected, correct) {
  // disable all buttons after one selection
  const allOptions = document.querySelectorAll(".option-btn");
  allOptions.forEach((btn) => {
    btn.disabled = true;
    btn.classList.remove("selected");
  });

  button.classList.add("selected");

  if (selected === correct) {
    answerBox.style.color = "#00ff80";
    answerBox.textContent = "✅ Correct!";
    score++;
  } else {
    answerBox.style.color = "#ff4c5b";
    answerBox.textContent = `❌ Wrong! Correct: ${correct}`;
  }

  nextBtn.classList.remove("hidden");
}

nextBtn.onclick = function () {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion(currentIndex);
  } else {
    showResult();
  }
};

function showResult() {
  quizBox.innerHTML = `
    <h2>Quiz Completed!</h2>
    <p>Your Score: ${score} / ${questions.length}</p>
    <button onclick="location.reload()">Restart Quiz</button>
  `;
}
