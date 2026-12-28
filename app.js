const main = document.querySelector("main");
const openerContainer = document.querySelector("#game-opener");
const games = main.querySelectorAll(".agame");
const openers = openerContainer.querySelectorAll("button")
const question = document.getElementById("question");
const miniwrapper = document.querySelector("#mini-wrapper");
const buttons = miniwrapper.querySelectorAll("button");
const countryWrapper = document.querySelector("#country-wrapper");
const buttonsTwo = countryWrapper.querySelectorAll(".answer");
const account = document.getElementById("account");
const accountTab = document.getElementById("account-tab");
const continueB = document.getElementById("next");
const counter = document.getElementById("pointcount");
const feedback = document.getElementById("answer-feedback");
const logInForm = document.querySelector("form");
const coverBG = document.getElementById("log-in");
const greeting = document.getElementById("greet");
const stats = document.getElementById("stats");
const achievementTab = document.getElementById("achievement-container");
const invidAchievements = achievementTab.querySelectorAll("li");
const achievementies = Array.from(invidAchievements);
const plusanione = document.getElementById("plusone");
const nickchange = document.getElementById("nickchange");
const flag = document.querySelector("#flag");
const closeForm = document.getElementById("closeForm")
const snowfallToggle = document.getElementById("snowfall-toggle")
const messageContainer = document.getElementById("message-container")
const closeMessage = document.getElementById("close-message")
const wrappedOpener = document.getElementById("yearly-wrapped")
let date = Temporal.Now.plainDateISO();
let messageIsActive = sessionStorage.getItem("MessageActive") || "true";
let snowIsFalling = true;
let flagsAnswer = undefined;
let clength = 0;
let blength = buttons.length;
let accOpen = false;
let operation = undefined;
let corrAnswer = undefined;
let points = Number(localStorage.getItem("YourScore") || 0);
let correct = Number(localStorage.getItem("correctSoFar")) || 0;
let incorrect = Number(localStorage.getItem("incorrectSoFar")) || 0;
let countries = [];
let returnedCountries = [];
let achievements = [];
let capitalListenersAdded = false;
let flagListenersAdded = false;
let startPhase = "default";

function check() {
  fetch("countries.json")
  .then((response) => { return response.json() })
  .then((data) => {
    countries = data;
    return countries
  })
  .then((loadedCountries) => {
    console.log(loadedCountries);
    console.log(clength);
    loadAchievements();
    closeForm.style.display = "none";
  })
  .catch((error) => {
    console.log("Error: " + error)
  })
};

function loadAchievements() {
  fetch("achievements.json")
    .then((response) => { return response.json() })
    .then((returned) => {
    achievements = returned
    achievementCheck()
    start() })
    .catch((error) => {
      console.log("Error: " + error)
    })
};

logInForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let username = document.querySelector("#nameInput").value;
  localStorage.setItem("nickname", username);
  coverBG.style.display = "none";
  greetUpdate();
});

account.addEventListener("click", () => {
  if (accOpen) {
    accountTab.style.display = "none";
    accOpen = false;
  } else {
    accountTab.style.display = "flex";
    accountTab.style.flexDirection = "column";
    accOpen = true;
  }
});

function getRandomPair(length) {
  let counter = Math.floor(
    Math.random() * length);
  return counter;
};

function start() {
  if (localStorage.getItem("nickname") === null) {
    coverBG.style.display = "flex";
  }else{};
  achievementies.forEach((field, index) => {
    field.textContent = achievements[index].name;
  });
  continueB.style.visibility = "hidden";
  feedback.style.display = "none";
  clength = countries.length;
  if (startPhase == "default") {
    buttonsTwoUpdate();
    buttonsOneUpdate();
  } else if (startPhase == "GAMEONE") {
    buttonsOneUpdate();
  } else {
    buttonsTwoUpdate();
  }

  greetUpdate()
}

function buttonsOneUpdate(){
  buttons.forEach(button => {
    button.textContent = "";
    button.disabled = false;
    button.classList.remove("correct", "incorrect");
  })
  operation = getRandomPair(clength);
  question.textContent = "Minek a fővárosa " + countries[operation].capital + "?";
  corrAnswer = countries[operation].name;
  buttons[getRandomPair(blength)].textContent = (countries[operation].name);
  returnedCountries = filter(countries, countries[operation]);
  buttons.forEach(writingCapitals);
  if (!capitalListenersAdded) {
    buttonsCorrchecker(buttons);
    capitalListenersAdded = true;
  }
};

function writingCapitals(button) {
  if (button.textContent.trim() == "") {
    let randomIndex = getRandomPair(returnedCountries.length);
    button.textContent = returnedCountries[randomIndex].name;
    returnedCountries = filter(returnedCountries, returnedCountries[randomIndex]);
  } else{}
};

function filter(list, x) {
  let convertedarray = Array.from(list);
  let filtered = convertedarray.filter(number => number != x);
  return filtered;
};

continueB.addEventListener("click", () => {
  start();
});


function buttonsCorrchecker(addedButtons) {
  addedButtons.forEach(button => {
    button.addEventListener("click", () => {
      let Aanswer;
      if (addedButtons === buttons) {
        Aanswer = corrAnswer;
      } else {
        Aanswer = flagsAnswer;
      };
      if (button.textContent.trim() === Aanswer) {
        addedButtons.forEach(button => {
          button.disabled = true;
        })
        if (addedButtons === buttons) {
          if (startPhase == "GAMETWO") {
            startPhase = "default";
          } else {
            startPhase = "GAMEONE"
          }
        } else {
          if (startPhase == "GAMEONE") {
            startPhase = "default";
          } else {
            startPhase = "GAMETWO"
          }
        };
        points += 10;
        correct += 1;
        localStorage.setItem("correctSoFar", correct);
        feedback.style.color = "green";
        feedback.textContent = "Correct!";
        button.classList.add("correct");
        feedback.style.display = "block";
        pointsUpdate();
        correctAnswer();
        continueB.style.visibility = "visible";
      } else {
        button.disabled = true;
        points -= 5;
        incorrect += 1;
        localStorage.setItem("incorrectSoFar", incorrect);
        feedback.style.color = "red";
        feedback.textContent = "Incorrect! Try again!";
        button.classList.add("incorrect");
        feedback.style.display = "block";
        pointsUpdate();
        incorrectAnswer();
      }
      achievementCheck()
    });
  });
};

function buttonsTwoUpdate() {
  buttonsTwo.forEach(button => {
    button.textContent = "";
    button.disabled = false;
    button.classList.remove("correct", "incorrect");
  })
  let flaglenght = getRandomPair(clength);
  flag.src = `https://flagcdn.com/w80/${countries[flaglenght].code}.png`;
  flagsAnswer = countries[flaglenght].name;
  buttonsTwo[getRandomPair(blength)].textContent = (countries[flaglenght].name);
  returnedCountries = filter(countries, countries[flaglenght]);
  buttonsTwo.forEach(button => { writingCapitals(button) });
  if (!flagListenersAdded) {
    buttonsCorrchecker(buttonsTwo);
    flagListenersAdded = true;
  }
};

function pointsUpdate() {
  localStorage.setItem("YourScore", points);
  counter.textContent = "Points: " + localStorage.getItem("YourScore");
  stats.textContent = "Points: " + localStorage.getItem("YourScore")
    + "\nCorrect: " + correct
    + "\nIncorrect: " + incorrect
  ;
};

function greetUpdate() {
  greeting.textContent = "Hello, " + localStorage.getItem("nickname");
};

function achievementCheck() {
  achievements.forEach((achi, index) => {
    if (localStorage.getItem("achievement" + index) === "unlocked"){
      achievementies[index].style.color = "green";
    } else if (achi.points <= points) {
      alert("Achievement unlocked: " + achi.name);
      achievementies[index].style.color = "green";
      localStorage.setItem("achievement" + index, "unlocked")
    }
  });
};

function correctAnswer() {
  plusanione.style.color = "green";
  plusanione.style.animation = "none";

  setTimeout(function () {
    plusanione.style.display = "block";
    plusanione.style.animation = "effect 2s 1 normal forwards";
  }, 10)
}

function incorrectAnswer() {
  plusanione.style.color = "red";
  plusanione.style.animation = "none";

  setTimeout(function () {
    plusanione.style.display = "block";
    plusanione.style.animation = "effect 2s 1 normal forwards";
  }, 10)
}

nickchange.addEventListener("click", () => {
  coverBG.style.display = "flex";
  closeForm.style.display = "inline"
});

openers.forEach((opener, index) => {
  opener.addEventListener("click", () => {
    if (getComputedStyle(games[index]).display === "none") {
      games[index].style.display = "block";
    } else {
      games[index].style.display = "none";
    }
  });
})

closeForm.addEventListener("click", () => {
  coverBG.style.display = "none";
})
closeMessage.addEventListener("click", () => {
  messageContainer.style.display = "none";
})

function snowfall() {
  if (snowIsFalling) {
    const snowflakeContainer = document.querySelector(".snowflake-container");
    let snowflake = document.createElement("div");
    snowflake.classList.add("snowflakes");
    let size = Math.floor((Math.random() * 5) + 5);
    snowflake.style.width = size + "px";
    snowflake.style.height = size + "px";
    snowflake.style.animationDuration = (1 / size) * 200 + "s";
    snowflake.style.filter = "blur(" + (10 / size) + "px)"
    let width = window.innerWidth;
    snowflake.style.top = "0";
    snowflake.style.left = Math.floor(Math.random() * width) + "px";
    snowflakeContainer.appendChild(snowflake);
    setTimeout(() => {
      snowfall();
    }, 100000 / width);
    setTimeout(() => {
      snowflake.remove();
    }, 10000);
  } else{ };
};

snowfallToggle.addEventListener("click", () => {
  if (snowIsFalling) {
    snowIsFalling = false;
    snowfallToggle.innerHTML = "Revive Christmas"
  } else {
    snowIsFalling = true;
    snowfallToggle.innerHTML = "Kill Christmas"
    snowfall();
  }
})

function dateCheck() {
  if (date.month === 12 && 24 <= date.day && date.day <= 26 && messageIsActive === "true") {
    messageContainer.style.display = "flex";
  }
};

wrappedOpener.addEventListener("click", () => {
  window.location.href = "wrapped/index.html";
})

check();
pointsUpdate();
snowfall();
dateCheck();
