// Opening lessons: a list, a walk-through that explains each move, and practice from memory.
import { Chess } from '../vendor/chess.js';
import { OPENINGS, byId, key, noteFor } from './openings.js';

const KEY = 'chess-instructor-lessons', $ = id => document.getElementById(id);
const pause = ms => new Promise(r => setTimeout(r, ms));
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const number = i => `${Math.floor(i / 2) + 1}${i % 2 ? '...' : '.'}`;

export class Lesson {
  constructor(host) { // host: board(), refresh(), knock(), clear(), playOn(sans, opening)
    this.host = host; this.game = new Chess(); this.o = null; this.line = 0; this.kind = 'walk'; this.token = 0; this.arrow = null; this.picked = null;
    this.done = {}; try { this.done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { }
    $('l-find').oninput = () => this.filter();
    $('l-back').onclick = () => { this.o = null; this.stop(); this.reset(); this.render(); host.refresh(); };
    $('l-next').onclick = () => this.forward(); $('l-prev').onclick = () => this.backward();
    $('l-quiz').onclick = () => this.quiz(this.line); $('l-walk').onclick = () => this.walk(this.line);
    $('l-mix').onclick = () => this.mix(); $('l-show').onclick = () => this.reveal();
    $('l-play').onclick = () => host.playOn(this.game.history(), this.o);
  }
  get me() { return this.o ? this.o.side : 'w'; }
  get sans() { return this.o.lines[this.line].sans; }
  get at() { return this.game.history().length; }
  score(o, i) { return this.done[o.id]?.[o.lines[i].name] || 0; }
  learned(o) { return o.lines.filter((_, i) => this.score(o, i) === 2).length; }
  stop() { this.token++; this.moving = false; this.arrow = this.glow = null; this.host.clear(); }
  reset() { this.game = new Chess(); }

  open(id) { this.o = byId(id); this.host.turn(this.o.side); this.walk(0); }
  walk(i) { this.stop(); this.kind = 'walk'; this.line = i; this.mixed = false; this.reset(); this.say = null; this.point(); this.render(); this.host.refresh(); }
  quiz(i, mixed = false) {
    this.stop(); this.kind = 'quiz'; this.line = i; this.mixed = mixed; this.reset(); this.slips = 0; this.tries = 0; this.finished = false;
    this.say = ['Your turn to remember', this.me === 'w' ? 'Play the first move of the line.' : 'White moves first. Answer each move from memory.'];
    this.render(); this.host.refresh(); this.answer();
  }
  mix() { // favour lines not yet known
    const pool = this.o.lines.flatMap((_, i) => Array(3 - this.score(this.o, i)).fill(i)), other = pool.filter(i => i !== this.line || this.kind !== 'quiz');
    const from = other.length ? other : pool; this.quiz(from[Math.random() * from.length | 0], true);
  }

  can() { return !!this.o && !this.moving && this.at < this.sans.length && (this.kind === 'walk' || this.game.turn() === this.me); }
  mine(sq) { const p = this.game.get(sq); return !!p && p.color === this.game.turn(); }

  // the student tried a move on the board: true when it is the lesson's move
  play(from, to, { dropped } = {}) {
    const m = new Chess(this.game.fen()).move({ from, to, promotion: 'q' }), want = this.sans[this.at];
    if (m.san === want) { this.go(dropped); return true; }
    if (this.kind === 'walk') { this.say = [`This line plays ${want}`, 'Follow the arrow, or press Next.']; this.render(); return false; }
    this.slips++; this.tries++;
    const w = this.expected();
    if (this.tries === 1) this.say = [`Not ${m.san}`, 'That is not the move from this line. Try again.'];
    else if (this.tries === 2) { this.glow = w.from; this.say = [`Not ${m.san}`, `The piece to move is on ${w.from}.`]; }
    else { this.arrow = [w.from, w.to]; this.say = [`The move is ${w.san}`, 'Follow the arrow to carry on.']; }
    this.render(); this.host.marks(); return false;
  }
  expected() { return new Chess(this.game.fen()).move(this.sans[this.at]); }
  reveal() { if (!this.can()) return; this.slips++; this.tries = 3; const w = this.expected(); this.arrow = [w.from, w.to]; this.say = [`The move is ${w.san}`, 'Follow the arrow to carry on.']; this.render(); this.host.marks(); }
  point() { if (this.kind === 'walk' && this.at < this.sans.length) { const w = this.expected(); this.arrow = [w.from, w.to]; } else this.arrow = null; }

  async go(dropped) {
    const id = this.token, h = this.game.history({ verbose: true }), m = this.game.move(this.sans[this.at]);
    this.moving = true; this.arrow = this.glow = null; this.tries = 0; this.host.clear(); this.say = null; this.render(); this.host.marks();
    const p = this.host.board()?.play(m, h.filter(x => x.captured && x.color === m.color).length, dropped);
    setTimeout(() => id === this.token && this.host.knock(m.captured), dropped ? 40 : 300); await p;
    if (id !== this.token) return;
    this.moving = false; this.point(); if (this.kind === 'quiz' && this.at >= this.sans.length) this.finish();
    this.render(); this.host.refresh(); this.answer();
  }
  async answer() { // in practice the computer plays the other side
    if (this.kind !== 'quiz' || this.at >= this.sans.length || this.game.turn() === this.me) return;
    const id = this.token; await pause(450); if (id === this.token && !this.moving) this.go();
  }
  forward() { if (this.kind === 'walk' && !this.moving && this.at < this.sans.length) this.go(); }
  backward() { if (this.kind !== 'walk' || !this.at) return; const n = this.moving ? this.at - 1 : this.at; this.stop(); while (this.game.history().length >= n) this.game.undo(); this.say = null; this.point(); this.render(); this.host.refresh(); }
  finish() {
    this.finished = true; const clean = !this.slips, name = this.o.lines[this.line].name, d = this.done[this.o.id] ??= {};
    d[name] = Math.max(d[name] || 0, clean ? 2 : 1); try { localStorage.setItem(KEY, JSON.stringify(this.done)); } catch { }
    this.say = clean ? ['Line learned', `You played ${name} from memory without a slip.`] : ['Line finished', `${this.slips} ${this.slips === 1 ? 'slip' : 'slips'} in ${name}. Play it once without one to mark it learned.`];
  }

  filter() { // match the name, summary or line names; hide a group with nothing left in it
    const q = $('l-find').value.trim().toLowerCase().split(/\s+/); let any = false;
    for (const g of $('l-groups').children) {
      let n = 0; for (const b of g.querySelectorAll('.opening')) { b.hidden = !q.every(w => b.dataset.find.includes(w)); if (!b.hidden) n++; }
      g.hidden = !n; any ||= n > 0;
    }
    $('l-none').hidden = any;
  }

  render() {
    const list = !this.o; $('l-list').hidden = !list; $('l-detail').hidden = list;
    if (list) {
      const total = OPENINGS.reduce((a, o) => a + o.lines.length, 0), got = OPENINGS.reduce((a, o) => a + this.learned(o), 0);
      $('l-total').textContent = got ? `${got} of ${total} lines learned.` : `Pick an opening. Each has a few lines to walk through and then play from memory.`;
      $('l-groups').replaceChildren(...[['w', 'Offenses', 'You play White'], ['b', 'Defenses', 'You play Black']].map(([side, t, sub]) => el('section', {}, el('h2', { textContent: t }), el('p', { className: 'sub', textContent: sub }),
        ...OPENINGS.filter(o => o.side === side).map(o => {
          const b = el('button', { className: 'opening' }, el('strong', { textContent: o.name }), el('span', { textContent: o.about }), el('em', { textContent: `${this.learned(o)}/${o.lines.length}` }));
          b.lastChild.ariaLabel = `${this.learned(o)} of ${o.lines.length} lines learned`; b.onclick = () => this.open(o.id); b.dataset.find = `${o.name} ${o.about} ${o.lines.map(l => l.name).join(' ')}`.toLowerCase(); return b;
        }))));
      this.filter();
      return;
    }
    const o = this.o, quiz = this.kind === 'quiz', n = this.at, moves = this.game.history({ verbose: true }), end = n >= this.sans.length;
    $('l-name').textContent = o.name;
    $('l-ideas').replaceChildren(...o.ideas.map(t => el('li', { textContent: t })));
    $('l-lines').replaceChildren(...o.lines.map((l, i) => {
      const s = this.score(o, i), hide = this.mixed && !this.finished, b = el('button', { textContent: l.name });
      b.setAttribute('aria-pressed', !hide && i === this.line); b.append(el('i', { textContent: s === 2 ? 'Learned' : s ? 'Practiced' : '' })); b.onclick = () => quiz && !this.mixed ? this.quiz(i) : this.walk(i); return b;
    }));
    let head, text;
    if (this.say) [head, text] = this.say;
    else if (!n) { head = o.lines[this.line].name; text = `You play ${o.side === 'w' ? 'White' : 'Black'}. Press Next, or make the move the arrow shows.`; }
    else { head = `${number(n - 1)} ${moves[n - 1].san}`; text = noteFor(o, moves); }
    $('l-head').textContent = head; $('l-text').textContent = text;
    $('l-text2').textContent = !quiz && end ? 'That is the end of the line. Now try it from memory.' : '';
    $('l-count').max = this.sans.length; $('l-count').value = n;
    $('l-step').hidden = quiz; $('l-prev').disabled = !n; $('l-next').disabled = end;
    $('l-show').hidden = !quiz || end; $('l-walk').hidden = !quiz;
    $('l-quiz').textContent = quiz ? 'Start again' : 'Practice from memory'; $('l-quiz').hidden = quiz && this.mixed;
    $('l-quiz').classList.toggle('gold', !quiz && end); $('l-next').classList.toggle('gold', !quiz && !end);
    $('l-mix').textContent = this.mixed ? 'Next surprise line' : 'Surprise me with a line'; $('l-play').hidden = !end;
  }
}
