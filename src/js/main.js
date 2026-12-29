// The game: rules, turns, the side panel and saving. Drawing lives in board.js, the opponent in engine.js.
import { Chess } from '../vendor/chess.js';
import { Engine, LEVELS } from './engine.js';
import { Board } from './board.js';
import { Lesson } from './lesson.js';
import { OPENINGS, byId, key, noteFor } from './openings.js';
import { Trainer } from './train.js';
import { keepGame, openingOf, addMistake, describe } from './games.js';
import { Commentary } from './commentary.js';
import * as Coach from './coach.js';

const $ = id => document.getElementById(id), KEY = 'chess-instructor-game';
const { NAMES, WORTH } = Coach;
const GLYPH = { p: '♟\uFE0E', n: '♞\uFE0E', b: '♝\uFE0E', r: '♜\uFE0E', q: '♛\uFE0E' };
const other = c => c === 'w' ? 'b' : 'w', word = c => c === 'w' ? 'White' : 'Black';
const pause = ms => new Promise(r => setTimeout(r, ms));

let game = new Chess(), me = 'w', level = 2, resigned = null, sound = true;
let ply = null;        // null shows the live position; a number shows that many half-moves
let picked = null, cursor = null, moving = false, thinking = false, turnId = 0, trouble = '', board, engine;
let mode = 'play', lesson, trainer, drill = null; // drill: id of the opening being practiced in this game
let coach = true, tip = '', warning = null, arrow = null, glow = null, hintStep = 0, study = null, asking = false;
let talking = false, talk; // the commentary view: the same game, with notes on every move beside the board
let gid = Date.now(), caught = []; // caught: moves the coach stopped in this game, for the review

/* ---------- state ---------- */
const lan = m => m.from + m.to + (m.promotion || '');
const state = () => ({ moves: game.history({ verbose: true }).map(lan).slice(0, warning ? -1 : undefined), me, level, resigned, sound, coach, drill, gid, caught, talking });
function save() { try { localStorage.setItem(KEY, JSON.stringify(state())); } catch { } }
function restore(s) {
  try {
    if (!s || !Array.isArray(s.moves)) return;
    const g = new Chess(); for (const m of s.moves) g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
    game = g; me = s.me === 'b' ? 'b' : 'w'; level = LEVELS[s.level] ? s.level : 2; resigned = s.resigned || null; sound = s.sound !== false; coach = s.coach !== false; drill = byId(s.drill) ? s.drill : null; gid = s.gid || gid; talking = s.talking === true; caught = Array.isArray(s.caught) ? s.caught : [];
  } catch (e) { console.warn('Could not restore the saved game', e); }
}
const over = () => resigned || game.isGameOver();
const live = () => ply === null;
const myTurn = () => live() && !moving && !thinking && !over() && game.turn() === me;

function shown() { // the position on the board: live, or an earlier one while stepping back
  if (mode !== 'play') { const g = desk().game; return { g, h: g.history({ verbose: true }) }; }
  const h = game.history({ verbose: true }), n = ply ?? h.length;
  const g = n === h.length ? game : new Chess(n ? h[n - 1].after : undefined);
  return { g, h: h.slice(0, n) };
}
const lostIn = h => h.filter(m => m.captured).map(m => ({ color: other(m.color), type: m.captured }));

/* ---------- drawing ---------- */
function arrange() { const { g, h } = shown(); board?.arrange(g.board().flat().filter(Boolean), lostIn(h)); marks(); }
function marks() {
  const { g, h } = shown(), last = h.at(-1);
  const king = g.inCheck() ? g.board().flat().find(p => p && p.type === 'k' && p.color === g.turn())?.square : null;
  const d = desk(), targets = picked ? [...new Map(g.moves({ square: picked, verbose: true }).map(m => [m.to, { square: m.to, take: !!m.captured }])).values()] : [];
  board?.mark({ last: last && [last.from, last.to], picked: picked || d.glow, targets, check: king, cursor, arrow: d.arrow, slip: d.wrong });
}
function result() {
  if (resigned) return ['You resigned', `${word(other(me))} wins.`];
  if (game.isCheckmate()) return game.turn() === me ? ['Checkmate', 'The computer wins this one.'] : ['Checkmate, you win', `Won against ${LEVELS[level].name}.`];
  if (game.isStalemate()) return ['Draw by stalemate', `${word(game.turn())} has no legal move and is not in check.`];
  if (game.isInsufficientMaterial()) return ['Draw', 'Neither side has enough pieces left to checkmate.'];
  if (game.isThreefoldRepetition()) return ['Draw by repetition', 'The same position came up three times.'];
  return ['Draw by the fifty-move rule', 'Fifty moves passed without a capture or a pawn move.'];
}
function panel() {
  coachPanel(); if (talking && mode === 'play') narrate();
  const h = game.history({ verbose: true }), n = ply ?? h.length;
  let t, d;
  if (!live()) { t = n ? `After ${Math.ceil(n / 2)}${n % 2 ? '.' : '...'} ${h[n - 1].san}` : 'Starting position'; d = 'Step to the latest move to keep playing.'; }
  else if (over()) [t, d] = result();
  else if (trouble && game.turn() !== me) { t = 'The opponent could not load'; d = trouble; }
  else if (game.turn() === me) { t = game.inCheck() ? 'You are in check' : 'Your move'; d = h.length ? `The computer played ${h.at(-1).san}.` : `You have ${word(me)}.`; }
  else if (warning) { t = 'Wait a moment'; d = `Take back ${h.at(-1).san}, or play on.`; }
  else { t = 'The computer is thinking'; d = $('load').hidden ? LEVELS[level].name : 'Loading the opponent first.'; }
  $('turn').textContent = t; $('detail').textContent = d;

  const lost = lostIn(h.slice(0, n)), sum = c => lost.filter(x => x.color === c).reduce((s, x) => s + WORTH[x.type], 0);
  $('sides').replaceChildren(...[other(me), me].map(c => {
    const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'), i = document.createElement('i');
    i.style.background = c === 'w' ? '#efd09a' : '#1b0d0a'; dt.textContent = c === me ? 'You' : `Computer, ${LEVELS[level].name}`;
    const took = lost.filter(x => x.color === other(c)).sort((a, b) => WORTH[b.type] - WORTH[a.type]);
    dd.textContent = took.map(x => GLYPH[x.type]).join(''); dd.style.color = c === 'w' ? '#b98d80' : '#efd09a';
    if (took.length) dd.setAttribute('aria-label', 'Captured: ' + took.map(x => NAMES[x.type]).join(', '));
    const up = sum(other(c)) - sum(c); if (up > 0) { const b = document.createElement('b'); b.textContent = '+' + up; dd.append(b); }
    row.append(i, dt, dd); return row;
  }));

  $('empty').hidden = !!h.length;
  const rows = [];
  for (let i = 0; i < h.length; i += 2) {
    const li = document.createElement('li'), no = document.createElement('span'); no.textContent = i / 2 + 1 + '.'; li.append(no);
    for (const k of [i, i + 1]) if (h[k]) { const b = document.createElement('button'); b.textContent = h[k].san; b.onclick = () => step(k + 1); if (k + 1 === n) b.setAttribute('aria-current', 'step'); li.append(b); }
    rows.push(li);
  }
  $('moves').replaceChildren(...rows);
  const cur = $('moves').querySelector('[aria-current]'), box = $('sheet');
  if (cur) { const y = cur.offsetTop; if (y < box.scrollTop + 10 || y > box.scrollTop + box.clientHeight - 45) box.scrollTop = y - box.clientHeight / 2; }

  $('p-review').hidden = !over() || !h.length || !live();
  $('first').disabled = $('prev').disabled = n === 0; $('next').disabled = $('last').disabled = live();
  $('undo').disabled = !h.some(m => m.color === me) || moving; $('resign').disabled = !!over() || !h.length; $('copy').disabled = !h.length;
  $('sound').textContent = sound ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed', sound);
}
function narrate() { // a move the coach is still questioning gets no note yet
  const all = game.history({ verbose: true }), moves = warning ? all.slice(0, -1) : all, done = over();
  talk.update({ moves, me, ply: ply ?? moves.length, hide: !done && (game.turn() === me || !!warning), end: done ? result().join('. ') : '', draw: !!done && !resigned && !game.isCheckmate() });
}
function refresh() { arrange(); if (mode === 'play') panel(); }

/* ---------- the coach ---------- */
const where = () => { const m = game.history({ verbose: true }).map(lan); return 'startpos' + (m.length ? ' moves ' + m.join(' ') : ''); };
// Which lesson does the game so far belong to? Returns the opening, and whether the last move is still in its book.
function book(sans) {
  const fits = (o, n) => o.lines.some(l => l.sans.length >= n && key(l.sans.slice(0, n)) === key(sans.slice(0, n)));
  for (let n = sans.length; n > 1; n--) {
    const all = (drill ? [byId(drill)] : OPENINGS).filter(o => fits(o, n)), own = all.filter(o => o.side === me), c = own.length ? own : all; // the student's own lessons come first
    if (c.length === 1) return { o: c[0], depth: n, inside: n === sans.length };
    if (c.length) return null; // still shared by several openings
  }
  return null;
}
function coachPanel() {
  const on = coach, ready = myTurn() && !warning; $('coach').classList.toggle('warn', !!warning && on); $('c-on').setAttribute('aria-checked', on);
  $('c-text').textContent = on ? tip || 'I will speak up when a move needs a second look. Ask me for a hint at any time.' : 'Off. Turn me on for warnings, explanations and hints while you play.';
  $('c-warn').hidden = !on || !warning; $('w-text').textContent = tip; $('views').hidden = !$('c-warn').hidden; $('c-ask').hidden = !on || !!warning; $('c-hint').disabled = $('c-threat').disabled = !ready || asking || !!trouble;
  $('c-hint').textContent = hintStep ? 'Show me the move' : 'Give me a hint';
}
function prepare() { // study the position while the student thinks
  if (!coach || !myTurn()) return; const n = game.history().length;
  if (study?.n !== n || study.game !== game) { study = { n, game, lines: engine.analyse(where(), { ms: 700, lines: 3 }) }; study.lines.catch(() => {}); }
}
// After the student's move: comment on it. Resolves true when the coach wants them to stop and look.
async function review(m, before, id) {
  const sans = game.history(), b = book(sans), was = book(sans.slice(0, -1));
  if (b?.inside) { tip = `${b.o.name}. ${m.san}: ${noteFor(b.o, game.history({ verbose: true }))}`; return false; }
  tip = 'Checking your move.'; coachPanel();
  const [pre, post] = await Promise.all([before, engine.analyse(where(), { ms: 500 })]); if (id !== turnId) return false;
  const v = Coach.judge(m, pre, post); if (!v) { tip = ''; return false; }
  const left = was?.inside && was.o.side === me ? [...(was.o.next.get(key(sans.slice(0, -1))) || [])] : [], lead = left.length ? `Your ${was.o.name} lesson plays ${left[0]} here. ` : '';
  if (v.stop) { warning = Object.assign(v, { m, pre }); tip = `${lead}${v.why}${v.missed && v.bestPiece ? ` Look again at your ${v.bestPiece}.` : ' Do you want to look for something safer?'}`; return true; }
  tip = lead + Coach.remark(v); return false;
}
function noteReply(m) { // after the computer's move
  const sans = game.history(), b = book(sans), was = book(sans.slice(0, -1));
  if (b?.inside) tip = `${b.o.name}. ${m.san}: ${noteFor(b.o, game.history({ verbose: true }))}`;
  else if (was?.inside && was.o.side === me && was.o.next.has(key(sans.slice(0, -1)))) tip = `The computer left your ${was.o.name} lesson with ${m.san}. Keep to the same ideas: ${was.o.ideas[0]}`;
}
async function ask(what) {
  if (!myTurn() || asking) return; const id = turnId, at = game.history().length, gone = () => id !== turnId || at !== game.history().length; asking = true; coachPanel();
  try {
    if (what === 'hint') {
      const sans = game.history(), b = book(sans), next = b?.inside && b.o.side === me && b.o.next.get(key(sans));
      let line; if (next) { const m = new Chess(game.fen()).move([...next][0]); line = { move: m.lan, pv: [m.lan], cp: 0, mate: null }; } else { prepare(); [line] = await study.lines; }
      if (gone() || !line) return;
      const from = line.move.slice(0, 2), to = line.move.slice(2, 4);
      if (!hintStep) { hintStep = 1; glow = from; tip = next ? `Your ${b.o.name} lesson has a move here. It is with the ${NAMES[game.get(from).type]} on ${from}.` : Coach.hintOpener(game.fen(), line); }
      else {
        glow = null; arrow = [from, to]; const m = new Chess(game.fen()).move({ from, to, promotion: line.move[4] });
        tip = `${m.san}. ${next ? noteFor(b.o, [...game.history({ verbose: true }), m]) : Coach.reason(game.fen(), line)}`;
      }
    } else if (game.inCheck()) tip = 'Yes, your king is in check. Move it, block the check, or capture the attacker.';
    else {
      const f = Coach.passFen(game.fen()), [line] = await engine.analyse('fen ' + f, { ms: 500 }); if (gone()) return;
      const t = line && Coach.threat(f, line); tip = t?.text || 'I see no threat right now.'; if (t?.arrow) { arrow = t.arrow; glow = null; hintStep = 0; }
    }
  } catch (e) { console.error(e); if (!gone()) tip = 'I could not check that. Try again in a moment.'; study = null; }
  finally { asking = false; if (id === turnId) { marks(); } coachPanel(); }
}

/* ---------- sound: a short wooden knock ---------- */
let audio;
function knock(heavy) {
  if (!sound) return;
  try {
    audio ??= new AudioContext(); if (audio.state === 'suspended') audio.resume();
    const t = audio.currentTime, len = .09, buf = audio.createBuffer(1, audio.sampleRate * len, audio.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / d.length * 9);
    const s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
    s.buffer = buf; f.type = 'bandpass'; f.frequency.value = heavy ? 520 : 820; f.Q.value = 2.2; g.gain.value = heavy ? 1.5 : 1;
    s.connect(f).connect(g).connect(audio.destination); s.start(t);
  } catch { }
}

/* ---------- playing ---------- */
async function play(from, to, { promotion, dropped } = {}) {
  const taken = lostIn(game.history({ verbose: true }));
  let m; try { m = game.move({ from, to, promotion }); } catch { return false; }
  const id = turnId, before = coach && m.color === me ? study?.game === game && study.n === game.history().length - 1 ? study.lines : engine.analyse('fen ' + m.before, { ms: 500, lines: 3 }) : null;
  picked = arrow = glow = null; hintStep = 0; moving = true; save(); marks(); panel();
  if (board) { const p = board.play(m, taken.filter(x => x.color === other(m.color)).length, dropped); setTimeout(() => id === turnId && knock(m.captured), dropped ? 40 : 300); await p; }
  if (id !== turnId) return true;
  moving = false; refresh();
  if (game.isCheckmate()) board?.topple(game.turn());
  if (over()) { tip = ''; keep(); panel(); return true; }
  if (coach && m.color === me) {
    let stop = false; thinking = true;
    try { stop = await review(m, before, id); } catch (e) { console.error(e); tip = ''; }
    if (id !== turnId) return true;
    thinking = false; if (stop) { save(); panel(); return true; }
  } else if (coach) noteReply(m);
  panel(); reply(); return true;
}
async function reply() {
  if (mode !== 'play' || over() || thinking || moving || warning) return;
  if (game.turn() === me) { prepare(); return; }
  const id = turnId; thinking = true; panel();
  try {
    const think = () => engine.choose(game.history({ verbose: true }).map(lan), level); // tried twice, as a stalled engine restarts itself
    const lesson = drill && byId(drill).next.get(key(game.history())); // practicing an opening: answer from its lines
    const [best] = await Promise.all([lesson ? new Chess(game.fen()).move([...lesson][Math.random() * lesson.size | 0]).lan : think().catch(think), pause(650)]);
    if (id !== turnId) return;
    thinking = false; if (!live()) { ply = null; arrange(); }
    await play(best.slice(0, 2), best.slice(2, 4), { promotion: best[4] });
  } catch (e) { if (id === turnId) { thinking = false; console.error(e); trouble = 'Reload the page to try again. Your game is saved.'; panel(); } }
}
// A game goes into the history when it ends, or when it is left after a fair number of moves.
function keep() {
  const { moves } = state(), sans = game.history().slice(0, moves.length), done = over(); if (!moves.length || (!done && moves.length < 16)) return null;
  const result = resigned ? 'resigned' : !done ? 'open' : !game.isCheckmate() ? 'draw' : game.turn() === me ? 'loss' : 'win';
  return keepGame({ id: gid, date: Date.now(), me, level, moves, result, opening: openingOf(sans), caught: caught.filter(c => c.ply < moves.length) });
}
function noteCaught() { // the coach stopped this move and it is being taken back: worth replaying later
  if (!warning) return; const it = describe(warning.m, warning.pre, warning, game.history().length - 1, { caught: true });
  caught = [...caught.filter(c => c.fen !== it.fen), it].slice(-12); addMistake({ ...it, me, date: Date.now() });
}
function interrupt() { turnId++; warning = arrow = glow = null; hintStep = 0; tip = ''; engine.stop(); thinking = moving = false; picked = null; ply = null; board?.halt(); $('promo').close(); }
function takeBack() {
  if (!game.history({ verbose: true }).some(m => m.color === me)) return;
  noteCaught(); interrupt(); resigned = null;
  do game.undo(); while (game.turn() !== me);
  save(); refresh(); prepare();
}
function step(n) { const len = game.history().length; if (moving || warning) return; ply = n >= len ? null : Math.max(0, n); picked = null; refresh(); }
function begin(side, lv, opening = null, sans = []) {
  keep(); interrupt(); if (mode !== 'play') desk().stop(); show('play'); game = new Chess(); gid = Date.now(); caught = []; for (const s of sans) game.move(s); drill = opening; me = side; level = lv; resigned = null; engine.newGame().catch(() => {}); save();
  board?.look(board.view, me); refresh(); reply();
}

/* ---------- choosing moves ---------- */
// Playing and lessons share the same clicking and dragging.
const mine = sq => { const p = game.get(sq); return !!p && p.color === me; };
const table = { get game() { return game; }, get me() { return me; }, get glow() { return glow; }, get arrow() { return live() ? arrow : talking ? talk.arrow(ply) : null; }, can: myTurn, mine, play(a, b, o) { play(a, b, o); return true; } };
const desk = () => ({ learn: lesson, train: trainer })[mode] || table;
// null: not a legal move. false: legal but refused by the lesson. true: played.
function attempt(from, to, dropped) {
  const d = desk(), ms = d.game.moves({ square: from, verbose: true }).filter(m => m.to === to); if (!ms.length) return null;
  if (!ms[0].promotion) return d.play(from, to, { dropped });
  const box = $('promo').querySelector('div'), id = turnId;
  box.replaceChildren(...['q', 'r', 'b', 'n'].map(p => { const b = document.createElement('button'); b.textContent = NAMES[p][0].toUpperCase() + NAMES[p].slice(1); b.onclick = () => { $('promo').close(); if (id === turnId) d.play(from, to, { promotion: p, dropped }); }; return b; }));
  $('promo').showModal(); return true;
}
function pick(sq, dragging, ground) {
  if (warning && mode === 'play') { // reaching for a piece takes the warned move back
    if (!sq || !mine(sq)) return; const m = game.history({ verbose: true }).at(-1); takeBack();
    picked = sq === m.to ? m.from : mine(sq) ? sq : null; marks(); return picked;
  }
  const d = desk();
  if (d.slip && sq && d.mine(sq)) { const m = d.game.history({ verbose: true }).at(-1); d.takeBack(); sq = sq === m.to ? m.from : sq; picked = d.mine(sq) ? sq : null; marks(); return picked; }
  if (!d.can()) { if (mode === 'play' && !live()) step(Infinity); return; }
  if (!dragging && picked) { // a tall piece can hide the square meant, so try the square under the pointer too
    for (const t of new Set([sq, ground])) if (t && t !== picked) { const r = attempt(picked, t); if (r) return; if (r === false) { picked = null; marks(); return; } }
  }
  picked = sq && d.mine(sq) && (dragging || sq !== picked) ? sq : null; marks();
}

/* ---------- playing or learning ---------- */
function show(m) {
  if (mode !== m) { mode = m; picked = cursor = null; }
  for (const k of ['play', 'learn', 'train']) { $(k).hidden = k !== m; $('t-' + k).setAttribute('aria-pressed', k === m && !(k === 'play' && talking)); }
  const on = m === 'play' && talking; $('t-talk').setAttribute('aria-pressed', on); $('play').classList.toggle('talking', on); document.body.classList.toggle('wide', on);
}
function leave() { // put the current activity aside
  if (mode !== 'play') { desk().stop(); board?.halt(); return; }
  const w = warning; noteCaught(); interrupt(); if (w) { game.undo(); save(); }
}
function goLearn() { if (mode === 'learn') return; leave(); show('learn'); lesson.stop(); if (lesson.o) lesson.walk(lesson.line); else { lesson.reset(); lesson.render(); } board?.look(board.view, lesson.me); refresh(); }
function goTrain() { if (mode === 'train') return; leave(); show('train'); board?.look(board.view, trainer.me); refresh(); trainer.resume(); }
function goPlay(e, on = false) {
  const was = mode; talking = on; if (was === 'play') { show('play'); save(); marks(); panel(); return; }
  leave(); show('play'); save(); board?.look(board.view, me); refresh(); reply();
}

/* ---------- controls ---------- */
function controls() {
  $('first').onclick = () => step(0); $('last').onclick = () => step(Infinity);
  $('prev').onclick = () => step((ply ?? game.history().length) - 1); $('next').onclick = () => !live() && step(ply + 1);
  $('undo').onclick = takeBack;
  $('resign').onclick = () => { interrupt(); resigned = me; save(); keep(); refresh(); board?.topple(me); };
  $('sound').onclick = () => { sound = !sound; save(); panel(); knock(); };
  $('copy').onclick = async () => {
    const g = new Chess(); g.loadPgn(game.pgn()); const d = new Date(), pad = n => String(n).padStart(2, '0');
    const tags = { Event: 'Chess Instructor game', Date: `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`, White: me === 'w' ? 'You' : `Stockfish (${LEVELS[level].name})`, Black: me === 'b' ? 'You' : `Stockfish (${LEVELS[level].name})`,
      Result: resigned ? (me === 'w' ? '0-1' : '1-0') : game.isCheckmate() ? (game.turn() === 'w' ? '0-1' : '1-0') : over() ? '1/2-1/2' : '*' };
    for (const k in tags) g.setHeader(k, tags[k]);
    try { await navigator.clipboard.writeText(g.pgn()); $('copy').textContent = 'Copied'; } catch { $('copy').textContent = 'Could not copy'; }
    setTimeout(() => $('copy').textContent = 'Copy game', 1600);
  };
  $('t-play').onclick = goPlay; $('t-talk').onclick = e => goPlay(e, true); $('t-learn').onclick = goLearn; $('t-train').onclick = goTrain;
  $('p-review').onclick = () => { const g = keep(); goTrain(); trainer.openGame(g); };
  $('c-on').onclick = () => { coach = !coach; if (!coach) { arrow = glow = null; hintStep = 0; tip = ''; if (warning) { warning = null; reply(); } } save(); marks(); panel(); prepare(); };
  $('c-hint').onclick = () => ask('hint'); $('c-threat').onclick = () => ask('threat');
  $('c-back').onclick = takeBack; $('c-keep').onclick = () => { const v = warning; warning = null; save(); tip = `All right. For next time, ${v.bestSan} was the stronger move.`; panel(); reply(); };
  for (const [side, label] of [['w', 'Offenses, as White'], ['b', 'Defenses, as Black']]) { const g = document.createElement('optgroup'); g.label = label; for (const o of OPENINGS) if (o.side === side) g.append(new Option(o.name, o.id)); $('drill').append(g); }
  const sides = () => { const o = byId($('drill').value); $('colour').disabled = !!o; if (o) $('s-' + o.side).checked = true; }; $('drill').onchange = sides;
  const view = (v, s = board.side) => { board.look(v, s); $('v-seat').setAttribute('aria-pressed', v === 'seat'); $('v-top').setAttribute('aria-pressed', v === 'top'); };
  $('v-seat').onclick = () => board && view('seat'); $('v-top').onclick = () => board && view('top'); $('flip').onclick = () => board && view(board.view, other(board.side));

  const note = () => { const l = LEVELS[$('level').value - 1]; $('level-note').querySelector('b').textContent = l.name; $('level-note').querySelector('span').textContent = l.note; $('level').setAttribute('aria-valuetext', l.name); };
  $('level').oninput = note;
  $('new').onclick = () => { $('level').value = level + 1; $(me === 'w' ? 's-w' : 's-b').checked = true; $('drill').value = mode === 'learn' && lesson.o ? lesson.o.id : drill || ''; sides(); note(); $('cancel').hidden = !!over(); $('setup').showModal(); };
  $('cancel').onclick = () => $('setup').close();
  $('setup').querySelector('form').onsubmit = e => {
    e.preventDefault(); $('setup').close(); const s = document.querySelector('[name=side]:checked').value;
    begin(s === 'r' ? (Math.random() < .5 ? 'w' : 'b') : s, $('level').value - 1, $('drill').value || null);
  };
  $('typed').onsubmit = e => {
    e.preventDefault(); const f = $('say'), v = f.value.trim(); if (!v) return; if (warning) takeBack();
    if (!myTurn()) { $('detail').textContent = live() ? 'Wait for your turn.' : 'Step to the latest move first.'; return; }
    let m; try { m = new Chess(game.fen()).move(v.replace(/^0-0-0/, 'O-O-O').replace(/^0-0/, 'O-O')); } catch { $('detail').textContent = `${v} is not a legal move here.`; f.select(); return; }
    f.value = ''; play(m.from, m.to, { promotion: m.promotion });
  };
  $('board').onkeydown = e => {
    const D = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (D) {
      e.preventDefault(); if (!cursor) cursor = desk().me === 'w' ? 'e2' : 'e7'; else {
        const s = board.side === 'w' ? 1 : -1, c = v => Math.max(0, Math.min(7, v));
        cursor = 'abcdefgh'[c('abcdefgh'.indexOf(cursor[0]) + D[0] * s)] + (c(cursor[1] - 1 + D[1] * s) + 1);
      }
      const p = desk().game.get(cursor); $({ play: 'detail', learn: 'l-text', train: 'k-text' }[mode]).textContent = cursor + (p ? `, ${word(p.color)} ${NAMES[p.type]}` : ', empty'); marks();
    } else if ((e.key === 'Enter' || e.key === ' ') && cursor) { e.preventDefault(); pick(cursor); }
    else if (e.key === 'Escape') { picked = cursor = null; marks(); }
  };
  document.addEventListener('keydown', e => { if (e.target.closest('input,select,canvas,dialog')) return; if (mode === 'play') { if (talking && e.key === 'ArrowLeft') $('prev').click(); if (talking && e.key === 'ArrowRight') $('next').click(); return; } if (mode === 'train') { if (e.key === 'ArrowRight') trainer.step(1); if (e.key === 'ArrowLeft') trainer.step(-1); return; } if (!lesson.o) return; if (e.key === 'ArrowRight') lesson.forward(); if (e.key === 'ArrowLeft') lesson.backward(); });
  $('board').onblur = () => { if (cursor) { cursor = null; marks(); } };
}

/* ---------- start ---------- */
function start(saved) {
  if (!saved?.moves) try { saved = JSON.parse(localStorage.getItem(KEY)); } catch { }
  restore(saved);
  engine = new Engine(p => { $('load').value = p; });
  engine.ready.then(() => { $('load').hidden = true; panel(); }, e => { console.error(e); $('load').hidden = true; trouble = 'Reload the page to try again. Your game is saved.'; panel(); });
  try {
    board = new Board($('board'), { onPick: pick, onDrop: (a, b) => { const r = !!b && b !== a && desk().can() && attempt(a, b, true); if (r === false && picked && b && b !== a) { picked = null; marks(); } return !!r; }, canGrab: sq => (desk().can() || desk().slip || (warning && mode === 'play')) && desk().mine(sq) });
    if (me === 'b') { board.side = 'b'; board.fit(true); }
  } catch (e) { console.error(e); $('fallback').hidden = false; $('fallback').textContent = 'The 3D board needs WebGL, which this browser has turned off. Turn on hardware acceleration, or try another browser.'; }
  $('promo').addEventListener('close', () => { picked = null; if (!moving) arrange(); });
  lesson = new Lesson({
    board: () => board, refresh, marks, knock, clear: () => { picked = null; board?.halt(); }, turn: side => board?.look(board.view, side),
    playOn: (sans, o) => { lesson.stop(); begin(o.side, level, o.id, sans); },
  });
  trainer = new Trainer({ active: () => mode === 'train', engine: () => engine, board: () => board, refresh, marks, knock, clear: () => { picked = null; board?.halt(); $('promo').close(); }, turn: side => { if (board && board.side !== side) board.look(board.view, side); } });
  talk = new Commentary({ engine: () => engine, alive: () => mode === 'play' && talking, step }); $('talk').append(talk.el); show('play');
  if (over()) keep(); // a game finished before there was a history
  controls(); refresh(); reply();
}
const hot = window.claude?.hot;
hot?.snapshot?.(state);
hot?.ready ? hot.ready(start) : start(hot?.data);
