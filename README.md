# Chess Instructor

A realistic 3D chess board that plays against you, teaches openings, coaches you as you play and trains you on your own mistakes. It is one HTML page with no server, account or tracking.

![The 3D board during a game, with the coach open beside it](screenshot.png)

## What it does

- **Play** against Stockfish at eight strengths, on a wooden board you can turn, zoom and view from above.
- **Learn 40 openings** (20 offenses and 20 defenses, 129 lines). Walk through each line with the moves explained, then play it from memory.
- **Practice an opening in a real game.** The computer answers with moves from the lesson for as long as you follow it.
- **Get coaching** when you want it: warnings about serious mistakes, explanations, hints and threats.
- **Follow a running commentary.** Every move by both sides gets a note beside the board: what it does, how good it was, what was better and who stands better now. It works during a game and on saved ones.
- **Review your games.** See the moves that cost you most, why, and what was better.
- **Replay your mistakes.** Those positions, and moves the coach stopped, come back as puzzles until you have found a good move twice.
- **Solve 667 tactics puzzles** from real games: forks, pins, skewers, discovered attacks, removing the defender and checkmates. They get harder as you improve.
- **Practice 15 endgames** against the engine at full strength, with a warning when a move lets the result slip.

Games, lessons and training progress are saved in your browser only.

## Run it

Open `index.html` in a current version of Chrome, Edge, Firefox or Safari. The page is about 8 MB because the chess engine is inside it. It needs WebGL for the 3D board.

## Publish it with GitHub Pages

1. Create a repository and put the contents of this folder at its top level, with `index.html` directly inside the repository.
2. On GitHub, open **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a few minutes the game is at `https://<your-username>.github.io/<repository-name>/`.

On a free GitHub account, the repository has to be public for Pages to work.

## Change it

The readable source is in `src/`. `index.html` is built from it, so edit `src/` and rebuild. You need Node.js 20 or later.

```sh
npm install
npm run build          # writes index.html
npm start              # serves src/ at http://127.0.0.1:8123
npx playwright install chromium
npm test               # plays through the app in a browser
npm run check-lessons  # checks every lesson move with the engine
```

| File | What is in it |
| --- | --- |
| `src/js/openings.js` | The lessons, written as annotated moves |
| `src/js/coach.js` | How the coach judges and explains moves |
| `src/js/commentary.js` | The running commentary: wording and panel |
| `src/js/lesson.js` | Walk-through and practice |
| `src/js/train.js` | The Train tab: reviews, puzzles and endgames |
| `src/js/games.js` | Saved games, the review and the schedule for mistakes |
| `src/js/puzzles.js`, `src/js/endgames.js` | The puzzles and endgames |
| `src/js/engine.js` | The opponent and its strength levels |
| `src/js/board.js`, `src/js/pieces.js` | The 3D board and pieces |
| `src/js/main.js` | Rules, turns and the side panel |

## License

GNU General Public License, version 3. See [LICENSE](LICENSE). The page includes Stockfish, which uses that license. Other included work is listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
