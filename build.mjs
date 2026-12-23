// Packs everything in src/ into one self-contained index.html.
import { build } from 'esbuild';
import { readFileSync as read, writeFileSync } from 'fs';
import { gzipSync } from 'zlib';

const text = f => read('src/' + f, 'utf8'), b64 = f => read('src/' + f).toString('base64'), zip = f => gzipSync(read('src/' + f), { level: 9 }).toString('base64');
const js = (await build({ entryPoints: ['src/js/main.js'], bundle: true, minify: true, format: 'iife', target: 'es2022', legalComments: 'inline', write: false })).outputFiles[0].text;
const css = text('fonts/fonts.css').replace(/url\(([^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${b64('fonts/' + f)})`) + text('style.css');
const notice = `<!--
Chess Instructor. Licensed under the GNU General Public License, version 3: https://www.gnu.org/licenses/gpl-3.0.html
This page contains, and its source and full notices are listed in THIRD_PARTY_NOTICES.md beside it:
  Stockfish.js 18 (GPL-3.0), source: https://github.com/nmrugg/stockfish.js/tree/93c994592dcf3b4b21052ab925e9b534df9c0918
  three.js (MIT), chess.js (BSD-2-Clause), Alegreya and Alegreya Sans fonts (SIL Open Font License 1.1)

${['vendor/LICENSE-three.txt', 'vendor/LICENSE-chess.js.txt', 'fonts/OFL-Alegreya.txt', 'fonts/OFL-AlegreyaSans.txt'].map(f => text(f).replaceAll('--', '- -')).join('\n\n')}
-->`;
let html = text('index.html');
const swap = (a, b) => { if (!html.includes(a)) throw new Error('missing in src/index.html: ' + a); html = html.replace(a, () => b); };
swap('<meta charset="utf-8">\n', '<meta charset="utf-8">\n' + notice + '\n'); // charset stays in the first kilobyte
swap('<link rel="stylesheet" href="fonts/fonts.css">\n', '');
swap('<link rel="stylesheet" href="style.css">', `<style>\n${css}</style>`);
swap('<script type="module" src="js/main.js"></script>', `<script type="text/plain" id="engine-js">${zip('vendor/stockfish.js')}</script>\n<script type="text/plain" id="engine-wasm">${zip('vendor/stockfish.wasm')}</script>\n<script>${js.replaceAll('</script', '<\\/script')}</script>`);
writeFileSync('index.html', html);
console.log(`index.html ${(html.length / 1e6).toFixed(1)} MB`);
