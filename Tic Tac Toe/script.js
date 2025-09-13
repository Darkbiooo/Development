let currentplayer = "X";
let arr = Array(9).fill(null);

function checkWinner() {
  if (
    (arr[0] !== null && arr[0] == arr[1] && arr[1] == arr[2]) ||
    (arr[3] !== null && arr[3] == arr[4] && arr[4] == arr[5]) ||
    (arr[6] !== null && arr[6] == arr[7] && arr[7] == arr[8]) ||
    (arr[0] !== null && arr[0] == arr[3] && arr[3] == arr[6]) ||
    (arr[1] !== null && arr[1] == arr[4] && arr[4] == arr[7]) ||
    (arr[2] !== null && arr[2] == arr[5] && arr[5] == arr[8]) ||
    (arr[0] !== null && arr[0] == arr[4] && arr[4] == arr[8]) ||
    (arr[2] !== null && arr[2] == arr[4] && arr[4] == arr[6])
  ) {
    document.write(`Player ${currentplayer} has won the game!`);
    return;
  }
  if (!arr.some((el) => el === null)) {
    document.write("Match Drawn");
    return;
  }
}
function handleClick(el) {
  const a = Number(el.id);
  if (arr[a] !== null) return;
  arr[a] = currentplayer;
  el.innerText = currentplayer;
  checkWinner();
  currentplayer = currentplayer === "X" ? "O" : "X";
}
