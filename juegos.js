// Cambiar entre pestañas de juegos
function switchGame(game, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.getElementById('game-memory').classList.toggle('hidden', game !== 'memory');
    document.getElementById('game-math').classList.toggle('hidden', game !== 'math');
}

// ==========================================
// JUEGO 1: MEMORICE NAVIDEÑO
// ==========================================
const emojis = ['🎄', '🎅', '🎁', '⛄', '🦌', '🔔'];
let cards = [];
let flippedCards = [];
let moves = 0;
let matchedPairs = 0;
let lockBoard = false;

const memoryGrid = document.getElementById('memory-grid');
const movesCount = document.getElementById('moves-count');
const pairsCount = document.getElementById('pairs-count');
const memoryMsg = document.getElementById('memory-msg');

function initMemoryGame() {
    cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
    flippedCards = [];
    moves = 0;
    matchedPairs = 0;
    lockBoard = false;

    movesCount.textContent = moves;
    pairsCount.textContent = matchedPairs;
    memoryMsg.textContent = '';
    memoryGrid.innerHTML = '';

    cards.forEach((emoji) => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.dataset.emoji = emoji;
        card.textContent = '❄️'; // Reverso de la carta

        card.addEventListener('click', () => flipCard(card));
        memoryGrid.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard || card.classList.contains('flipped') || card.classList.contains('matched')) return;

    card.classList.add('flipped');
    card.textContent = card.dataset.emoji;
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesCount.textContent = moves;
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.emoji === card2.dataset.emoji) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        pairsCount.textContent = matchedPairs;
        flippedCards = [];

        if (matchedPairs === emojis.length) {
            memoryMsg.textContent = `🎉 ¡Excelente memoria! Ganaste en ${moves} movimientos.`;
        }
    } else {
        lockBoard = true;
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.textContent = '❄️';
            card2.textContent = '❄️';
            flippedCards = [];
            lockBoard = false;
        }, 800);
    }
}

document.getElementById('restart-memory').addEventListener('click', initMemoryGame);
initMemoryGame();

// ==========================================
// JUEGO 2: SUMAS DE DUENDES (DIDÁCTICO)
// ==========================================
const mathIcons = ['🎁', '🎄', '🍪', '⭐', '⛄'];
let mathScore = 0;
let correctAnswer = 0;

function generateMathProblem() {
    const a = Math.floor(Math.random() * 5) + 1; // 1 a 5
    const b = Math.floor(Math.random() * 5) + 1; // 1 a 5
    correctAnswer = a + b;

    const icon = mathIcons[Math.floor(Math.random() * mathIcons.length)];
    document.getElementById('math-visual').textContent = `${icon.repeat(a)}  +  ${icon.repeat(b)}`;
    document.getElementById('math-question').textContent = `${a} + ${b} = ?`;
    document.getElementById('math-feedback').textContent = '';

    // Generar 3 opciones (1 correcta y 2 distintas)
    const options = new Set([correctAnswer]);
    while (options.size < 3) {
        const fake = Math.max(2, correctAnswer + Math.floor(Math.random() * 5) - 2);
        options.add(fake);
    }

    const shuffledOptions = Array.from(options).sort(() => Math.random() - 0.5);
    const optionsContainer = document.getElementById('math-options');
    optionsContainer.innerHTML = '';

    shuffledOptions.forEach(num => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = num;
        btn.addEventListener('click', () => checkMathAnswer(num));
        optionsContainer.appendChild(btn);
    });
}

function checkMathAnswer(selected) {
    const feedback = document.getElementById('math-feedback');
    if (selected === correctAnswer) {
        mathScore++;
        document.getElementById('math-score').textContent = mathScore;
        feedback.textContent = '🌟 ¡Muy bien! ¡Respuesta correcta!';
        feedback.style.color = '#2ecc71';
        setTimeout(generateMathProblem, 1000);
    } else {
        feedback.textContent = '💪 ¡Casi! Cuenta los dibujitos e inténtalo otra vez.';
        feedback.style.color = '#ffd700';
    }
}

generateMathProblem();