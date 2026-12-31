const snowfallToggle = document.getElementById("snowfall-toggle")
let snowIsFalling = true;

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

snowfall();
