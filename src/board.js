// constants are global

class Board {
    constructor(ctx) {
        this.ctx = ctx;
        this.grid = this.getEmptyGrid();
    }

    getEmptyGrid() {
        return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
    }

    reset() {
        this.grid = this.getEmptyGrid();
    }

    // Collision detection
    // p: Tetromino instance
    // moveX, moveY: intended movement offsets
    // shape: optional, if checking a rotated shape
    isValidMove(p, moveX, moveY, shape = p.shape) {
        for (let y = 0; y < shape.length; y++) {
            for (let x = 0; x < shape[y].length; x++) {
                if (shape[y][x] > 0) {
                    const newX = p.x + x + moveX;
                    const newY = p.y + y + moveY;

                    // Wall collisions
                    if (newX < 0 || newX >= COLS || newY >= ROWS) {
                        return false;
                    }

                    // Block collisions (ignore if above board, though usually y >= 0)
                    if (newY >= 0 && this.grid[newY][newX] > 0) {
                        return false;
                    }
                }
            }
        }
        return true;
    }

    // Lock the piece into the grid
    lockPiece(p) {
        console.log(`Locking piece type ${p.shapeIndex} at y=${p.y}`);
        for (let y = 0; y < p.shape.length; y++) {
            for (let x = 0; x < p.shape[y].length; x++) {
                if (p.shape[y][x] > 0) {
                    // Game Over condition: locking above screen
                    if (p.y + y < 0) {
                        return false; // excessive check, usually handled in Game loop
                    }
                    this.grid[p.y + y][p.x + x] = p.shapeIndex;
                }
            }
        }
        return true;
    }

    // Check for full lines and clear them
    // Returns number of lines cleared
    clearLines() {
        let lines = 0;

        // Loop from bottom to top
        for (let y = ROWS - 1; y >= 0; y--) {
            // Check if every cell in row is > 0
            if (this.grid[y].every(value => value > 0)) {
                // Remove the row
                this.grid.splice(y, 1);
                // Add new empty row at top
                this.grid.unshift(Array(COLS).fill(0));
                lines++;
                y++; // check same row index again since we shifted down
            }
        }

        return lines;
    }
}
