// Show the first card on the page.
const firstCard = cards[0];

document.getElementById("card-name").textContent = firstCard.name;
document.getElementById("card-class").textContent = "Class: " + firstCard.class;
document.getElementById("card-use").textContent = "Use: " + firstCard.use;
document.getElementById("card-side-effects").textContent = "Side effects: " + firstCard.sideEffects;
document.getElementById("card-source").textContent = "Source: " + firstCard.source;