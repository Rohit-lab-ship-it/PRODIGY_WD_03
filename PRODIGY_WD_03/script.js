const board = document.getElementById('board');
const status = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

let cells = [];
let gameActive = true;
let boardState = Array(9).fill(null);

function createBoard() {
  board.innerHTML = '';
  cells = [];
  boardState = Array(9).fill(null);
  gameActive = true;
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('button');
    cell.classList.add('cell');
    cell.addEventListener('click', () => handleMove(i));
    cells.push(cell);
    board.appendChild(cell);
  }
  status.textContent = "Your turn!";
}

function handleMove(i) {
  if (!gameActive || boardState[i]) return;
  // Human (X) move
  boardState[i] = 'X';
  cells[i].textContent = 'X';
  cells[i].disabled = true;

  if (checkWinner('X')) {
    status.textContent = "You win!";
    gameActive = false;
    highlightWinningCells();
    return;
  } else if (boardState.every(cell => cell)) {
    status.textContent = "It's a Draw!";
    gameActive = false;
    return;
  }

  status.textContent = "Computer's turn...";
  setTimeout(aiMove, 500);
}

function aiMove() {
  // Find all empty cells
  const emptyIndices = boardState.map((val, idx) => val ? null : idx).filter(idx => idx !== null);
  if (emptyIndices.length === 0 || !gameActive) return;

  // Simple AI: pick a random available spot
  const aiChoice = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  boardState[aiChoice] = 'O';
  cells[aiChoice].textContent = 'O';
  cells[aiChoice].disabled = true;

  if (checkWinner('O')) {
    status.textContent = "Computer wins!";
    gameActive = false;
    highlightWinningCells();
    return;
  } else if (boardState.every(cell => cell)) {
    status.textContent = "It's a Draw!";
    gameActive = false;
    return;
  }

  status.textContent = "Your turn!";
}

function checkWinner(player) {
  const winIndices = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // columns
    [0,4,8],[2,4,6]          // diagonals
  ];
  for (let indices of winIndices) {
    const [a, b, c] = indices;
    if (
      boardState[a] === player &&
      boardState[b] === player &&
      boardState[c] === player
    ) {
      cells[a].classList.add('winner');
      cells[b].classList.add('winner');
      cells[c].classList.add('winner');
      return true;
    }
  }
  return false;
}

function highlightWinningCells() {
  cells.forEach(cell => {
    if (cell.classList.contains('winner')) {
      cell.style.background = '#ffd93d';
      cell.style.color = '#393e6e';
    }
  });
}

resetBtn.onclick = createBoard;

// Initialize game
createBoard();