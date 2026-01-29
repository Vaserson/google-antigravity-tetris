# 🕹️ Neon Tetris

> A modern, cyberpunk-inspired implementation of the classic Tetris game built with **Vanilla JavaScript** and **HTML5 Canvas**.

![Neon Tetris Gameplay](assets/gameplay.png)

## ✨ Features

- **Neon Aesthetics**: Vibrant colors, glowing blocks, and a dark "glassmorphism" UI.
- **Smooth Gameplay**: 60FPS rendering loop using `requestAnimationFrame`.
- **Core Mechanics**:
  - Full Tetromino set (I, J, L, O, S, T, Z) with standard colors.
  - Ghost Piece (landing preview).
  - Wall Kicks & Collision Detection.
  - Score, Level, and Line tracking.
  - "Next Piece" preview using a secondary canvas.
- **Responsive Controls**: Zero-input lag keyboard handling.
- **Customizable Glow**: Easily adjustable neon intensity in the code.

## 🎮 How to Play

1.  **Open** `index.html` in any modern web browser.
2.  Press **Space** or Click **PLAY** to start.

### Controls

| Key | Action |
| :--- | :--- |
| **⬅️ Left Arrow** | Move Left |
| **➡️ Right Arrow** | Move Right |
| **⬆️ Up Arrow** | Rotate Clockwise |
| **⬇️ Down Arrow** | Soft Drop (Faster Fall) |
| **Spacebar** | **Hard Drop** (Instant Place) |
| **P** | Pause Game |

## 🛠️ Technical Details

This project uses no external libraries or frameworks. Everything is built from scratch:
-   **Structure**: Clean separation of concerns (`Board`, `Tetromino`, `Renderer`, `GameController`).
-   **Rendering**: Optimized Canvas 2D API calls with `shadowBlur` for the neon effect.
-   **State Management**: Simple state machine for Menu, Playing, Paused, and Game Over states.

### Customizing the Glow
Want more neon? Edit `src/renderer.js`:

```javascript
// Inside drawBlock()
ctx.shadowBlur = 10; // Increase this value for stronger bloom!
```

## 🚀 Future Improvements

- [ ] High Score LocalStorage persistence.
- [ ] Sound Effects (SFX) and Synthwave background music.
- [ ] Mobile touch controls.

---
*Created by [Antigravity/Gemini] - 2026*
