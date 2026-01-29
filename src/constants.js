const COLS = 10;
const ROWS = 20;
const BLOCK_SIZE = 30; // 30px per block

const KEY = {
    LEFT: 'ArrowLeft',
    RIGHT: 'ArrowRight',
    DOWN: 'ArrowDown',
    UP: 'ArrowUp',
    SPACE: ' ',
    PAUSE: 'p',
    ESC: 'Escape'
};

const COLORS = [
    null,
    '#00f3ff', // I - Cyan/Neon Blue
    '#bc13fe', // J - Purple
    '#ff9900', // L - Orange
    '#f0ff00', // O - Yellow
    '#00ff9f', // S - Neon Green
    '#ff0055', // T - Pink/Red ish
    '#ff0000'  // Z - Red
];

// Standard Tetromino shapes
const SHAPES = [
    [],
    [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]], // I
    [[2, 0, 0], [2, 2, 2], [0, 0, 0]], // J
    [[0, 0, 3], [3, 3, 3], [0, 0, 0]], // L
    [[4, 4], [4, 4]], // O
    [[0, 5, 5], [5, 5, 0], [0, 0, 0]], // S
    [[0, 6, 0], [6, 6, 6], [0, 0, 0]], // T
    [[7, 7, 0], [0, 7, 7], [0, 0, 0]]  // Z
];

const POINTS = {
    SINGLE: 100,
    DOUBLE: 300,
    TRIPLE: 500,
    TETRIS: 800,
    SOFT_DROP: 1,
    HARD_DROP: 2
};

const LEVEL_SPEED = {
    0: 800,
    1: 720,
    2: 630,
    3: 550,
    4: 470,
    5: 380,
    6: 300,
    7: 220,
    8: 130,
    9: 100,
    10: 80 // Cap at some point
};
