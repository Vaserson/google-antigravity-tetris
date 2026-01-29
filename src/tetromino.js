// SHAPES, COLORS are global now

class Tetromino {
    constructor(shapeIndex) {
        this.shapeIndex = shapeIndex; // 1-7
        this.shape = SHAPES[shapeIndex];
        this.color = COLORS[shapeIndex];
        this.x = 3; // Starting X (center-ish)

        // Calculate spawn offset to eliminate top gap
        // Find first row with any non-zero value
        const firstOccupiedRow = this.shape.findIndex(row => row.some(val => val > 0));
        this.y = -firstOccupiedRow;
    }

    // Basic rotation (simple matrix transposition + reverse for 90 deg)
    // For a more advanced SRS, we'd need offset tables. 
    // This is a simple implementation for now.
    rotate() {
        // Transpose
        let newShape = this.shape[0].map((val, index) =>
            this.shape.map(row => row[index]).reverse()
        );

        // Clone to avoid mutating if we need to revert (handled by board controller)
        return newShape;
    }

    // Returns a deep copy of the current instance
    clone() {
        const p = new Tetromino(this.shapeIndex);
        p.shape = JSON.parse(JSON.stringify(this.shape));
        p.x = this.x;
        p.y = this.y;
        return p;
    }
}
