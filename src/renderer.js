// constants are global

class Renderer {
    constructor(ctx, nextCtx) {
        this.ctx = ctx;
        this.nextCtx = nextCtx; // Canvas for "Next Piece"
    }

    // Draw the main board
    draw(board, activePiece, ghostPiece = null) {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);

        // Draw the locked board
        board.grid.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value > 0) {
                    this.drawBlock(this.ctx, x, y, value);
                }
            });
        });

        // Draw ghost piece if exists (optional but nice)
        if (ghostPiece) {
            this.drawGhostPiece(ghostPiece);
        }

        // Draw active piece
        if (activePiece) {
            activePiece.shape.forEach((row, y) => {
                row.forEach((value, x) => {
                    if (value > 0) {
                        this.drawBlock(this.ctx, activePiece.x + x, activePiece.y + y, activePiece.shapeIndex);
                    }
                });
            });
        }
    }

    drawBlock(ctx, x, y, colorIndex, isGhost = false) {
        const color = COLORS[colorIndex];
        const pX = x * BLOCK_SIZE;
        const pY = y * BLOCK_SIZE;

        if (isGhost) {
            // Ghost style: stroked only, low opacity
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.3;
            ctx.strokeRect(pX + 2, pY + 2, BLOCK_SIZE - 4, BLOCK_SIZE - 4);
            ctx.globalAlpha = 1.0;
        } else {
            // Neon Block Style
            // 1. Fill with glow
            ctx.shadowBlur = 10;
            ctx.shadowColor = color;
            ctx.fillStyle = color;
            // Slightly smaller to show grid lines
            ctx.fillRect(pX + 1, pY + 1, BLOCK_SIZE - 2, BLOCK_SIZE - 2);

            // 2. Inner glow/highlight for 3D effect
            ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.fillRect(pX + 1, pY + 1, BLOCK_SIZE - 2, 4); // Top highlight

            // 3. Optional: Outer glow via shadow (expensive, use sparingly or caching if slow)
            // For now, let's keep it simple CSS handles the outer glow of the canvas mostly
            // but we can add block-specific glow

            // To make it look "Neon", we can add a smaller bright center
            ctx.shadowColor = color;
            ctx.shadowBlur = 15;
            ctx.fillStyle = 'rgba(255,255,255, 0.5)';
            ctx.fillRect(pX + 8, pY + 8, BLOCK_SIZE - 16, BLOCK_SIZE - 16);

            // Reset shadow to avoid affecting other draws excessively
            ctx.shadowBlur = 0;
        }
    }

    drawGhostPiece(ghostPiece) {
        ghostPiece.shape.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value > 0) {
                    this.drawBlock(this.ctx, ghostPiece.x + x, ghostPiece.y + y, ghostPiece.shapeIndex, true);
                }
            });
        });
    }

    drawNextPiece(piece) {
        this.nextCtx.clearRect(0, 0, this.nextCtx.canvas.width, this.nextCtx.canvas.height);

        if (!piece) return;

        // Center the piece in the 100x100 canvas (approx 4x4 blocks max)
        // 4 blocks * 30 = 120, so we need to scale down or offset
        // Let's use smaller blocks for preview
        const PREVIEW_BLOCK_SIZE = 20;

        const offsetX = (this.nextCtx.canvas.width - piece.shape[0].length * PREVIEW_BLOCK_SIZE) / 2;
        const offsetY = (this.nextCtx.canvas.height - piece.shape.length * PREVIEW_BLOCK_SIZE) / 2;

        piece.shape.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value > 0) {
                    const color = COLORS[piece.shapeIndex];
                    const pX = offsetX + x * PREVIEW_BLOCK_SIZE;
                    const pY = offsetY + y * PREVIEW_BLOCK_SIZE;

                    this.nextCtx.fillStyle = color;
                    this.nextCtx.fillRect(pX, pY, PREVIEW_BLOCK_SIZE - 2, PREVIEW_BLOCK_SIZE - 2);
                }
            });
        });
    }
}
