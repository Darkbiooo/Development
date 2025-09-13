function showTime() {
  const currentTime = new Date();
  const time = `${currentTime.getHours()}:${currentTime.getMinutes()}:${currentTime.getSeconds()}`;
  document.getElementById("time").innerText = time;
}

let interval = setInterval(showTime, 1000);

showTime();

const Stopbutton = document.getElementById("Stop");

Stopbutton.addEventListener("click", () => {
  clearInterval(interval);
});

let score = 0;
function incrementscore() {
  score++;
  console.log(score);
}

incrementscore();
incrementscore();
incrementscore();
incrementscore();
incrementscore();
incrementscore();
