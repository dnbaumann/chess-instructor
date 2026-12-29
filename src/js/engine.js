// The computer opponent: Stockfish in a background worker, plus how each strength level plays.
export const LEVELS = [
  { name: 'First steps', note: 'Often misses threats and gives pieces away', spread: 190, depth: 4 },
  { name: 'Relaxed', note: 'Makes regular mistakes you can punish', spread: 95, depth: 6 },
  { name: 'Casual', note: 'Sensible moves with a slip now and then', spread: 42, depth: 8 },
  { name: 'Club newcomer', note: 'Set to about 1350', elo: 1350 },
  { name: 'Club player', note: 'Set to about 1600', elo: 1600 },
  { name: 'Strong club player', note: 'Set to about 1900', elo: 1900 },
  { name: 'Expert', note: 'Set to about 2200', elo: 2200 },
  { name: 'Full strength', note: 'Stockfish holding nothing back' },
];

// The engine asks for its .wasm with fetch; the page hands the bytes over in the first message instead.
const PRELUDE = `{ let give; const bytes = new Promise(r => give = r);
self.fetch = () => bytes.then(b => new Response(b, { headers: { 'Content-Type': 'application/wasm' } }));
self.addEventListener('message', e => { if (e.data && e.data.wasm) { e.stopImmediatePropagation(); give(e.data.wasm); } }); }\n`;

async function load(url, total, progress) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status);
  if (!r.body) return r.arrayBuffer();
  const parts = []; let n = 0;
  for (const rd = r.body.getReader(); ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; progress(Math.min(1, n / total)); }
  return new Blob(parts).arrayBuffer();
}

// The single-page build carries the engine inside the page, compressed; otherwise it is fetched from vendor/.
const packed = id => document.getElementById(id)?.textContent.trim();
const unpack = text => new Response(new Blob([Uint8Array.from(atob(text), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip')));

export class Engine {
  constructor(progress) { this.lines = new Set(); this.cuts = 0; this.queue = Promise.resolve(); this.ready = this.start(progress); }
  async start(progress) {
    try { await this.boot('vendor/stockfish.js', 'vendor/stockfish.wasm', progress); }
    catch (e) { if (packed('engine-wasm')) throw e; console.warn('WebAssembly engine unavailable, using the JavaScript build', e); this.worker?.terminate(); await this.boot('vendor/stockfish-asm.js', null, progress); }
  }
  async boot(js, wasm, progress) {
    const inside = packed('engine-wasm');
    const code = await (inside ? unpack(packed('engine-js')).text() : wasm ? fetch(js).then(r => { if (!r.ok) throw new Error(js + ' ' + r.status); return r.text(); }) : load(js, 10508771, progress));
    const bytes = inside ? await unpack(inside).arrayBuffer() : wasm && await load(wasm, 7295411, progress);
    const url = URL.createObjectURL(new Blob(wasm ? [PRELUDE, code] : [code], { type: 'text/javascript' }));
    const w = this.worker = new Worker(url);
    w.onmessage = e => { if (typeof e.data === 'string') for (const f of [...this.lines]) f(e.data); };
    const died = new Promise((_, no) => { w.onerror = e => no(new Error(e.message || 'worker failed')); });
    if (wasm) w.postMessage({ wasm: bytes }, [bytes]);
    await Promise.race([died, this.ask('uci', l => l === 'uciok', wasm ? 15000 : 60000)]);
    await Promise.race([died, this.ask('isready', l => l === 'readyok', 30000)]);
  }
  send(s) { this.worker.postMessage(s); }
  ask(cmd, until, ms) {
    return new Promise((ok, no) => {
      const timer = ms && setTimeout(() => { this.lines.delete(f); no(new Error('no answer to ' + cmd)); }, ms), out = [];
      const f = l => { out.push(l); if (until(l)) { clearTimeout(timer); this.lines.delete(f); ok(out); } };
      this.lines.add(f); this.send(cmd);
    });
  }
  // A search that never answers must not freeze the game: restart the engine and report the failure.
  async search(cmd, until, ms = 1200) {
    this.busy = true;
    try { return await this.ask(cmd, until, ms + 10000); }
    catch (e) { this.worker.terminate(); this.lines.clear(); this.ready = this.start(() => {}); this.ready.catch(() => {}); throw e; }
    finally { this.busy = false; }
  }
  stop() { if (this.busy) { this.cuts++; this.send('stop'); } } // cuts: how many searches were ended early
  newGame() { return this.queue = this.queue.catch(() => {}).then(async () => { await this.ready; this.send('ucinewgame'); }); }
  // Full-strength look at a position. where: "startpos moves ..." or "fen ...". Scores are for the side to move.
  analyse(where, { ms = 600, lines = 1 } = {}) {
    return this.queue = this.queue.catch(() => {}).then(async () => {
      await this.ready;
      this.send('setoption name UCI_LimitStrength value false'); this.send('setoption name MultiPV value ' + lines);
      this.send('position ' + where);
      const out = await this.search('go movetime ' + ms, l => l.startsWith('bestmove'), ms);
      const c = new Map();
      for (const l of out) {
        const m = l.match(/ multipv (\d+) score (cp|mate) (-?\d+).* pv (.+)$/);
        if (m) c.set(+m[1], { move: m[4].split(' ')[0], pv: m[4].trim().split(' '), mate: m[2] === 'mate' ? +m[3] : null, cp: m[2] === 'cp' ? +m[3] : (+m[3] > 0 ? 1 : -1) * (3000 - 20 * Math.abs(+m[3])) });
      }
      return [...c.entries()].sort((a, b) => a[0] - b[0]).map(e => e[1]);
    });
  }
  // moves: the game so far in long algebraic form, so the engine sees repetitions
  choose(moves, level) {
    return this.queue = this.queue.catch(() => {}).then(async () => {
      await this.ready;
      const L = LEVELS[level], opt = (n, v) => this.send(`setoption name ${n} value ${v}`);
      opt('MultiPV', L.spread ? 12 : 1); opt('UCI_LimitStrength', !!L.elo); if (L.elo) opt('UCI_Elo', L.elo);
      this.send('position startpos' + (moves.length ? ' moves ' + moves.join(' ') : ''));
      const out = await this.search(L.spread ? `go depth ${L.depth}` : `go movetime ${L.elo ? 500 : 1200}`, l => l.startsWith('bestmove'));
      const best = out.at(-1).split(' ')[1];
      // openings stay recognisable: the slips start once the pieces are out
      return L.spread ? wobble(out, L.spread * (moves.length < 10 ? .3 : 1), best) : best;
    });
  }
}

// Weaker levels pick among the engine's candidate moves, favouring good ones less the lower the level.
function wobble(out, spread, best) {
  const c = new Map();
  for (const l of out) {
    const m = l.match(/ multipv (\d+) score (cp|mate) (-?\d+).* pv (\S+)/);
    if (m) c.set(m[1], { move: m[4], cp: m[2] === 'cp' ? +m[3] : Math.sign(+m[3]) * (3000 - 50 * Math.abs(+m[3])) });
  }
  const list = [...c.values()]; if (!list.length) return best;
  const top = Math.max(...list.map(x => x.cp)), w = list.map(x => Math.exp((x.cp - top) / spread));
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < list.length; i++) if ((r -= w[i]) <= 0) return list[i].move;
  return best;
}
