// Which card we are on. 0 means the first card.
let currentIndex = 0;

// Show the current card on the page.
function showCard() {
  const card = cards[currentIndex];
  document.getElementById("card-name").textContent = card.name;
  document.getElementById("card-class").textContent = "Class: " + card.class;
  document.getElementById("card-use").textContent = "Use: " + card.use;
  document.getElementById("card-side-effects").textContent = "Side effects: " + card.sideEffects;
  document.getElementById("card-source").textContent = "Source: " + card.source;
  document.getElementById("counter").textContent = "Card " + (currentIndex + 1) + " of " + cards.length;

  // Always start each card on its front side.
  document.getElementById("card-back").style.display = "none";
}

// Flip: show the back if hidden, hide it if shown.
document.getElementById("flip-btn").addEventListener("click", function () {
  const back = document.getElementById("card-back");
  if (back.style.display === "block") {
    back.style.display = "none";
  } else {
    back.style.display = "block";
  }
});

// Next: move forward, but not past the last card.
document.getElementById("next-btn").addEventListener("click", function () {
  if (currentIndex < cards.length - 1) {
    currentIndex = currentIndex + 1;
  }
  showCard();
});

// Previous: move back, but not before the first card.
document.getElementById("prev-btn").addEventListener("click", function () {
  if (currentIndex > 0) {
    currentIndex = currentIndex - 1;
  }
  showCard();
});

// Show the first card when the page loads.
showCard();
// ---- Quiz ----
// Which card the quiz is asking about (0 means the first card).
let quizIndex = 0;

// Mix up the order of a list. Used so the correct answer isn't always first.
function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

// Show the question: the card's use, plus 4 drug names to choose from.
function showQuestion() {
  const correct = cards[quizIndex];
  const wrong1 = cards[(quizIndex + 1) % cards.length];
  const wrong2 = cards[(quizIndex + 2) % cards.length];
  const wrong3 = cards[(quizIndex + 3) % cards.length];

  const names = shuffle([correct.name, wrong1.name, wrong2.name, wrong3.name]);

  document.getElementById("quiz-question").textContent =
    "Which drug is used for: " + correct.use + "?";

  const optionsArea = document.getElementById("quiz-options");
  optionsArea.innerHTML = "";
    names.forEach(function (name) {
    const button = document.createElement("button");
    button.textContent = name;
    button.addEventListener("click", function () {
      checkAnswer(name, correct.name);
    });
    optionsArea.appendChild(button);
  });
 }

showQuestion();

// ---- Score ----
let score = 0;
let answered = 0;
let locked = false;
const QUIZ_LENGTH = 10;

// Compare the chosen name with the correct name, then show feedback.
function checkAnswer(chosen, correctName) {
  if (locked) {
    return;
  }
  locked = true;
  answered = answered + 1;

  if (chosen === correctName) {
    score = score + 1;
    document.getElementById("quiz-feedback").textContent = "Correct!";
  } else {
    document.getElementById("quiz-feedback").textContent = "Wrong. The answer is " + correctName + ".";
  }

  document.getElementById("quiz-score").textContent = "Score: " + score + " of " + answered;

  // Wait 2 seconds, then show the next question or the end screen.
  setTimeout(nextQuestion, 2000);
}

// Move on: either the next question or the end screen.
function nextQuestion() {
  document.getElementById("quiz-feedback").textContent = "";
  locked = false;

  if (answered >= QUIZ_LENGTH) {
    showEndScreen();
    return;
  }

  quizIndex = (quizIndex + 1) % cards.length;
  showQuestion();
}

// Show the final score and a "Try again" button.
function showEndScreen() {
  document.getElementById("quiz-question").textContent = "Quiz finished!";

  const optionsArea = document.getElementById("quiz-options");
  optionsArea.innerHTML = "";

  const again = document.createElement("button");
  again.textContent = "Try again";
  again.addEventListener("click", restartQuiz);
  optionsArea.appendChild(again);

  document.getElementById("quiz-score").textContent = "Final score: " + score + " of " + QUIZ_LENGTH;
}

// Reset everything and start from the first card.
function restartQuiz() {
  score = 0;
  answered = 0;
  quizIndex = 0;
  locked = false;
  document.getElementById("quiz-feedback").textContent = "";
  document.getElementById("quiz-score").textContent = "";
  showQuestion();
}
// ---- Mode switching ----
// Show one section and hide the other.
function showMode(mode) {
  const flashSection = document.getElementById("flashcard-section");
  const quizSection = document.getElementById("quiz-section");

  if (mode === "flash") {
    flashSection.style.display = "block";
    quizSection.style.display = "none";
  } else {
    flashSection.style.display = "none";
    quizSection.style.display = "block";
  }
}

document.getElementById("show-flash-btn").addEventListener("click", function () {
  showMode("flash");
});

document.getElementById("show-quiz-btn").addEventListener("click", function () {
  showMode("quiz");
});

// Start on the flashcards.
showMode("flash");