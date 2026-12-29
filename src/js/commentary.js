// The running commentary: a note on every move by both sides, written from the engine's scores and lines.
import { Chess } from '../vendor/chess.js';
import { OPENINGS, key } from './openings.js';
import * as Coach from './coach.js';

const { NAMES, WORTH, chance, amount, mateIn } = Coach;
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const cap = s => s[0].toUpperCase() + s.slice(1), other = c => c === 'w' ? 'b' : 'w';
const number = i => `${Math.floor(i / 2) + 1}${i % 2 ? '...' : '.'}`; // i: half-moves before this one
const LOOK = 6; // points of expected score lost before a move gets a second, longer look

/* ---------- words ---------- */
const STATES = [[12, 'losing'], [30, 'clearly worse'], [42, 'slightly worse'], [58, 'about level'], [70, 'slightly better'], [88, 'clearly better'], [101, 'winning']];
const stateOf = share => STATES.findIndex(s => share < s[0]);
const tagOf = d => d >= 20 ? 'Blunder' : d >= 12 ? 'Mistake' : d >= 7 ? 'Inaccuracy' : '';
const the = s => s.replace(/\byour\b/g, 'the');

// What the move does, in one sentence. prev is the move before it.
export function describe(m, prev, mine) {
  const who = mine ? 'You' : 'The computer', v = (a, b) => mine ? a : b, before = new Chess(m.before), g = new Chess(m.after), foe = other(m.color), name = NAMES[m.piece], rank = m.color === 'w' ? +m.to[1] : 9 - m.to[1];
  if (g.isCheckmate()) return `${m.san} is checkmate.`;
  const safe = !g.isAttacked(m.to, foe) || g.isAttacked(m.to, m.color), check = g.inCheck() ? ', giving check' : '';
  let act;
  if (m.flags.includes('k') || m.flags.includes('q')) act = `${v('castle', 'castles')} ${m.flags.includes('k') ? 'kingside' : 'queenside'}, tucking the king away and bringing a rook into play`;
  else if (m.promotion) act = `${m.captured ? `${v('take', 'takes')} on ${m.to} and ` : ''}${v('promote', 'promotes')} to a ${NAMES[m.promotion]}`;
  else if (m.flags.includes('e')) act = `${v('take', 'takes')} the pawn in passing, landing on ${m.to}`;
  else if (m.captured && prev?.captured && prev.to === m.to) act = `${v('take', 'takes')} back on ${m.to} with the ${name}`;
  else if (m.captured) act = `${v('take', 'takes')} the ${before.isAttacked(m.to, foe) || g.isAttacked(m.to, foe) ? '' : 'undefended '}${NAMES[m.captured]} on ${m.to} with the ${name}`;
  else if (m.piece === 'p') act = rank >= 6 ? `${v('push', 'pushes')} the pawn to ${m.to}, close to promotion` : 'de'.includes(m.to[0]) && rank >= 4 ? `${v('claim', 'claims')} space in the centre with the pawn on ${m.to}` : `${v('push', 'pushes')} the pawn to ${m.to}`;
  else if (before.isAttacked(m.from, foe) && !before.inCheck() && m.piece !== 'k' && safe) act = `${v('move', 'moves')} the attacked ${name} from ${m.from} to ${m.to}`;
  else if ('nb'.includes(m.piece) && m.from[1] === (m.color === 'w' ? '1' : '8')) act = `${v('bring', 'brings')} the ${name} out to ${m.to}`;
  else if (m.piece === 'r') { const p = g.board().flat().filter(x => x && x.type === 'p' && x.square[0] === m.to[0]); act = m.to[0] !== m.from[0] && !p.some(x => x.color === m.color) ? `${v('put', 'puts')} the rook on the ${p.length ? 'half-open' : 'open'} ${m.to[0]}-file` : `${v('move', 'moves')} the rook to ${m.to}`; }
  else if (m.piece === 'k') act = before.inCheck() ? `${v('step', 'steps')} out of check to ${m.to}` : `${v('walk', 'walks')} the king to ${m.to}`;
  else act = `${v('move', 'moves')} the ${name} to ${m.to}`;
  // what it newly attacks, unless the piece can simply be taken
  const hits = !safe ? [] : g.board().flat().filter(p => p && p.color === foe && p.type !== 'k' && g.attackers(p.square, m.color).includes(m.to) && !before.attackers(p.square, m.color).includes(m.from) && (WORTH[p.type] > WORTH[m.promotion || m.piece] || !g.isAttacked(p.square, foe)))
    .sort((a, b) => WORTH[b.type] - WORTH[a.type]).slice(0, 2);
  return `${who} ${act}${check}${hits.length ? `${check ? ' and ' : ', '}${hits.length > 1 && 'np'.includes(m.piece) ? 'forking' : 'attacking'} ${hits.map(p => `the ${NAMES[p.type]} on ${p.square}`).join(' and ')}` : ''}.`;
}

// Where a game stands in the lesson book: null outside it, otherwise the opening's name once only one fits, and its note.
function inBook(moves, i, me) {
  const sans = moves.slice(0, i + 1).map(m => m.san), at = key(sans.slice(0, -1)), all = OPENINGS.filter(o => o.next.get(at)?.has(sans.at(-1))); if (!all.length) return null;
  const own = all.filter(o => o.side === me), c = own.length ? own : all; if (c.length > 1) return { name: '' };
  return { name: c[0].name, note: c[0].side === me ? c[0].notes.get(key(sans)) : '' };
}

const lost = (m, pre, post) => { const same = pre[0].move !== m.lan && pre.find(l => l.move === m.lan); return Math.max(0, pre[0].move === m.lan ? 0 : chance(pre[0].cp) - chance(same ? same.cp : -post[0].cp)); };
const line = (fen, pv, n = 5) => { const g = new Chess(fen), out = []; for (const x of pv.slice(0, n)) try { out.push(g.move({ from: x.slice(0, 2), to: x.slice(2, 4), promotion: x[4] }).san); } catch { break; } return out.join(' '); };

// The full note on move i. pre and post: engine lines before and after it, each from the side to move.
// hide: the student is about to answer this move, so do not give the answer away.
export function comment(moves, i, pre, post, { me, slip = 0, hide = false } = {}) {
  const m = moves[i], mine = m.color === me, foe = mine ? 'the computer' : 'you', best = pre[0], a = post[0], drop = lost(m, pre, post), prev = moves[i - 1], g = new Chess(m.after);
  const book = inBook(moves, i, me), was = i ? inBook(moves, i - 1, me) : null, vary = list => list[(i >> 1) % list.length];
  const what = describe(m, prev, mine), out = { drop, tag: '', text: '', more: '', better: '' };
  if (g.isCheckmate()) return { ...out, tag: 'Checkmate', text: what };
  // the balance, seen from the student's side
  const view = (cp, side) => side === me ? chance(cp) : 100 - chance(cp), from = view(best.cp, m.color), to = view(a.cp, other(m.color)), swing = stateOf(from) !== stateOf(to) && Math.abs(from - to) >= 6;
  const now = swing ? to > from && stateOf(to) < 3 ? ` You are now only ${STATES[stateOf(to)][1]}.` : stateOf(to) === 3 ? ' That leaves the game about level.' : ` That leaves you ${STATES[stateOf(to)][1]}.` : '';
  if (book && drop < 12) {
    const fresh = book.name && was?.name !== book.name ? `This is the ${book.name}. ` : '';
    return { ...out, tag: 'Opening', text: fresh + (book.note || what) };
  }
  const only = new Chess(m.before).moves().length === 1, tag = tagOf(drop), left = was && !book && i > 2 ? ' This leaves the openings in your lessons.' : '';
  if (only) return { ...out, tag: 'Forced', text: `${what} It was the only legal move.${left}` };
  if (tag) {
    out.tag = tag; if (hide) return { ...out, text: `${what} ${drop >= 12 ? 'That is a real slip, and there is something good for you here.' : 'That is not the most accurate, and it gives you a chance.'} Look for it before you move.` };
    const reply = Coach.gain(m.after, a.pv), cost = reply.net - (m.captured ? WORTH[m.captured] : 0) - (m.promotion ? WORTH[m.promotion] - 1 : 0), had = Coach.gain(m.before, best.pv), good = Coach.san(m.before, best.move);
    let why, tail = ` ${good} was ${drop >= 12 ? 'much better' : 'better'}. ${the(Coach.reason(m.before, best))}`;
    if (a.mate > 0) why = `It allows ${mateIn(a.mate)}${reply.first ? `, starting with ${reply.first.san}` : ''}.`;
    else if (!a.pv.length) why = 'It lets the game end in a draw.';
    else if (cost >= 1 && reply.first) why = `${cap(foe)} can answer ${reply.first.san} and come out ${amount(cost)} ahead.`;
    else if (best.mate > 0) { why = `There was a forced ${mateIn(best.mate)}, starting with ${good}.`; tail = ''; }
    else if (had.net >= 1 && had.net > -cost) { why = `It passes up ${good}, which wins ${amount(had.net)}.`; tail = ''; }
    else if (m.piece === 'k' && prev && (m.color === 'w' ? /[KQ]/ : /[kq]/).test(m.before.split(' ')[2])) why = 'Moving the king gives up castling, so it may be stuck in the middle.';
    else if (m.piece === 'q' && +m.before.split(' ')[5] < 7) why = 'The queen can be chased this early in the game.';
    else why = reply.first ? `It gives ${foe} a good answer in ${reply.first.san}.` : '';
    const missed = slip >= 12 ? `${cap(foe)} had just slipped, and this lets it go. ` : '';
    return { ...out, text: `${what} ${missed}${why}${tail}${now}`, more: best.pv.length > 1 ? `Better line: ${line(m.before, best.pv)}` : '', better: best.move };
  }
  const back = m.captured && prev?.captured && prev.to === m.to, sole = pre[1] && chance(best.cp) - chance(pre[1].cp) >= 15 && best.move === m.lan && !back;
  if (slip >= 12 && best.move === m.lan) return { ...out, tag: 'Well spotted', text: `${what} That is exactly how to use the slip.${left}` };
  if (sole) return { ...out, tag: 'Great move', text: `${what} It is the only good move here. Everything else is clearly worse.${left}` };
  if (best.move === m.lan) return { ...out, tag: 'Best move', text: `${what} ${vary(["Stockfish's first choice too.", 'Nothing beats it here.', 'Exactly what the position asks for.', 'Stockfish would play the same.'])}${left}` };
  if (drop < 3) return { ...out, tag: 'Good', text: `${what} ${vary(['A sound move.', 'That keeps the balance as it was.', 'Nothing here is clearly better.', 'Solid.'])}${left}` };
  return { ...out, tag: 'Playable', text: `${what} ${Coach.san(m.before, best.move)} was a little more accurate. ${the(Coach.reason(m.before, best))}${left}` };
}

/* ---------- the panel ---------- */
const seen = new Map(); // engine lines by position, shared by every feed: { lines, deep }
const DRAWN = { deep: true, lines: [{ move: '', pv: [], mate: null, cp: 0 }] }, MATED = { deep: true, lines: [{ move: '', pv: [], mate: 0, cp: -3000 }] };

export class Commentary {
  constructor(host) { // host: engine(), alive(), step(ply)
    this.host = host; this.moves = []; this.rows = []; this.notes = new Map(); this.ply = 0;
    this.label = el('strong'); this.score = el('span'); this.fill = el('i'); this.list = el('ol', { tabIndex: -1 }); this.live = el('p', { className: 'quiet' }); this.live.setAttribute('role', 'status');
    const bar = el('div', { className: 'bar' }, this.fill); bar.setAttribute('aria-hidden', 'true');
    this.none = el('p', { className: 'none', textContent: 'Make a move and the commentary starts here. Both sides get a note on every move.' });
    this.el = el('section', { className: 'talk' }, el('div', { className: 'top' }, this.label, this.score), bar, this.none, this.list, this.live); this.el.setAttribute('aria-label', 'Commentary');
  }
  // moves: verbose history. ply: half-moves shown on the board. end: closing words once the game is over. draw: it ended level.
  update({ moves, me, ply, hide = false, end = '', draw = false }) {
    const n = moves.length; if (n !== this.moves.length || moves[n - 1]?.after !== this.moves[n - 1]?.after) this.failed = false;
    Object.assign(this, { moves, me, ply: Math.min(ply, n), hide, end, draw }); this.render(); this.pump();
  }
  fen(i) { return i ? this.moves[i - 1].after : this.moves[0].before; }
  at(i) { // what the engine said about the position after i half-moves
    if (!this.moves.length) return null; if (this.draw && i === this.moves.length) return DRAWN;
    const f = this.fen(i); if (!seen.has(f)) { const g = new Chess(f); if (g.isGameOver()) seen.set(f, g.isCheckmate() ? MATED : DRAWN); } return seen.get(f);
  }
  drop(i) { const a = this.at(i - 1), b = this.at(i); return a && b ? lost(this.moves[i - 1], a.lines, b.lines) : 0; }
  wants(i) { // which position still needs a look before move i can be discussed? [position, longer look]
    if (!this.at(i)) return [i]; if (!this.at(i - 1)) return [i - 1];
    if (this.drop(i) >= LOOK) { if (!this.at(i - 1).deep) return [i - 1, true]; if (!this.at(i).deep) return [i, true]; }
    return null;
  }
  todo() { // closest to the board first, so the newest move is never kept waiting
    const near = this.moves.map((_, k) => k + 1).sort((a, b) => Math.abs(a - this.ply) - Math.abs(b - this.ply)); for (const i of near) { const w = this.wants(i); if (w) return w; } return null;
  }
  async pump() {
    if (this.running || this.failed) return; this.running = true;
    try {
      for (let w; this.host.alive() && (w = this.todo());) {
        const [i, deep] = w, f = this.fen(i), e = this.host.engine(), cuts = e.cuts, lines = await e.analyse('fen ' + f, deep ? { ms: 900, lines: 3 } : { ms: 350, lines: 2 });
        if (e.cuts !== cuts) continue; // the search was cut short, so its answer is not worth keeping
        if (!lines.length) throw new Error('no answer from the engine'); seen.set(f, { lines, deep: !!deep });
        if (this.host.alive()) this.render();
      }
    } catch (e) { console.error(e); this.failed = true; }
    this.running = false; if (this.failed && this.host.alive()) this.render();
  }
  note(i) { // kept until something it depends on changes
    if (this.wants(i)) return null; const pre = this.at(i - 1), post = this.at(i), slip = i > 1 && !this.wants(i - 1) ? this.drop(i - 1) : 0, hide = this.hide && i === this.moves.length, m = this.moves[i - 1], on = [m.before, m.lan, pre, post, slip, hide, this.me], old = this.notes.get(i);
    if (old && on.every((x, k) => x === old.on[k])) return old.note;
    const note = comment(this.moves, i - 1, pre.lines, post.lines, { me: this.me, slip, hide }); this.notes.set(i, { on, note }); return note;
  }
  // The better move for the position on the board, as an arrow.
  arrow(i) { const b = i && this.moves[i - 1] && this.note(i)?.better; return b ? [b.slice(0, 2), b.slice(2, 4)] : null; }
  white(i) { const l = this.at(i)?.lines[0]; if (!l) return null; const s = this.fen(i).split(' ')[1] === 'w' ? 1 : -1; return { cp: l.cp * s, mate: l.mate === null ? null : l.mate * s, over: !l.move }; }
  figure(i) { const w = this.white(i); return !w ? '' : w.mate !== null ? w.over ? (this.fen(i).split(' ')[1] === 'w' ? '0–1' : '1–0') : `${w.mate > 0 ? '+' : '−'}M${Math.abs(w.mate)}` : w.over ? '½–½' : `${w.cp > 4 ? '+' : w.cp < -4 ? '−' : ''}${(Math.abs(w.cp) / 100).toFixed(1)}`; }
  summary() {
    if (!this.end) return null; const all = this.moves.map((_, k) => this.note(k + 1)); if (all.includes(null)) return [this.end, ''];
    const count = c => { const t = ['Blunder', 'Mistake', 'Inaccuracy'].map(k => [all.filter((n, i) => n.tag === k && this.moves[i].color === c).length, k.toLowerCase()]).filter(x => x[0]).map(([n, k]) => `${n} ${n === 1 ? k : k === 'inaccuracy' ? 'inaccuracies' : k + 's'}`); return t.length ? t.join(', ') : 'no slips'; };
    const worst = all.reduce((b, n, i) => n.drop > (all[b]?.drop ?? 11.9) ? i : b, -1);
    return [this.end, `You: ${count(this.me)}. The computer: ${count(other(this.me))}.${worst < 0 ? '' : ` The most costly move of the game was ${number(worst)} ${this.moves[worst].san}.`}`];
  }
  render() {
    const w = this.moves.length ? this.white(this.ply) : { cp: 0, mate: null }, share = w && chance(w.cp), mine = this.me === 'w' ? share : 100 - share, s = w && STATES[stateOf(mine)][1];
    this.label.textContent = this.failed && !w ? 'The commentary stopped' : !w ? 'Weighing the position' : w.over ? (w.mate === null ? 'A draw' : mine > 50 ? 'You won' : 'The computer won') : w.mate !== null ? `${mine > 50 ? 'You have' : 'The computer has'} a forced mate` : s === 'about level' ? 'About level' : `You are ${s}`;
    this.score.textContent = this.moves.length ? this.figure(this.ply) : ''; this.score.title = 'In pawns. Plus is good for White, minus is good for Black.';
    if (w) this.fill.style.width = `${Math.max(3, Math.min(97, share))}%`;
    this.none.hidden = !!this.moves.length; this.list.hidden = !this.moves.length;

    const box = this.list, before = this.rows[this.ply - 1]?.li, held = before?.isConnected && this.shownPly === this.ply && !this.inView(before) ? this.rows.map(r => r.li).find(li => li.offsetTop + li.offsetHeight > box.scrollTop) : null, off = held && held.offsetTop - box.scrollTop;
    this.rows.splice(this.moves.length).forEach(r => r.li.remove());
    this.moves.forEach((m, k) => {
      const i = k + 1, n = this.note(i), text = n ? n.text : this.failed ? 'No comment on this one. Stockfish did not answer.' : 'Looking this over.', sig = [m.after, m.san, n?.tag, text, n?.more, n && this.figure(i)].join('|');
      let r = this.rows[k]; if (!r) { r = this.rows[k] = { li: el('li') }; r.li.onclick = () => this.host.step(i); box.insertBefore(r.li, box.children[k] || null); }
      if (r.sig !== sig) {
        const focus = r.li.contains(document.activeElement); r.sig = sig; r.li.className = 'say ' + (n ? 't-' + n.tag.toLowerCase().replace(/ /g, '-') : 'wait');
        const b = el('button', {}, el('b', { textContent: `${number(k)} ${m.san}` }), el('em', { textContent: n?.tag || '' }), el('span', { textContent: n ? this.figure(i) : '' }));
        r.li.replaceChildren(b, el('p', { textContent: text })); if (n?.more) r.li.append(el('p', { className: 'more', textContent: n.more })); if (focus) b.focus({ preventScroll: true });
        if (n && i === this.moves.length) this.live.textContent = `${n.tag}. ${text}`;
      }
      if (i === this.ply) r.li.setAttribute('aria-current', 'step'); else r.li.removeAttribute('aria-current');
    });
    const sum = this.summary(); this.last ??= el('li', { className: 'end' }); this.last.hidden = !sum;
    if (sum) { const t = sum.join('|'); if (this.last.dataset.t !== t) { this.last.dataset.t = t; this.last.replaceChildren(el('strong', { textContent: sum[0] }), el('p', { textContent: sum[1] || 'Finishing the notes before summing up.' })); } }
    if (this.last !== box.lastChild) box.append(this.last);

    if (held?.isConnected) box.scrollTop = held.offsetTop - off; // reading elsewhere: leave the reader where they are
    else if (this.ply === this.moves.length) box.scrollTop = box.scrollHeight;
    else { const li = this.rows[this.ply - 1]?.li; if (!li) box.scrollTop = 0; else if (!this.inView(li) || li.offsetTop + li.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = li.offsetTop - Math.max(0, (box.clientHeight - li.offsetHeight) / 2); }
    this.shownPly = this.ply;
  }
  inView(li) { const b = this.list; return li.offsetTop + li.offsetHeight > b.scrollTop && li.offsetTop < b.scrollTop + b.clientHeight; }
}
