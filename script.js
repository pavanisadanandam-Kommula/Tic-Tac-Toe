// script.js - Tic Tac Toe game logic

document.addEventListener('DOMContentLoaded', () => {
  const board = document.getElementById('board');
  const cells = Array.from(document.querySelectorAll('.cell'));
  const statusEl = document.getElementById('player');
  const resetBtn = document.getElementById('resetBtn');

  let boardState = Array(9).fill(null);
  let currentPlayer = 'X';
  let gameActive = true;

  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const updateStatus = () => {
    const statusDiv = document.getElementById('status');
    if (!gameActive) return;
    statusDiv.innerHTML = `Turn: <span id="player">${currentPlayer}</span>`;
    // add glow effect to indicate active player
    statusDiv.style.textShadow = `0 0 10px ${currentPlayer === 'X' ? '#ff7e5f' : '#86a8e7'}`;
  };

  const handleCellClick = (e) => {
    const cell = e.target;
    const index = Number(cell.dataset.index);
    if (!gameActive || boardState[index]) return;

    boardState[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add('filled');

    if (checkWinner()) {
      endGame(`${currentPlayer} wins!`);
      highlightWinningCells();
      launchConfetti();
    } else if (checkDraw()) {
      endGame('Draw!');
    } else {
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      updateStatus();
    }
  };

  const checkWinner = () => {
    return winningCombos.some((combo) => {
      const [a, b, c] = combo;
      return (
        boardState[a] &&
        boardState[a] === boardState[b] &&
        boardState[a] === boardState[c]
      );
    });
  };

  const checkDraw = () => {
    return boardState.every((cell) => cell !== null);
  };

  const endGame = (message) => {
    gameActive = false;
    const statusDiv = document.getElementById('status');
    statusDiv.textContent = message;
    // disable further clicks
    cells.forEach((c) => c.classList.add('disabled'));
  };

  const highlightWinningCells = () => {
    winningCombos.forEach((combo) => {
      const [a, b, c] = combo;
      if (
        boardState[a] &&
        boardState[a] === boardState[b] &&
        boardState[a] === boardState[c]
      ) {
        [a, b, c].forEach((idx) => cells[idx].classList.add('winning'));
      }
    });
  };

  const resetGame = () => {
    boardState = Array(9).fill(null);
    currentPlayer = 'X';
    gameActive = true;
    cells.forEach((c) => {
      c.textContent = '';
      c.classList.remove('filled', 'disabled', 'winning');
    });
    document.getElementById('status').innerHTML = `Turn: <span id="player">${currentPlayer}</span>`;
    document.getElementById('status').style.textShadow = '';
  };

  const launchConfetti = () => {
    const confettiCount = 30;
    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      confetti.classList.add('confetti-piece');
      // random color
      confetti.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
      // random horizontal position within viewport
      confetti.style.left = `${Math.random() * 100}vw`;
      confetti.style.top = `-10px`;
      // random size
      const size = Math.floor(Math.random() * 8) + 4;
      confetti.style.width = `${size}px`;
      confetti.style.height = `${size}px`;
      document.body.appendChild(confetti);
      // remove after animation
      confetti.addEventListener('animationend', () => confetti.remove());
    }
  };

  // Attach listeners
  cells.forEach((cell) => cell.addEventListener('click', handleCellClick));
  resetBtn.addEventListener('click', resetGame);

  updateStatus();
});
