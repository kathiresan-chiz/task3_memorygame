const playboard = document.getElementById('game-board');
const restartButton = document.getElementById('restart');
const howToPlayButton = document.getElementById('how-to-play');
const info = document.getElementById('modal');
const closeinfo = document.getElementById('close-modal');

const symbols = ['1', '2', '3', '4'];
let cards = [];
let flipped = [];
let matched = [];

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
  playboard.innerHTML = '';
  cards = [];
  flipped = [];
  matched = [];

  const allSymbols = shuffle([...symbols, ...symbols]);

  allSymbols.forEach((symbol) => {
    const card = document.createElement('div');
    card.className = 'card hidden';
    card.textContent = symbol;
    card.symbol = symbol;

    card.addEventListener('click', () => flipCard(card));
    playboard.appendChild(card);
    cards.push(card);
  });
}

function flipCard(card) {
  if (flipped.length < 2 && card.classList.contains('hidden')) {
    card.classList.remove('hidden');
    flipped.push(card);

    if (flipped.length === 2) {
      checkMatch();
    }
  }
}

function checkMatch() {
  const [card1, card2] = flipped;

  if (card1.symbol === card2.symbol) {
    card1.classList.add('matched');
    card2.classList.add('matched');
    matched.push(card1, card2);

    setTimeout(() => {
      cards.forEach(card => {
        if (!matched.includes(card) && !card.classList.contains('hidden')) {
          card.classList.add('hidden');
        }
      });

      if (matched.length === cards.length) {
        setTimeout(() => {
          alert('You matched all pairs! Great job!');
        }, 500);
      }
    }, 800);
  } else {
    setTimeout(() => {
      card1.classList.add('hidden');
      card2.classList.add('hidden');
    }, 800);
  }

  flipped = [];
}

restartButton.addEventListener('click', createBoard);

howToPlayButton.addEventListener('click', () => {
  info.classList.remove('hidden');
});

closeinfo.addEventListener('click', () => {
  info.classList.add('hidden');
});

window.addEventListener('click', (e) => {
  if (e.target === info) {
    info.classList.add('hidden');
  }
});

createBoard();