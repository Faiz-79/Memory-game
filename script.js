const gameContainer = document.getElementById('game');
const movesCounter = document.getElementById('moves');
const playerTurnDisplay = document.getElementById('player-turn');
const score1Display = document.getElementById('score1');
const score2Display = document.getElementById('score2');
const restartBtn = document.getElementById('restart-btn');
const player1ScoreDiv = document.getElementById('player1-score');
const player2ScoreDiv = document.getElementById('player2-score');

const winnerOverlay = document.getElementById('winner-overlay');
const winnerText = document.getElementById('winner-text');
const overlayRestartBtn = document.getElementById('overlay-restart-btn');

const symbols = ['🍎', '🍌', '🍇', '🍓', '🍍', '🥝', '🍉', '🍒'];
let cardsArray = [...symbols, ...symbols];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;

let currentPlayer = 1;
let scores = {1: 0, 2: 0};
let matchedPairs = 0;

function shuffle(array) {
  for (let i = array.length -1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i+1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function createCard(symbol) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.dataset.symbol = symbol;

  const front = document.createElement('div');
  front.classList.add('front');
  front.textContent = symbol;

  const back = document.createElement('div');
  back.classList.add('back');
  back.textContent = '?';

  card.appendChild(front);
  card.appendChild(back);

  card.addEventListener('click', flipCard);

  return card;
}

function flipCard() {
  if(lockBoard) return;
  if(this === firstCard) return;

  this.classList.add('flipped');

  if(!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  moves++;
  movesCounter.textContent = `Moves: ${moves}`;

  checkForMatch();
}

function checkForMatch() {
  if(firstCard.dataset.symbol === secondCard.dataset.symbol) {
    // Match found!
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    scores[currentPlayer]++;
    matchedPairs++;

    updateScores();
    resetBoard();

    if(matchedPairs === symbols.length) {
      setTimeout(() => {
        const winner = getWinner();
        if (winner === "No one! It's a tie") {
          showWinnerOverlay(`🎉 It's a Tie! 🎉`);
        } else {
          showWinnerOverlay(`🎉 Player ${winner} Won! 🎉`);
        }
      }, 500);
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove('flipped');
      secondCard.classList.remove('flipped');
      switchPlayer();
      resetBoard();
    }, 1000);
  }
}

function resetBoard() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function switchPlayer() {
  currentPlayer = currentPlayer === 1 ? 2 : 1;
  playerTurnDisplay.textContent = `Current Turn: Player ${currentPlayer}`;

  // Highlight active player
  if (currentPlayer === 1) {
    player1ScoreDiv.classList.add('active-player');
    player2ScoreDiv.classList.remove('active-player');
  } else {
    player2ScoreDiv.classList.add('active-player');
    player1ScoreDiv.classList.remove('active-player');
  }
}

function updateScores() {
  score1Display.textContent = scores[1];
  score2Display.textContent = scores[2];
}

function getWinner() {
  if(scores[1] > scores[2]) return 1;
  if(scores[2] > scores[1]) return 2;
  return "No one! It's a tie";
}

function startGame() {
  shuffle(cardsArray);
  gameContainer.innerHTML = '';
  moves = 0;
  movesCounter.textContent = `Moves: ${moves}`;
  currentPlayer = 1;
  scores = {1: 0, 2: 0};
  matchedPairs = 0;
  playerTurnDisplay.textContent = `Current Turn: Player ${currentPlayer}`;

  // Set highlight to Player 1 initially
  player1ScoreDiv.classList.add('active-player');
  player2ScoreDiv.classList.remove('active-player');

  updateScores();

  cardsArray.forEach(symbol => {
    const card = createCard(symbol);
    gameContainer.appendChild(card);
  });
}

function showWinnerOverlay(text) {
  winnerText.innerHTML = text;
  winnerOverlay.classList.remove('hidden');
}

function hideWinnerOverlay() {
  winnerOverlay.classList.add('hidden');
}

restartBtn.addEventListener('click', () => {
  hideWinnerOverlay();
  startGame();
});

overlayRestartBtn.addEventListener('click', () => {
  hideWinnerOverlay();
  startGame();
});

startGame();
