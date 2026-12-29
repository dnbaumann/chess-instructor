# Third-party notices

`index.html` and `src/` include the work below. Each keeps its own license.

| Work | Version | License | Source |
| --- | --- | --- | --- |
| Stockfish.js (lite, single-threaded build) | 18.0.8 | GPL-3.0, see [LICENSE](LICENSE) | [Exact source commit](https://github.com/nmrugg/stockfish.js/tree/93c994592dcf3b4b21052ab925e9b534df9c0918), [package](https://registry.npmjs.org/stockfish/-/stockfish-18.0.8.tgz) |
| three.js | 0.180.0 | MIT, see [license](src/vendor/LICENSE-three.txt) | [mrdoob/three.js](https://github.com/mrdoob/three.js) |
| chess.js | 1.4.0 | BSD-2-Clause, see [license](src/vendor/LICENSE-chess.js.txt) | [jhlywa/chess.js](https://github.com/jhlywa/chess.js) |
| Alegreya and Alegreya Sans fonts | from Fontsource | SIL Open Font License 1.1, see [Alegreya](src/fonts/OFL-Alegreya.txt) and [Alegreya Sans](src/fonts/OFL-AlegreyaSans.txt) | [Alegreya](https://github.com/huertatipografica/Alegreya), [Alegreya Sans](https://github.com/huertatipografica/Alegreya-Sans) |
| Tactics puzzles in `src/js/puzzles.js` | selection from a 2022 copy | CC0 1.0 (public domain) | [Lichess puzzle database](https://database.lichess.org/#puzzles) |

Stockfish is by the Stockfish developers. Stockfish.js is by Nathan Rugg and Chess.com. The engine files in `src/vendor/stockfish.js` and `src/vendor/stockfish.wasm` are unmodified. The two add-on files taken from three.js, `OrbitControls.js` and `RoomEnvironment.js`, differ only in their import path.
