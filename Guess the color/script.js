const colorCode = document.getElementById("color-code");
const optionContainer = document.getElementById("option-container");
const scorecontainer = document.getElementById("score");
let randomColor = null;
let score = 0;

function generateRandomNumberBetween(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function scoreupdater() {
  score++;
}

function validateResult(el) {
  const selectedColor = el.target.style.backgroundColor;
  if (selectedColor === randomColor) {
    scoreupdater();
  } else {
    score = 0;
  }

  scorecontainer.innerText = score;
  window.localStorage.setItem("score", score);
  startGame();
}

function generateRandomColor() {
  const red = generateRandomNumberBetween(0, 255);
  const green = generateRandomNumberBetween(0, 255);
  const blue = generateRandomNumberBetween(0, 255);
  return `rgb(${red}, ${green}, ${blue})`;
}

function startGame() {
  score = window.localStorage.getItem("score") ?? 0;
  scorecontainer.innerText = score;
  optionContainer.innerHTML = null;
  randomColor = generateRandomColor();
  colorCode.innerText = randomColor;
  const ans = generateRandomNumberBetween(0, 5);
  for (let i = 0; i < 6; i++) {
    const div = document.createElement("div");
    div.addEventListener("click", validateResult);
    div.style.backgroundColor = i === ans ? randomColor : generateRandomColor();
    optionContainer.append(div);
  }
}

window.addEventListener("load", () => startGame());
