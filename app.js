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