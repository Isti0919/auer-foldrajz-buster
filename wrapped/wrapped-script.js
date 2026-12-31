const cards = document.querySelectorAll(".card")
const wrappedContainer = document.querySelector(".agame")
const controller = document.getElementById("controller")
let currentYearStats = JSON.parse(localStorage.getItem("currentstats"));
let correctOnesThisYear = currentYearStats.correctAnswersThisYear;
let incorrectOnesThisYear = currentYearStats.incorrectAnswersThisYear;
let totalAnswers = correctOnesThisYear + incorrectOnesThisYear;
let correct = Number(localStorage.getItem("correctSoFar")) || 0;
let incorrect = Number(localStorage.getItem("incorrectSoFar")) || 0;
let clickCounter;
let allAchievements = countAchievements();

let achievementsUnlocked = currentYearStats.achievementsThisYear;
let percentage;
if (totalAnswers === 0) {
  percentage = 0;
} else {
  percentage = (correctOnesThisYear / (incorrectOnesThisYear + correctOnesThisYear)) * 100;
}

controller.addEventListener("click", () => {
  if (clickCounter === undefined) {
    clickCounter = 1;
    wrappedContainer.style.display = "grid";
    cards.forEach(card => {
      card.classList.add("flip-in-hor-bottom")
    })
    controller.textContent = "NEXT";
    cards[0].textContent = `Correct: ${correctOnesThisYear}`;
    cards[1].textContent = `Incorrect: ${incorrectOnesThisYear}`;
    cards[2].textContent = `Correct ones: ${percentage.toFixed()}%`;
    cards[3].textContent = `Achievements Unlocked: ${achievementsUnlocked}`
  } else if (clickCounter === 1) {
    cards.forEach((card) => {
      card.classList.remove("flip-in-hor-bottom")
      card.classList.add("shake-horizontal")
    })
    setTimeout(() => {
      cards.forEach((card) => {
        card.style.display = "none";
        card.classList.remove("shake-horizontal")
      })
      cards[0].style.display = "flex";
      cards[0].classList.add("slide-in-elliptic-bottom-fwd")
      wrappedContainer.style.gridTemplateColumns = "1fr";
      wrappedContainer.style.gridTemplateRows = "1fr";
      cards[0].textContent = `Thank you for using auer-foldrajz-buster in ${currentYearStats.year}! \n Much love from the dev \u{1f499}`
    }, 1000)
    clickCounter = 2;
    controller.textContent = "EXIT"
  } else if (clickCounter === 2) {
    window.location.href = "../index.html";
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

sessionStorage.setItem("MessageActive", "false");
