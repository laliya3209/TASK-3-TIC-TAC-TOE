let board = document.getElementById("board");
let statusText = document.getElementById("status");

let cells = [];
let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

// create board
for (let i = 0; i < 9; i++) {
    let cell = document.createElement("div");
    cell.classList.add("cell");
    cell.addEventListener("click", () => handleClick(i));
    board.appendChild(cell);
    cells.push(cell);
}

function handleClick(index) {
    if (cells[index].innerText !== "" || !gameActive) return;

    cells[index].innerText = currentPlayer;

    if (checkWin()) {
        statusText.innerText = currentPlayer + " Wins!";
        gameActive = false;
        return;
    }

    if (cells.every(cell => cell.innerText !== "")) {
        statusText.innerText = "Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkWin() {
    return winPatterns.some(pattern => {
        let [a,b,c] = pattern;
        return cells[a].innerText &&
               cells[a].innerText === cells[b].innerText &&
               cells[a].innerText === cells[c].innerText;
    });
}

function restart() {
    cells.forEach(cell => cell.innerText = "");
    currentPlayer = "X";
    gameActive = true;
    statusText.innerText = "";
}