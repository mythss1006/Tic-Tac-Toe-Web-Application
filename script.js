const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;

const winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function checkWinner() {
    for (let condition of winConditions) {
        const [a,b,c] = condition;
        if (
            cells[a].textContent &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent
        ) {
            statusText.textContent = `Player ${currentPlayer} Wins 🎉`;
            gameActive = false;
            return;
        }
    }

    if ([...cells].every(cell => cell.textContent !== "")) {
        statusText.textContent = "It's a Draw 😅";
        gameActive = false;
    }
}

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        if (cell.textContent || !gameActive) return;

        cell.textContent = currentPlayer;
        checkWinner();

        currentPlayer = currentPlayer === "X" ? "O" : "X";
        if (gameActive) {
            statusText.textContent = `Player ${currentPlayer} Turn`;
        }
    });
});

restartBtn.addEventListener("click", () => {
    cells.forEach(cell => cell.textContent = "");
    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = "Player X Turn";
});