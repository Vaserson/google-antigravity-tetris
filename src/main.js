// GameController is global

const canvas = document.getElementById('tetris');
const ctx = canvas.getContext('2d');
const nextCanvas = document.getElementById('next-piece-canvas');
const nextCtx = nextCanvas.getContext('2d');

const game = new GameController(ctx, nextCtx);

const startBtn = document.getElementById('start-btn');
const overlay = document.getElementById('overlay');
const restartBtn = document.getElementById('restart-btn');

startBtn.addEventListener('click', () => {
    overlay.classList.remove('visible');
    game.start();
});

restartBtn.addEventListener('click', () => {
    // Hide Game Over
    document.getElementById('game-over').classList.remove('visible');
    game.start();
});

console.log('Tetris initialized');
