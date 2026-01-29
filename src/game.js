// classes and constants are global

class GameController {
    constructor(ctx, nextCtx) {
        this.board = new Board(ctx);
        this.renderer = new Renderer(ctx, nextCtx);

        this.score = 0;
        this.level = 0;
        this.lines = 0;
        this.gameOver = false;
        this.isPaused = false;

        this.activePiece = null;
        this.nextPiece = null; // To check what's coming
        this.requestId = null;

        // Timing
        this.time = { start: performance.now(), elapsed: 0, level: LEVEL_SPEED[0] };

        // Bind input
        this.handleInput = this.handleInput.bind(this);
        document.addEventListener('keydown', this.handleInput);

        // UI Elements
        this.scoreEl = document.getElementById('score');
        this.levelEl = document.getElementById('level');
        this.linesEl = document.getElementById('lines');
        this.gameOverEl = document.getElementById('game-over');
        this.finalScoreEl = document.getElementById('final-score');
    }

    start() {
        this.reset();
        this.spawnPiece();
        this.loop();
    }

    reset() {
        this.board.reset();
        this.score = 0;
        this.lines = 0;
        this.level = 0;
        this.updateStats();
        this.gameOver = false;
        this.isPaused = false;
        this.time = { start: performance.now(), elapsed: 0, level: LEVEL_SPEED[0] };

        // Get first next piece
        this.nextPiece = this.createRandomPiece();

        // Hide game over
        this.gameOverEl.classList.remove('visible');
    }

    createRandomPiece() {
        const index = Math.floor(Math.random() * 7) + 1;
        return new Tetromino(index);
    }

    spawnPiece() {
        this.activePiece = this.nextPiece;
        this.nextPiece = this.createRandomPiece();
        this.renderer.drawNextPiece(this.nextPiece);

        // Check spawn collision (Game Over)
        if (!this.board.isValidMove(this.activePiece, 0, 0)) {
            this.handleGameOver();
        }
    }

    handleGameOver() {
        this.gameOver = true;
        cancelAnimationFrame(this.requestId);
        this.finalScoreEl.innerText = this.score;
        this.gameOverEl.classList.add('visible');
    }

    loop(now = 0) {
        if (this.gameOver) return;

        // Throttling frames for gravity
        this.time.elapsed = now - this.time.start;
        if (this.time.elapsed > this.time.level) {
            this.time.start = now;
            this.drop();
        }

        this.draw();
        this.requestId = requestAnimationFrame(this.loop.bind(this));
    }

    draw() {
        const ghost = this.getGhostPiece();
        this.renderer.draw(this.board, this.activePiece, ghost);
    }

    getGhostPiece() {
        if (!this.activePiece) return null;

        const ghost = this.activePiece.clone();

        // Drop ghost until it hits something
        while (this.board.isValidMove(ghost, 0, 1)) {
            ghost.y++;
        }
        return ghost;
    }

    drop() {
        if (this.isPaused) return;

        if (this.board.isValidMove(this.activePiece, 0, 1)) {
            this.activePiece.y++;
        } else {
            // Lock
            this.board.lockPiece(this.activePiece);

            // Clear lines
            const linesCleared = this.board.clearLines();
            if (linesCleared > 0) {
                this.updateScore(linesCleared);
            }

            // Spawn new
            this.spawnPiece();
        }
    }

    hardDrop() {
        while (this.board.isValidMove(this.activePiece, 0, 1)) {
            this.activePiece.y++;
            this.score += POINTS.HARD_DROP; // Hard drop bonus per cell
        }
        this.time.start = performance.now(); // Reset timer to avoid double drop
        this.drop(); // Lock it
        this.updateStats(); // Update bonus score
    }

    move(dir) {
        if (this.board.isValidMove(this.activePiece, dir, 0)) {
            this.activePiece.x += dir;
        }
    }

    rotate() {
        // Clone to check rotation validity
        const p = this.activePiece.clone();
        p.shape = p.rotate();

        // Basic wall kick (try moving left/right if rotation fails)
        if (this.board.isValidMove(p, 0, 0)) {
            this.activePiece.shape = p.shape;
        } else if (this.board.isValidMove(p, 1, 0)) { // Kick right
            this.activePiece.x += 1;
            this.activePiece.shape = p.shape;
        } else if (this.board.isValidMove(p, -1, 0)) { // Kick left
            this.activePiece.x -= 1;
            this.activePiece.shape = p.shape;
        }
    }

    handleInput(event) {
        if (this.gameOver) return;

        // Prevent default scrolling for game keys
        if ([KEY.UP, KEY.DOWN, KEY.LEFT, KEY.RIGHT, KEY.SPACE].includes(event.key)) {
            event.preventDefault();
        }

        if (event.key === KEY.PAUSE) {
            this.isPaused = !this.isPaused;
            // TODO: Show pause overlay
            return;
        }

        if (this.isPaused) return;

        if (event.key === KEY.LEFT) {
            this.move(-1);
        } else if (event.key === KEY.RIGHT) {
            this.move(1);
        } else if (event.key === KEY.DOWN) {
            this.drop();
            this.score += POINTS.SOFT_DROP;
            this.updateStats();
        } else if (event.key === KEY.UP) {
            this.rotate();
        } else if (event.key === KEY.SPACE) {
            this.hardDrop();
        }
    }

    updateScore(lines) {
        if (lines > 0) {
            if (lines === 1) this.score += POINTS.SINGLE * (this.level + 1);
            else if (lines === 2) this.score += POINTS.DOUBLE * (this.level + 1);
            else if (lines === 3) this.score += POINTS.TRIPLE * (this.level + 1);
            else if (lines === 4) this.score += POINTS.TETRIS * (this.level + 1);

            this.lines += lines;

            // Level up every 10 lines
            this.level = Math.floor(this.lines / 10);

            // Increase speed
            const speed = LEVEL_SPEED[this.level] || 100;
            this.time.level = speed;
        }
        this.updateStats();
    }

    updateStats() {
        this.scoreEl.innerText = this.score;
        this.levelEl.innerText = this.level;
        this.linesEl.innerText = this.lines;
    }

    stop() {
        cancelAnimationFrame(this.requestId);
        document.removeEventListener('keydown', this.handleInput);
    }
}
