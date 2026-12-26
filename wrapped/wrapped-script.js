const cards = document.querySelectorAll(".card")
const wrappedContainer = document.querySelector(".agame")
const controller = document.getElementById("controller")
let correct = Number(localStorage.getItem("correctSoFar")) || 0;
let incorrect = Number(localStorage.getItem("incorrectSoFar")) || 0;
let clickCounter;

let achievementsUnlocked = countAchievements();
let percentage = (correct / (incorrect + correct)) * 100;


controller.addEventListener("click", () => {
  if (clickCounter === undefined) {
    clickCounter = 1;
    wrappedContainer.style.display = "grid";
    cards.forEach(card => {
      card.classList.add("flip-in-hor-bottom")
    })
    controller.textContent = "NEXT";
    cards[0].textContent = `Correct: ${correct}`;
    cards[1].textContent = `Incorrect: ${incorrect}`;
    cards[2].textContent = `Correct ones: ${percentage.toFixed()}%`;
    cards[3].textContent = `Achievements Unlocked: ${achievementsUnlocked}`
  }
});

function countAchievements() {
  let Unlocked = 0;
  for(let step = 0; step <= 10; step++){
    if (localStorage.getItem("achievement" + step) === "unlocked") {
      Unlocked++;
    }
  }
  return Unlocked;
}

sessionStorage.setItem("MessageActive", false);
