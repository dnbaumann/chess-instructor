// What training remembers (finished games, mistakes to replay, puzzle and endgame progress) and how a game is reviewed.
import { Chess } from '../vendor/chess.js';
import { OPENINGS, key } from './openings.js';
import * as Coach from './coach.js';

const KEY = 'chess-instructor-training', DAY = 864e5, MAX_GAMES = 200, MAX_MISTAKES = 400;
export const split = lan => ({ from: lan.slice(0, 2), to: lan.slice(2, 4), promotion: lan[4] });
const place = fen => fen.split(' ').slice(0, 4).join(' ');

export const store = { games: [], mistakes: [], level: 1000, puzzles: {}, endings: {} };
try { const s = JSON.parse(localStorage.getItem(KEY)); for (const k in store) if (s?.[k] && typeof s[k] === typeof store[k]) store[k] = s[k]; } catch { }
export function save() {
  for (; ;) {
    try { localStorage.setItem(KEY, JSON.stringify(store)); return; }
    catch { if (store.games.length < 2) return; store.games.splice(-Math.ceil(store.games.length / 4)); } // out of room: let the oldest games go
  }
}

/* ---------- games ---------- */
// Newest first. A game that is carried on after a take-back replaces its earlier entry.
export function keepGame(rec) {
  const i = store.games.findIndex(g => g.id === rec.id), old = store.games[i];
  if (old && old.moves.join() === rec.moves.join() && old.result === rec.result) return old;
  if (old) store.games.splice(i, 1);
  store.games.unshift(rec); store.games.length = Math.min(store.games.length, MAX_GAMES); save(); return rec;
}
export function replay(moves, n = moves.length) { const g = new Chess(); for (const m of moves.slice(0, n)) g.move(split(m)); return g; }
export function openingOf(sans) { // the deepest lesson the game followed, when it points to a single opening
  for (let n = Math.min(sans.length, 24); n > 1; n--) {
    const all = OPENINGS.filter(o => o.lines.some(l => l.sans.length >= n && key(l.sans.slice(0, n)) === key(sans.slice(0, n))));
    if (all.length) return all.length === 1 ? all[0].name : null;
  }
  return null;
}

/* ---------- mistakes ---------- */
// A mistake is done once it has been answered right, without help, twice: once now and once a few days later.
export function addMistake(it) {
  const old = store.mistakes.find(m => place(m.fen) === place(it.fen));
  if (old) Object.assign(old, it, { box: 0, due: Date.now() });
  else {
    store.mistakes.push({ ...it, box: 0, due: Date.now() });
    if (store.mistakes.length > MAX_MISTAKES) { const i = store.mistakes.findIndex(m => m.box > 1); store.mistakes.splice(Math.max(0, i), 1); }
  }
  save();
}
export const open = () => store.mistakes.filter(m => m.box < 2);
export const due = () => open().filter(m => m.due <= Date.now()).sort((a, b) => a.due - b.due);
export function answered(m, clean) {
  const early = m.due > Date.now(); // extra practice never speeds the schedule up
  if (clean && early) return;
  m.box = clean ? m.box + 1 : 0; m.due = Date.now() + (clean ? 3 : .8) * DAY; save();
}

/* ---------- review ---------- */
const lines = new Map(); // positions already looked at, so an interrupted review picks up where it stopped
async function look(engine, fen, ms, n = 1) {
  const g = new Chess(fen); if (g.isGameOver()) return [{ move: '', pv: [], mate: g.isCheckmate() ? 0 : null, cp: g.isCheckmate() ? -3000 : 0 }];
  const k = `${ms} ${n} ${fen}`; if (!lines.has(k)) { const r = await engine.analyse('fen ' + fen, { ms, lines: n }); if (!r.length) throw new Error('no answer from the engine'); lines.set(k, r); }
  return lines.get(k);
}
// Everything needed to show and replay one mistake.
export function describe(m, before, verdict, ply, more = {}) {
  const top = before[0], good = before.filter(l => Coach.chance(top.cp) - Coach.chance(l.cp) < 4).map(l => l.move);
  return { fen: m.before, ply, lan: m.lan, san: m.san, best: top.move, bestSan: verdict.bestSan, cp: top.cp, good, drop: Math.round(verdict.drop), why: verdict.why, reason: Coach.reason(m.before, top), ...more };
}
const inBook = (side, sans, i) => OPENINGS.some(o => o.side === side && o.next.get(key(sans.slice(0, i)))?.has(sans[i]));

// Finds the moves that cost the student most. A quick pass over every move, then a closer look at the suspects.
// alive() is asked between positions, so leaving the page stops the work; the answer is then null.
export async function review(engine, rec, progress, alive) {
  const all = replay(rec.moves).history({ verbose: true }), sans = all.map(m => m.san);
  const mine = all.map((m, i) => ({ m, i })).filter(({ m, i }) => m.color === rec.me && !inBook(rec.me, sans, i)), suspects = [];
  for (const [n, { m, i }] of mine.entries()) {
    progress(n / mine.length * .75);
    const pre = await look(engine, m.before, 150); if (!alive()) return null;
    const post = await look(engine, m.after, 150); if (!alive()) return null;
    if (post[0].mate === 0 || pre[0].move === m.lan) continue;
    const drop = Coach.chance(pre[0].cp) - Coach.chance(-post[0].cp); if (drop >= 6) suspects.push({ m, i, drop });
  }
  suspects.sort((a, b) => b.drop - a.drop); suspects.length = Math.min(suspects.length, 6);
  const found = (rec.caught || []).slice();
  for (const [n, { m, i }] of suspects.entries()) {
    progress(.75 + n / suspects.length * .25);
    const pre = await look(engine, m.before, 700, 3); if (!alive()) return null;
    const post = await look(engine, m.after, 500); if (!alive()) return null;
    const v = Coach.judge(m, pre, post);
    if (v && !v.isBest && v.drop >= 8) found.push(describe(m, pre, v, i));
  }
  progress(1);
  const top = found.sort((a, b) => b.drop - a.drop).filter((x, i, l) => l.findIndex(y => y.fen === x.fen) === i).slice(0, 3).sort((a, b) => a.ply - b.ply);
  for (const x of top) if (!x.caught) addMistake({ ...x, me: rec.me, date: rec.date });
  if (store.games.includes(rec)) { rec.review = { top, own: mine.length }; save(); }
  return rec.review;
}
