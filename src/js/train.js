// Training: review finished games, replay your own mistakes, solve tactics puzzles and play essential endings.
import { Chess } from '../vendor/chess.js';
import * as Coach from './coach.js';
import { Commentary } from './commentary.js';
import { LEVELS } from './engine.js';
import { THEMES, PUZZLES } from './puzzles.js';
import { ENDGAMES, HOLD } from './endgames.js';
import { store, save, split, replay, openingOf, review, due, open, answered } from './games.js';

const $ = id => document.getElementById(id), pause = ms => new Promise(r => setTimeout(r, ms));
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const many = (n, one, more = one + 's') => `${n} ${n === 1 ? one : more}`;
const day = t => new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const number = i => `${Math.floor(i / 2) + 1}${i % 2 ? '...' : '.'}`;
const RESULT = { win: 'You won', loss: 'You lost', draw: 'Draw', resigned: 'You resigned', open: 'Not finished' };
const solved = p => store.puzzles[p.id]?.[0] === 2;
// expected share of points for the side to move, 0 to 100
const share = line => Coach.chance(line.cp);

export class Trainer {
  constructor(host) { // host: engine(), board(), refresh(), marks(), knock(), clear(), turn(side)
    this.host = host; this.token = 0; this.me = 'w'; this.view = 'home'; this.read = false; this.blank();
    this.talk = new Commentary({ engine: host.engine, alive: () => host.active() && this.view === 'review' && this.read, step: n => this.step(n - this.at) });
    $('k-back').onclick = () => this.show({ review: 'games', puzzle: this.kind === 'mistake' ? this.from : 'tactics', endgame: 'endgames' }[this.view] || 'home');
  }
  blank() { this.game = new Chess(); this.arrow = this.wrong = this.glow = this.slip = this.say = null; this.moving = this.busy = this.over = false; }
  stop() { this.token++; this.moving = this.busy = false; this.host.engine().stop(); this.host.clear(); }
  // Coming back to the tab: carry on with the open position, and restart a review that was interrupted.
  resume() { if (this.view === 'review' && !this.rec.review) this.openGame(this.rec); else if (this.view === 'puzzle' && !this.over) this.setup(); else if (this.view === 'endgame' && !this.over) this.endReply(); this.render(); }

  show(view) {
    if (view === 'review') { const i = Math.max(0, this.rec.review.top.indexOf(this.item)); this.openGame(this.rec); this.pickItem(i); return; }
    this.stop(); this.blank(); this.view = view; this.me = 'w'; this.render(); this.host.refresh(); $('k-title').focus();
  }
  start(view, side) { this.stop(); this.blank(); this.view = view; this.me = side; this.host.turn(side); this.rise(); }
  rise() { scrollTo(0, 0); document.querySelector('aside').scrollTop = 0; } // bring the board, and the top of the panel, back into view

  /* ---------- the board ---------- */
  can() { return !this.moving && !this.busy && !this.over && !this.slip && (this.view === 'puzzle' || this.view === 'endgame') && this.game.turn() === this.me; }
  mine(sq) { const p = this.game.get(sq); return !!p && p.color === this.me; }
  play(from, to, { promotion, dropped } = {}) {
    if (this.view === 'endgame') { this.endMove(from + to + (promotion || ''), dropped); return true; }
    return this.try(from + to + (promotion || ''), dropped);
  }
  async move(lan, dropped) { // plays a move on the board; false when something else took over meanwhile
    const id = this.token, took = this.game.history({ verbose: true }), m = this.game.move(split(lan));
    this.moving = true; this.arrow = this.wrong = this.glow = null; this.host.clear(); this.host.marks();
    const p = this.host.board()?.play(m, took.filter(x => x.captured && x.color === m.color).length, dropped);
    setTimeout(() => id === this.token && this.host.knock(m.captured), dropped ? 40 : 300); await p;
    if (id !== this.token) return false;
    this.moving = false; this.host.refresh(); return m;
  }

  /* ---------- game review ---------- */
  async openGame(rec) {
    this.start('review', rec.me); this.rec = rec; this.at = 0; this.item = null; this.failed = this.read = false; const id = this.token, alive = () => id === this.token;
    if (rec.review) { this.pickItem(0); return; }
    this.render(); this.host.refresh();
    try { await review(this.host.engine(), rec, v => { if (alive()) $('k-load').value = v; }, alive); }
    catch (e) { console.error(e); if (alive()) this.failed = true; }
    if (!alive()) return;
    if (rec.review) this.pickItem(0); else this.render();
  }
  pickItem(i) {
    this.read = false; const it = this.rec.review.top[i]; this.item = it || null;
    if (it) { this.at = it.ply; this.game = new Chess(it.fen); this.arrow = [it.best.slice(0, 2), it.best.slice(2, 4)]; this.wrong = [it.lan.slice(0, 2), it.lan.slice(2, 4)]; this.rise(); }
    else { this.at = this.rec.moves.length; this.game = replay(this.rec.moves); }
    this.host.clear(); this.render(); this.host.refresh();
  }
  step(d) { // walk through the whole game
    if (this.view !== 'review' || !this.rec.review) return; const n = this.rec.moves.length, to = Math.max(0, Math.min(n, this.at + d)); if (to === this.at && !this.item) return;
    this.at = to; this.item = this.arrow = this.wrong = null; this.game = replay(this.rec.moves, to); if (this.read) this.arrow = this.talk.arrow(to); this.host.clear(); this.render(); this.host.refresh();
  }
  readAll() { this.host.engine().stop(); this.read = true; this.at = 0; this.item = this.arrow = this.wrong = null; this.game = replay(this.rec.moves, 0); this.host.clear(); this.render(); this.host.refresh(); this.rise(); } // the commentary on every move, from the start

  /* ---------- puzzles: tactics and your own mistakes ---------- */
  // kind 'tactic': { fen, moves } where the first move is the opponent's. kind 'mistake': one move to find.
  tactic(theme) {
    const last = this.puzzle?.id, all = PUZZLES.filter(p => !theme || p.theme === theme), rested = p => { const s = store.puzzles[p.id]; return !s || (s[0] === 1 && s[1] < Date.now() - 6e5); };
    let pool = all.filter(p => p.id !== last && rested(p)); if (!pool.length) pool = all.filter(p => p.id !== last && !solved(p)); if (!pool.length) pool = all.filter(p => p.id !== last);
    const near = pool.sort((a, b) => Math.abs(a.level - store.level) - Math.abs(b.level - store.level)).slice(0, 8);
    this.theme = theme; this.kind = 'tactic'; this.puzzle = near[Math.random() * near.length | 0]; this.setup();
  }
  mistake(it, list, from) { this.kind = 'mistake'; this.puzzle = it; this.list = list; this.from = from; this.setup(); }
  async setup() {
    const p = this.puzzle, foe = p.fen.split(' ')[1], side = this.kind === 'mistake' ? foe : foe === 'w' ? 'b' : 'w';
    this.start('puzzle', side); this.game = new Chess(p.fen); this.slips = 0; this.tries = 0; this.scored = false; this.at = 0; this.render(); this.host.refresh();
    if (this.kind === 'tactic') { const id = this.token; this.moving = true; await pause(900); if (id === this.token && await this.move(p.moves[0])) { this.at = 1; this.render(); } }
  }
  answer() { return this.kind === 'mistake' ? this.puzzle.best : this.puzzle.moves[this.at]; }
  try(lan, dropped) { // true when the move is right, false when it is not or still has to be checked
    const p = this.puzzle, m = new Chess(this.game.fen()).move(split(lan)), mates = m.san.endsWith('#');
    if (this.kind === 'mistake') {
      if (mates || p.good.includes(lan) || lan === p.best) { this.right(lan, dropped); return true; }
      if (lan === p.lan) this.miss(m, 'That is the move from your game.'); else this.check(m);
      return false;
    }
    if (mates || lan === this.answer()) { this.right(lan, dropped); return true; }
    this.miss(m); return false;
  }
  async check(m) { // another move may be just as good, so ask the engine
    const id = this.token, p = this.puzzle; this.busy = true; this.say = ['Checking your move', `Looking at ${m.san}.`]; this.render();
    let ok = false, reply = null;
    try { const g = new Chess(m.after); if (!g.isGameOver()) { [reply] = await this.host.engine().analyse('fen ' + m.after, { ms: 600 }); ok = !!reply && share({ cp: p.cp }) - share({ cp: -reply.cp }) < 5; } }
    catch (e) { console.error(e); if (id === this.token) { this.busy = false; this.say = ['Could not check that move', 'Try it again in a moment.']; this.render(); } return; }
    if (id !== this.token) return; this.busy = false;
    if (ok) this.right(m.lan); else this.miss(m, reply ? `The answer to it is ${Coach.san(m.after, reply.move)}.` : 'It lets the game end in a draw.');
  }
  miss(m, why = '') {
    this.slips++; this.tries++; this.score(false); const a = this.answer(), from = a.slice(0, 2), lead = why ? why + ' ' : '';
    if (this.tries === 1) this.say = [`Not ${m.san}`, `${lead}Look again.`];
    else if (this.tries === 2) { this.glow = from; this.say = [`Not ${m.san}`, `${lead}The piece to move is on ${from}.`]; }
    else { this.arrow = [from, a.slice(2, 4)]; this.say = [`The move is ${Coach.san(this.game.fen(), a)}`, 'Follow the arrow to carry on.']; }
    this.render(); this.host.marks();
  }
  reveal() {
    if (!this.can()) return; const a = this.answer(); this.slips++; this.tries = 3; this.score(false);
    this.arrow = [a.slice(0, 2), a.slice(2, 4)]; this.say = [`The move is ${Coach.san(this.game.fen(), a)}`, 'Follow the arrow to carry on.']; this.render(); this.host.marks();
  }
  async right(lan, dropped) {
    const id = this.token, p = this.puzzle, alone = this.tries < 3; this.tries = 0; this.say = null;
    const m = await this.move(lan, dropped); if (!m) return;
    if (this.kind === 'tactic' && ++this.at < p.moves.length && !this.game.isGameOver()) {
      this.say = [alone ? `Yes, ${m.san}` : m.san, 'There is more. Keep going.']; this.moving = true; this.render(); await pause(450); if (id !== this.token) return;
      if (await this.move(p.moves[this.at])) { this.at++; this.render(); } return;
    }
    this.over = true; this.score(!this.slips); const clean = !this.slips;
    if (this.kind === 'mistake') {
      const main = lan === p.best, text = main ? p.reason : `That works too. The engine's first choice was ${p.bestSan}.`;
      this.say = [clean ? `Yes, ${m.san}` : `${m.san} it is`, text]; this.more = p.box > 1 ? 'That is twice from memory, so this one is fixed.' : clean ? 'It will come back in a few days to check that it stuck.' : 'It will come back tomorrow.';
    } else { this.say = [clean ? 'Solved' : 'Finished', THEMES.find(t => t.id === p.theme).tell]; this.more = clean ? `Your puzzle level is now ${store.level}.` : 'This one will come round again.'; }
    this.render();
  }
  score(clean) { // the first miss, or a clean finish, decides
    if (this.scored) return; this.scored = true;
    if (this.kind === 'mistake') { answered(this.puzzle, clean); return; }
    const p = this.puzzle, was = solved(p);
    if (!was) store.level = Math.round(Math.max(500, Math.min(2000, store.level + 48 * ((clean ? 1 : 0) - 1 / (1 + 10 ** ((p.level - store.level) / 400))))));
    if (!was || clean) store.puzzles[p.id] = [clean ? 2 : 1, Date.now()]; save();
  }
  next() {
    if (this.kind === 'tactic') { this.tactic(this.theme); return; }
    const i = this.list.indexOf(this.puzzle), it = this.list.slice(i + 1).find(m => m.box < 2);
    if (it) this.mistake(it, this.list, this.from); else this.show(this.from);
  }

  /* ---------- endings ---------- */
  ending(e) {
    this.start('endgame', e.side); this.end = e; this.game = new Chess(e.fen); this.helped = this.pass = this.stuck = false; this.held = 0; this.last = null; this.render(); this.host.refresh();
  }
  won(cp) { return this.end.goal === 'win' ? cp >= 250 : cp > -250; }
  async endMove(lan, dropped) {
    this.say = null; this.busy = true; const m = await this.move(lan, dropped);
    if (!m) return; this.last = { m }; this.render(); this.endReply();
  }
  async endReply() { // one look at the position tells both whether the student's move held and what the computer plays
    if (this.slip || this.over) return; const id = this.token, e = this.end;
    if (this.finished()) return; if (this.game.turn() === this.me) { this.busy = false; this.render(); return; }
    this.busy = true; this.render(); let line;
    try { [[line]] = await Promise.all([this.host.engine().analyse('fen ' + this.game.fen(), { ms: 700 }), pause(500)]); if (!line) throw new Error('no answer from the engine'); }
    catch (err) { console.error(err); if (id === this.token) { this.busy = false; this.stuck = true; this.say = ['The computer did not answer', 'Take your move back to try again.']; this.slip = this.last; this.render(); } return; }
    if (id !== this.token) return;
    if (!this.pass && !this.won(-line.cp)) return this.slipped(line);
    if (e.until && e.goal === 'win' && -line.cp >= 500) { // the hard part is done
      const men = this.game.board().flat().filter(Boolean), promoted = this.game.history({ verbose: true }).some(m => m.promotion && m.color === this.me) && men.some(p => p.color === this.me && 'qr'.includes(p.type));
      if (e.until === 'queen' ? promoted : !men.some(p => p.color !== this.me && p.type !== 'k')) return this.finish(true, 'Won', e.until === 'queen' ? 'Your pawn has promoted and the rest is a basic checkmate.' : 'The pawn is gone and the rest is a basic checkmate.');
    }
    if (e.goal === 'draw' && !this.pass && ++this.held >= HOLD) return this.finish(true, 'Draw held', `You kept the balance for ${HOLD} moves against the engine's best tries.`);
    if (!await this.move(line.move)) return;
    this.busy = false; if (!this.finished()) this.render();
  }
  slipped(line) {
    const { m } = this.last, g = Coach.gain(m.after, line.pv), hold = this.end.goal === 'draw'; this.busy = false; this.slip = this.last; this.helped = true;
    this.say = [hold ? `${m.san} loses` : `${m.san} lets the win slip`, `${g.first ? `The computer answers ${g.first.san}. ` : ''}Take it back and look for ${hold ? 'a move that holds' : 'a better one'}.`]; this.render();
  }
  takeBack() {
    if (!this.game.history().length) return; const say = this.say; this.token++; this.host.engine().stop(); this.moving = this.busy = this.over = this.pass = false; this.slip = this.arrow = this.glow = null; this.stuck = false; this.host.clear();
    do this.game.undo(); while (this.game.turn() !== this.me && this.game.history().length); if (this.held) this.held--;
    this.say = say && ['Your move again', 'Try something else, or ask for the move.']; this.render(); this.host.refresh();
  }
  playOn() { this.slip = null; this.pass = true; this.say = null; this.render(); this.endReply(); }
  finished() {
    const g = this.game, draw = this.end.goal === 'draw'; if (!g.isGameOver()) return false;
    if (g.isCheckmate()) { const mine = g.turn() !== this.me; this.finish(mine, mine ? 'Checkmate' : 'Checkmated', mine ? 'You finished it off.' : 'Try it again from the start, or take your last move back.'); this.host.board()?.topple(g.turn()); }
    else { const how = g.isStalemate() ? 'Stalemate' : g.isInsufficientMaterial() ? 'Not enough pieces left to win' : g.isThreefoldRepetition() ? 'The same position came up three times' : 'Fifty moves without progress'; this.finish(draw, draw ? 'Draw held' : 'Only a draw', draw ? `${how}. That is the half point you wanted.` : `${how}. This one can be won, so take a move back or start again.`); }
    return true;
  }
  finish(ok, head, text) {
    this.over = true; this.busy = false; const clean = ok && !this.helped; if (ok) { store.endings[this.end.id] = Math.max(store.endings[this.end.id] || 0, clean ? 2 : 1); save(); }
    this.say = [head, text]; this.more = !ok ? '' : clean ? 'Done without help.' : 'Play it once without help or slips to mark it done.'; this.render();
  }
  async endHint() {
    if (!this.can()) return; const id = this.token; this.helped = true; this.busy = true; this.render(); let best;
    try { [best] = await this.host.engine().analyse('fen ' + this.game.fen(), { ms: 700 }); } catch (e) { console.error(e); }
    if (id !== this.token) return; this.busy = false;
    if (best) { this.arrow = [best.move.slice(0, 2), best.move.slice(2, 4)]; this.say = [`Try ${Coach.san(this.game.fen(), best.move)}`, 'Follow the arrow to carry on.']; } else this.say = ['I could not check that', 'Try again in a moment.'];
    this.render(); this.host.marks();
  }

  /* ---------- the panel ---------- */
  render() {
    const focus = document.activeElement?.id, v = this.view; $('k-back').hidden = v === 'home';
    $('k-back').textContent = { review: 'All your games', puzzle: this.kind === 'mistake' ? (this.from === 'review' ? 'Back to the review' : 'Your mistakes') : 'All puzzles', endgame: 'All endgames' }[v] || 'All training';
    const [title, sub, body = [], note, acts = []] = this[v + 'View'](); // sub and note may be left out
    $('k-title').textContent = title; $('k-sub').textContent = sub || ''; $('k-sub').hidden = !sub;
    if (body.length !== 1 || $('k-body').firstChild !== body[0]) $('k-body').replaceChildren(...body); $('k-note').hidden = !note; $('k-load').hidden = !(v === 'review' && !this.rec.review && !this.failed); if ($('k-load').hidden) $('k-load').value = 0;
    if (note) { $('k-head').textContent = note[0]; $('k-text').textContent = note[1]; $('k-text2').textContent = note[2] || ''; }
    $('k-acts').replaceChildren(...acts.filter(Boolean).map(([id, text, run, gold, off]) => el('button', { id, textContent: text, onclick: run, className: gold ? 'gold' : '', disabled: !!off })));
    document.body.classList.toggle('wide', v === 'review' && this.read);
    if (v === 'review' && this.read) { const r = this.rec; this.talk.update({ moves: replay(r.moves).history({ verbose: true }), me: r.me, ply: this.at, end: `${RESULT[r.result]}.`, draw: r.result === 'draw' }); }
    if (focus?.startsWith('k-') && document.activeElement?.id !== focus) $(focus)?.focus({ preventScroll: true });
  }
  row(name, about, tag, run, id = '') { const b = el('button', { className: 'opening', id, onclick: run }, el('strong', { textContent: name }), el('span', { textContent: about })); if (tag) b.append(el('em', { textContent: tag })); return b; }

  homeView() {
    const d = due().length, o = open().length, fresh = store.games.filter(g => !g.review).length, s = PUZZLES.filter(solved).length, e = ENDGAMES.filter(x => store.endings[x.id] === 2).length;
    return ['Training', 'Work on what decides your games.', [
      this.row('Review your games', store.games.length ? `See the moves that cost you most.${fresh ? ` ${many(fresh, 'game')} not reviewed yet.` : ''}` : 'Finish a game and it will be here to review.', store.games.length ? `${store.games.length}` : '', () => this.show('games'), 'k-games'),
      this.row('Replay your mistakes', d ? `${many(d, 'position')} from your games to solve now.` : o ? 'Nothing to solve today. More come back soon.' : 'Mistakes from your games turn into puzzles here.', d ? `${d} ready` : '', () => this.show('mistakes'), 'k-mistakes'),
      this.row('Tactics puzzles', 'Forks, pins, skewers and checkmates from real games.', `${s}/${PUZZLES.length}`, () => this.show('tactics'), 'k-tactics'),
      this.row('Endgame practice', 'Win or hold essential endings against the computer.', `${e}/${ENDGAMES.length}`, () => this.show('endgames'), 'k-endgames')]];
  }
  gamesView() {
    if (!store.games.length) return ['Your games', 'No games yet. Each game you finish, and any longer game you leave, is kept here in this browser.'];
    return ['Your games', 'Pick a game to see which moves cost you most.', store.games.map(g => this.row(`${RESULT[g.result]}, ${day(g.date)}`, `${g.opening ? g.opening + '. ' : ''}${g.me === 'w' ? 'White' : 'Black'} against ${LEVELS[g.level].name}, ${many(Math.ceil(g.moves.length / 2), 'move')}.`, g.review ? 'Reviewed' : '', () => this.openGame(g)))];
  }
  reviewView() {
    const r = this.rec, name = r.opening || 'Your game', sub = `${RESULT[r.result]} as ${r.me === 'w' ? 'White' : 'Black'} against ${LEVELS[r.level].name}, ${day(r.date)}.`;
    if (this.failed) return [name, sub, [], ['The review stopped', 'The engine did not answer.'], [['k-again', 'Try again', () => this.openGame(r), true]]];
    if (!r.review) return [name, sub, [], ['Going through your moves', 'This takes up to half a minute for a long game.']];
    if (this.read) return [name, sub, [this.talk.el], null, [['k-moments', 'Back to the key moments', () => this.pickItem(0), true], ['k-prev', 'Back', () => this.step(-1), false, !this.at], ['k-next', 'Next', () => this.step(1), false, this.at >= r.moves.length]]];
    const top = r.review.top, it = this.item, san = this.at ? replay(r.moves, this.at).history().at(-1) : '';
    const rows = top.map((x, i) => { const b = this.row(`${number(x.ply)} ${x.san}`, x.why, x.caught ? 'Taken back' : '', () => this.pickItem(i), 'k-item' + i); b.setAttribute('aria-pressed', x === it); return b; });
    const note = it ? [`Better was ${it.bestSan}`, it.reason, it.caught ? 'The coach stopped you here and you took it back.' : 'Red is what you played, gold is the better move.']
      : [this.at ? `After ${number(this.at - 1)} ${san}` : 'Starting position', top.length ? 'Pick a move above to see what was better.' : 'No serious mistakes in this game. Step through it, or play a stronger opponent next time.'];
    return [name, sub, rows, note, [it && ['k-try', 'Practice this position', () => { const m = store.mistakes.find(m => m.fen === it.fen) || { ...it, box: 0, due: 0 }; this.mistake(m, [m], 'review'); }, true],
      ['k-prev', 'Back', () => this.step(-1), false, !this.at], ['k-next', 'Next', () => this.step(1), false, this.at >= r.moves.length], ['k-read', 'Commentary on every move', () => this.readAll()]]];
  }
  mistakesView() {
    const d = due(), o = open(), done = store.mistakes.length - o.length, soon = o.length && !d.length ? Math.min(...o.map(m => m.due)) : 0;
    if (!store.mistakes.length) return ['Your mistakes', 'Nothing here yet. Mistakes found by a game review, and moves the coach stops, become puzzles here.', [], null, [['k-games', 'Review a game', () => this.show('games'), true]]];
    return ['Your mistakes', 'Each position returns until you have found a good move twice, a few days apart.', [],
      [d.length ? `${many(d.length, 'position')} ready` : o.length ? 'Nothing ready right now' : 'All fixed', soon ? `The next one returns on ${day(soon)}.` : d.length ? 'You are back in your own games, just before the slip.' : 'Play and review more games to find new ones.', done ? `${done} of ${store.mistakes.length} fixed so far.` : ''],
      [d.length ? ['k-go', 'Start', () => this.mistake(d[0], d, 'mistakes'), true] : o.length && ['k-go', 'Practice them anyway', () => this.mistake(o[0], o, 'mistakes')]]];
  }
  tacticsView() {
    return ['Tactics puzzles', `Puzzles get harder as you solve them. Your puzzle level is ${store.level}.`, [this.row('Mixed', 'Any idea could be the right one, as in a real game.', '', () => this.tactic(null), 'k-mixed'),
      ...THEMES.map(t => { const all = PUZZLES.filter(p => p.theme === t.id); return this.row(t.name, t.about, `${all.filter(solved).length}/${all.length}`, () => this.tactic(t.id), 'k-' + t.id); })]];
  }
  puzzleView() {
    const p = this.puzzle, tactic = this.kind === 'tactic', side = this.me === 'w' ? 'White' : 'Black', t = THEMES.find(t => t.id === this.theme);
    const start = tactic ? [`${side} to move`, t ? t.about : 'Find the best move.'] : [`${side} to move`, `In your game on ${day(p.date || Date.now())} you played ${p.san}. Find something better.`];
    const left = tactic ? 1 : this.list.slice(this.list.indexOf(p) + 1).filter(m => m.box < 2).length;
    return [tactic ? t?.name || 'Mixed puzzles' : 'Your mistake', '', [], [...(this.say || start), this.over ? this.more : ''],
      [this.over ? ['k-next', tactic ? 'Next puzzle' : left ? 'Next position' : 'Done', () => this.next(), true] : ['k-show', 'Show me the move', () => this.reveal(), false, !this.can() || this.tries >= 3]]];
  }
  endgamesView() {
    const body = []; for (const e of ENDGAMES) {
      if (e.group !== body.at(-1)?.dataset.group) { const s = el('section', {}, el('h2', { textContent: e.group })); s.dataset.group = e.group; body.push(s); }
      const s = store.endings[e.id]; body.at(-1).append(this.row(e.name, e.goal === 'win' ? 'You play to win.' : 'You are worse and play for a draw.', s === 2 ? 'Done' : s ? 'Practiced' : '', () => this.ending(e), 'k-' + e.id));
    }
    return ['Endgame practice', 'The computer defends and attacks at full strength.', body];
  }
  endgameView() {
    const e = this.end, side = this.me === 'w' ? 'White' : 'Black', moved = this.game.history().length > 0;
    const say = this.say || (this.busy || this.moving ? ['The computer is thinking', `You played ${this.last?.m.san}.`] : moved ? ['Your move', `The computer played ${this.game.history().at(-1)}.`] : ['Your move', `You have ${side}.`]);
    const extra = this.over ? this.more : e.goal === 'draw' && this.held && !this.pass ? `Held for ${this.held} of ${HOLD} moves.` : '', i = ENDGAMES.indexOf(e), nx = ENDGAMES[i + 1];
    return [e.name, e.goal === 'win' ? `Win this as ${side}.` : `Hold the draw as ${side}.`, [el('ul', {}, ...e.ideas.map(t => el('li', { textContent: t })))], [...say, extra],
      this.slip ? [['k-undo', 'Take it back', () => this.takeBack(), true], this.stuck ? null : ['k-on', 'Play on', () => this.playOn()]]
        : this.over ? [nx && ['k-next', 'Next endgame', () => this.ending(nx), true], ['k-undo', 'Take back', () => this.takeBack()], ['k-again', 'Start again', () => this.ending(e)]]
          : [['k-hint', 'Show me a move', () => this.endHint(), false, !this.can()], ['k-undo', 'Take back', () => this.takeBack(), false, !moved || this.moving], ['k-again', 'Start again', () => this.ending(e)]]];
  }
}
