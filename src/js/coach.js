// The coach's judgement and wording. It compares engine scores before and after a move and
// explains the difference by playing out the engine's expected line.
import { Chess } from '../vendor/chess.js';

export const NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
export const WORTH = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const split = lan => ({ from: lan.slice(0, 2), to: lan.slice(2, 4), promotion: lan[4] });
// expected share of points, 0 to 100, for a score in hundredths of a pawn
export const chance = cp => 100 / (1 + Math.exp(-0.00368208 * cp));

export const amount = n => n >= 8 ? 'a queen' : n >= 5 ? 'a rook' : n >= 3 ? 'a piece' : n === 2 ? 'about two pawns' : 'a pawn';

// Follow a line until the captures stop; how much material does the first mover gain?
export function gain(fen, pv) {
  const g = new Chess(fen), who = g.turn(); let net = 0, first = null;
  for (let i = 0; i < Math.min(pv.length, 10); i++) {
    let m; try { m = g.move(split(pv[i])); } catch { break; }
    first ??= m;
    const v = (m.captured ? WORTH[m.captured] : 0) + (m.promotion ? WORTH[m.promotion] - 1 : 0); net += m.color === who ? v : -v;
    if (i >= 1) { let nx = null; try { nx = pv[i + 1] && new Chess(g.fen()).move(split(pv[i + 1])); } catch { } if (!nx || !(nx.captured || nx.promotion || m.san.includes('+'))) break; }
  }
  return { net, first };
}
export const mateIn = n => n === 1 ? 'checkmate next move' : `checkmate in ${n}`;

// before: lines from the position the student faced. after: lines from the opponent's side once they moved.
export function judge(move, before, after) {
  const best = before[0]; if (!best || !after[0]) return null;
  const same = before.find(l => l.move === move.lan), cp = same ? same.cp : -after[0].cp, drop = chance(best.cp) - chance(cp);
  const a = after[0], reply = gain(move.after, a.pv), lost = reply.net - (move.captured ? WORTH[move.captured] : 0) - (move.promotion ? WORTH[move.promotion] - 1 : 0);
  const had = gain(move.before, best.pv);
  let why = '';
  if (a.mate > 0) why = `This allows ${mateIn(a.mate)}${reply.first ? `, starting with ${reply.first.san}` : ''}.`;
  else if (!a.pv.length) why = 'This lets the game end in a draw.';
  else if (lost >= 1 && reply.first) why = `The computer can answer ${reply.first.san}, and you come out ${amount(lost)} down.`;
  else if (best.mate > 0) why = `You had a forced ${mateIn(best.mate)}.`;
  else if (had.net >= 1 && had.net > -lost) why = `You missed a chance to win ${amount(had.net)}.`;
  else if (move.piece === 'k' && !/[kq]/.test(move.flags) && /[KQ]/i.test(rights(move.before, move.color))) why = 'Moving the king gives up castling, so it may be stuck in the middle.';
  else if (move.piece === 'q' && +move.before.split(' ')[5] < 7) why = 'The queen can be chased this early, which helps the computer develop.';
  else if (reply.first) why = `It gives the computer a good answer in ${reply.first.san}.`;
  return { drop, stop: drop >= 12, best, isBest: best.move === move.lan, why, missed: !(a.mate > 0) && lost < 1, bestSan: san(move.before, best.move), bestPiece: pieceAt(move.before, best.move) };
}
const rights = (fen, c) => (fen.split(' ')[2].match(c === 'w' ? /[KQ]/g : /[kq]/g) || []).join('');
export function san(fen, lan) { try { return new Chess(fen).move(split(lan)).san; } catch { return lan; } }
function pieceAt(fen, lan) { const p = new Chess(fen).get(lan.slice(0, 2)); return p ? `${NAMES[p.type]} on ${lan.slice(0, 2)}` : ''; }

export function remark(v) {
  if (v.isBest) return 'Well played. That is the move the engine likes most.';
  if (v.drop < 3) return 'Good move. Nothing in the position is clearly better.';
  if (v.drop < 7) return `Fine, though ${v.bestSan} was a little stronger.`;
  return `A little loose. ${v.why} ${v.bestSan} was stronger.`;
}

// Why a suggested move is good, in one sentence.
export function reason(fen, line) {
  const g = new Chess(fen), m = g.move(split(line.move)), w = gain(fen, line.pv);
  if (g.isCheckmate()) return 'It is checkmate.';
  if (line.mate > 0) return `It forces ${mateIn(line.mate)}.`;
  if (w.net >= 1) return `It wins ${amount(w.net)}.`;
  if (/[kq]/.test(m.flags)) return 'It gets your king safe and brings a rook into play.';
  const foe = m.color === 'w' ? 'b' : 'w', me = m.color;
  if (new Chess(fen).isAttacked(m.from, foe) && WORTH[m.piece] >= 3 && !g.isAttacked(m.to, foe)) return `It moves your ${NAMES[m.piece]} out of danger.`;
  const hits = g.board().flat().filter(p => p && p.color === foe && p.type !== 'k' && g.attackers(p.square, me).includes(m.to) && (WORTH[p.type] > WORTH[m.piece] || !g.isAttacked(p.square, foe)));
  if (hits.length) return `It attacks the ${NAMES[hits[0].type]} on ${hits[0].square}.`;
  if (g.inCheck()) return 'It gives a useful check.';
  if ('nb'.includes(m.piece) && m.from[1] === (me === 'w' ? '1' : '8')) return `It develops your ${NAMES[m.piece]} to an active square.`;
  if (m.piece === 'p' && 'cdef'.includes(m.to[0])) return 'It fights for the centre.';
  if (m.piece === 'r') return 'It puts the rook on a more useful file.';
  return 'It improves your position the most, by the engine\'s count.';
}
export const hintOpener = (fen, line) => {
  const w = gain(fen, line.pv), p = pieceAt(fen, line.move);
  return line.mate > 0 ? `You have a forced win here. Start with your ${p}.` : w.net >= 1 ? `You can win something. Look at your ${p}.` : `Look at your ${p}.`;
};

// What would the opponent do if the student passed? fen is the position with the turn handed over.
export function passFen(fen) { const f = fen.split(' '); f[1] = f[1] === 'w' ? 'b' : 'w'; f[3] = '-'; return f.join(' '); }
export function threat(fen, line) {
  const w = gain(fen, line.pv); if (!w.first) return null;
  const arrow = [w.first.from, w.first.to];
  if (line.mate > 0) return { text: `Yes. The computer threatens ${mateIn(line.mate)}, starting with ${w.first.san}.`, arrow };
  if (w.net >= 1) return { text: `Yes. The computer wants ${w.first.san}, winning ${amount(w.net)}.`, arrow };
  return { text: `Nothing urgent. Left alone, the computer would probably play ${w.first.san}.` };
}
