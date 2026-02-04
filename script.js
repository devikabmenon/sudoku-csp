// Puzzle & Solution (classic easy Sudoku)
const initial = [
  [5,3,0,0,7,0,0,0,0],
  [6,0,0,1,9,5,0,0,0],
  [0,9,8,0,0,0,0,6,0],
  [8,0,0,0,6,0,0,0,3],
  [4,0,0,8,0,3,0,0,1],
  [7,0,0,0,2,0,0,0,6],
  [0,6,0,0,0,0,2,8,0],
  [0,0,0,4,1,9,0,0,5],
  [0,0,0,0,8,0,0,7,9]
];

const solution = [
  [5,3,4,6,7,8,9,1,2],
  [6,7,2,1,9,5,3,4,8],
  [1,9,8,3,4,2,5,6,7],
  [8,5,9,7,6,1,4,2,3],
  [4,2,6,8,5,3,7,9,1],
  [7,1,3,9,2,4,8,5,6],
  [9,6,1,5,3,7,2,8,4],
  [2,8,7,4,1,9,6,3,5],
  [3,4,5,2,8,6,1,7,9]
];

let current = initial.map(row => [...row]);
let timerInterval = null;
let seconds = 0;
let gameStarted = false;

// DOM Elements
const gridEl = document.getElementById('sudoku-grid');
const timerEl = document.getElementById('timer');
const notifyEl = document.getElementById('notification');
const checkBtn = document.getElementById('check-btn');
const resetBtn = document.getElementById('reset-btn');

// Check if move is valid (no duplicates in row/col/box)
function isValidMove(row, col, num) {
  if (num === 0) return true;
  // Row
  for (let c = 0; c < 9; c++) if (c !== col && current[row][c] === num) return false;
  // Column
  for (let r = 0; r < 9; r++) if (r !== row && current[r][col] === num) return false;
  // 3x3 Box
  const br = Math.floor(row / 3) * 3;
  const bc = Math.floor(col / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (current[br + i][bc + j] === num && (br + i !== row || bc + j !== col)) return false;
    }
  }
  return true;
}

// Show popup message at top
function showNotification(text, type = 'error', duration = 2800) {
  notifyEl.textContent = text;
  notifyEl.className = `notification show ${type}`;
  if (duration > 0) {
    setTimeout(() => notifyEl.classList.remove('show'), duration);
  }
}

// Clear notification
function clearNotification() {
  notifyEl.className = 'notification';
  notifyEl.textContent = '';
}

// Create the 9x9 grid
function createGrid() {
  gridEl.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 1;
      input.className = 'cell';
      input.dataset.row = i;
      input.dataset.col = j;

      if (initial[i][j] !== 0) {
        input.value = initial[i][j];
        input.classList.add('prefilled');
        input.disabled = true;
      } else {
        input.value = '';
        input.addEventListener('input', e => {
          let val = e.target.value.replace(/[^1-9]/g, '');
          e.target.value = val;
          current[i][j] = val ? Number(val) : 0;

          if (val) {
            if (isValidMove(i, j, Number(val))) {
              e.target.classList.remove('error');
              e.target.classList.add('valid');
              clearNotification();
            } else {
              e.target.classList.remove('valid');
              e.target.classList.add('error');
              showNotification('Invalid – number already used in row, column or box', 'error');
            }
          } else {
            e.target.classList.remove('error', 'valid');
            clearNotification();
          }

          if (!gameStarted && val) startTimer();
        });
      }

      gridEl.appendChild(input);
    }
  }
}

function startTimer() {
  if (gameStarted) return;
  gameStarted = true;
  seconds = 0;
  timerEl.textContent = 'Time: 00:00';
  timerInterval = setInterval(() => {
    seconds++;
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    timerEl.textContent = `Time: ${m}:${s}`;
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function checkSolution() {
  let correct = true;
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (current[i][j] !== solution[i][j]) {
        correct = false;
        break;
      }
    }
    if (!correct) break;
  }

  if (correct) {
    showNotification('✓ Solved correctly! Well done!', 'success', 0); // stays until reset
    stopTimer();
  } else {
    showNotification('Solution is incorrect – check again.', 'error');
  }
}

function resetGame() {
  current = initial.map(row => [...row]);
  createGrid();
  clearNotification();
  stopTimer();
  seconds = 0;
  timerEl.textContent = 'Time: 00:00';
  gameStarted = false;
}

// Start the game
createGrid();

checkBtn.addEventListener('click', checkSolution);
resetBtn.addEventListener('click', resetGame);