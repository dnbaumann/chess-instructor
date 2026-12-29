// The 3D scene: board, table, lighting, camera, piece movement and pointer input.
import * as THREE from '../vendor/three.module.min.js';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { RoomEnvironment } from '../vendor/RoomEnvironment.js';
import { buildSet, wood } from './pieces.js';

const FILES = 'abcdefgh', EDGE = .62, HALF = 4 + EDGE, TABLE = -.42;
const at = sq => new THREE.Vector3(FILES.indexOf(sq[0]) - 3.5, 0, 4.5 - +sq[1]);
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

function seeded(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function boardTexture() {
  const S = 2048, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), u = S / (2 * HALF), rnd = seeded(77);
  const plank = (x, y, w, h, base, streak, vertical) => {
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    g.fillStyle = base; g.fillRect(x, y, w, h);
    g.translate(x, y); if (vertical) { g.rotate(Math.PI / 2); g.translate(0, -w);[w, h] = [h, w]; }
    const bow = (rnd() - .5) * h * .5, mid = rnd() * h;
    for (let i = 0, n = h / 2.6; i < n; i++) {
      const y0 = rnd() * h, k = bow * Math.exp(-(((y0 - mid) / h) ** 2) * 4);
      g.strokeStyle = streak; g.globalAlpha = .04 + rnd() * .2; g.lineWidth = .6 + rnd() * 2.4;
      g.beginPath(); g.moveTo(-5, y0); g.bezierCurveTo(w * .3, y0 + k, w * .7, y0 + k * (.6 + rnd() * .6), w + 5, y0 + (rnd() - .5) * 8); g.stroke();
    }
    g.restore();
  };
  const F = '#4a271a', FS = '#1d0c07', e = EDGE * u;
  plank(0, 0, S, e, F, FS); plank(0, S - e, S, e, F, FS); 
  for (const x of [0, S - e]) { // mitred sides
    g.save(); g.beginPath(); const o = x ? S : 0, i = x ? S - e : e;
    g.moveTo(o, 0); g.lineTo(i, e); g.lineTo(i, S - e); g.lineTo(o, S); g.closePath(); g.clip(); plank(x, 0, e, S, F, FS, true); g.restore();
  }
  const light = ['#c99d64', '#c2955b', '#cea46d', '#c69960'], dark = ['#75452b', '#6d3f27', '#7b4a2f', '#704129'];
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const w = (r + f) % 2 === 0;
    plank(e + f * u, e + r * u, u + .5, u + .5, (w ? light : dark)[rnd() * 4 | 0], w ? '#8f5f30' : '#2c130a');
    g.strokeStyle = 'rgba(30,12,5,.35)'; g.lineWidth = 1.2; g.strokeRect(e + f * u, e + r * u, u, u);
  }
  g.strokeStyle = '#d8b27c'; g.lineWidth = 5; g.strokeRect(e - 11, e - 11, S - 2 * e + 22, S - 2 * e + 22); // inlay
  g.fillStyle = '#e2c08c'; g.font = `600 ${u * .25}px "Alegreya Sans", "Gill Sans", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const put = (t, x, y, turn) => { g.save(); g.translate(x, y); if (turn) g.rotate(Math.PI); g.fillText(t, 0, 0); g.restore(); };
  for (let i = 0; i < 8; i++) {
    const p = e + (i + .5) * u, m = e * .46;
    put(FILES[i], p, S - m); put(FILES[i], p, m, true); put(8 - i, m, p); put(8 - i, S - m, p, true);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  return t;
}

function blot(inner, stops) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, inner, 64, 64, 64);
  stops.forEach(([o, s]) => r.addColorStop(o, s)); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export class Board {
  constructor(canvas, { onPick, onDrop, canGrab }) {
    this.canvas = canvas; Object.assign(this, { onPick, onDrop, canGrab });
    const R = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
    R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .96;
    const S = this.scene = new THREE.Scene(); S.background = new THREE.Color('#34141a'); S.fog = new THREE.Fog('#34141a', 17, 34);
    const pm = new THREE.PMREMGenerator(R); S.environment = pm.fromScene(new RoomEnvironment(), .04).texture; S.environmentIntensity = .42;
    this.camera = new THREE.PerspectiveCamera(32, 1, .5, 80);
    const sun = new THREE.DirectionalLight('#fff0da', 3.1); sun.position.set(-6.5, 11, 3.5); sun.castShadow = true;
    Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 2, far: 28 });
    sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
    const fill = new THREE.DirectionalLight('#ffd9c9', .55); fill.position.set(7, 5, -6);
    S.add(sun, fill);

    const table = new THREE.Mesh(new THREE.CircleGeometry(60, 48), new THREE.MeshStandardMaterial({ color: '#5f1f2a', roughness: .95, envMapIntensity: .5 }));
    table.rotation.x = -Math.PI / 2; table.position.y = TABLE; table.receiveShadow = true; S.add(table);
    const slab = new THREE.Shape(), h = HALF - .05, q = .08;
    slab.moveTo(-h + q, -h); slab.lineTo(h - q, -h); slab.quadraticCurveTo(h, -h, h, -h + q); slab.lineTo(h, h - q); slab.quadraticCurveTo(h, h, h - q, h);
    slab.lineTo(-h + q, h); slab.quadraticCurveTo(-h, h, -h, h - q); slab.lineTo(-h, -h + q); slab.quadraticCurveTo(-h, -h, -h + q, -h);
    const sg = new THREE.ExtrudeGeometry(slab, { depth: -TABLE - .1, bevelSize: .05, bevelThickness: .05, bevelSegments: 4 }); sg.rotateX(-Math.PI / 2);
    const body = new THREE.Mesh(sg, wood({ light: '#4f2a1c', dark: '#25100a', scale: .5, roughness: .4, clearcoat: .5, clearcoatRoughness: .3 }));
    body.position.y = TABLE + .048; body.castShadow = body.receiveShadow = true; S.add(body);
    this.tex = boardTexture();
    const top = this.top = new THREE.Mesh(new THREE.PlaneGeometry(2 * HALF - .12, 2 * HALF - .12), new THREE.MeshPhysicalMaterial({ map: this.tex, roughness: .5, clearcoat: .35, clearcoatRoughness: .35 }));
    const uv = top.geometry.attributes.uv, k = .06 / (2 * HALF); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (1 - 2 * k) + k, uv.getY(i) * (1 - 2 * k) + k);
    top.rotation.x = -Math.PI / 2; top.receiveShadow = true; S.add(top);

    this.set = buildSet();
    this.men = new THREE.Group(); this.marks = new THREE.Group(); S.add(this.marks, this.men);
    this.bySquare = new Map(); this.anims = new Set();
    this.contact = new THREE.MeshBasicMaterial({ map: blot(20, [[0, 'rgba(10,3,2,.75)'], [.55, 'rgba(10,3,2,.4)'], [1, 'rgba(10,3,2,0)']]), transparent: true, depthWrite: false });
    this.markMat = {};
    const mm = (n, color, opacity, map) => this.markMat[n] = new THREE.MeshBasicMaterial({ color, opacity, map: map || null, transparent: true, depthWrite: false, toneMapped: false });
    mm('last', '#f0c63c', .36); mm('pick', '#ffdf6b', .55); mm('check', '#ff2a1c', .95, blot(4, [[0, 'rgba(255,255,255,1)'], [1, 'rgba(255,255,255,.1)']])); mm('dot', '#fff3cf', .82); mm('take', '#ff5a3c', .85);
    mm('cursor', '#ffffff', .95); mm('arrow', '#ffcf4a', .88); mm('slip', '#ff5a3c', .85);
    this.geoSq = new THREE.PlaneGeometry(1, 1); this.geoDot = new THREE.CircleGeometry(.14, 28); this.geoRing = new THREE.RingGeometry(.4, .47, 40);
    this.geoShadow = new THREE.PlaneGeometry(1, 1);

    const C = this.controls = new OrbitControls(this.camera, canvas);
    Object.assign(C, { enablePan: false, enableDamping: !calm.matches, dampingFactor: .09, minPolarAngle: .02, maxPolarAngle: 1.42, minDistance: 6, maxDistance: 30, rotateSpeed: .7 });
    C.addEventListener('change', () => this.draw());
    C.addEventListener('start', () => { this.swing = null; });
    this.side = 'w'; this.view = 'seat';
    this.resize = new ResizeObserver(() => this.fit()); this.resize.observe(canvas.parentElement); this.fit(true);
    this.input();
    document.fonts?.load('600 40px "Alegreya Sans"').then(f => { if (f.length) { this.top.material.map = boardTexture(); this.draw(); } }).catch(() => {});
    this.loop = this.loop.bind(this); requestAnimationFrame(this.loop);
  }

  draw() { this.dirty = true; }
  loop(now) {
    requestAnimationFrame(this.loop);
    for (const a of this.anims) {
      const t = Math.min(1, (now - (a.t0 ??= now)) / a.ms); a.step(ease(t)); this.draw();
      if (t === 1) { this.anims.delete(a); a.done(); }
    }
    this.controls.update();
    if (this.dirty) { this.dirty = false; this.renderer.render(this.scene, this.camera); }
  }
  halt() { for (const a of this.anims) if (!a.camera) this.anims.delete(a); } // stops pieces, not a turn of the board
  animate(ms, step, camera = false) { return new Promise(done => { if (calm.matches) { step(1); this.draw(); done(); } else this.anims.add({ ms, step, done, camera }); }); }

  /* ----- camera ----- */
  home() { const e = this.view === 'top' ? .03 : .64; return new THREE.Spherical(1, e, this.side === 'w' ? 0 : Math.PI); }
  reach(sph) { // the nearest distance that keeps the whole board, king tops included, in frame
    const cam = this.camera, pts = []; const m = HALF + .1;
    for (const x of [-m, m]) for (const z of [-m, m]) pts.push([x, TABLE, z], [x * .87, 1.35, z * .87]);
    let lo = 6, hi = 60; const v = new THREE.Vector3();
    for (let i = 0; i < 24; i++) {
      const d = (lo + hi) / 2; cam.position.setFromSpherical(new THREE.Spherical(d, sph.phi, sph.theta)).add(this.controls.target); cam.lookAt(this.controls.target); cam.updateMatrixWorld();
      pts.every(p => { v.set(...p).project(cam); return Math.abs(v.x) < .98 && Math.abs(v.y) < .97; }) ? hi = d : lo = d;
    }
    return hi;
  }
  fit(first) {
    const p = this.canvas.parentElement, w = p.clientWidth, h = p.clientHeight; if (!w || !h) return;
    this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    const s = first ? this.home() : new THREE.Spherical().setFromVector3(this.camera.position.clone().sub(this.controls.target));
    this.place(s, this.reach(s)); this.draw();
  }
  place(s, d) {
    this.controls.maxDistance = Math.max(30, d * 1.3);
    this.camera.position.setFromSpherical(new THREE.Spherical(d, s.phi, s.theta)).add(this.controls.target); this.camera.lookAt(this.controls.target); this.controls.update(); this.draw();
  }
  look(view, side) {
    this.view = view; this.side = side;
    const from = new THREE.Spherical().setFromVector3(this.camera.position.clone().sub(this.controls.target)), to = this.home(), d1 = this.reach(to);
    let dt = (to.theta - from.theta) % (2 * Math.PI); if (dt > Math.PI) dt -= 2 * Math.PI; if (dt < -Math.PI) dt += 2 * Math.PI;
    this.place(from, from.radius);
    const me = this.swing = {};
    this.animate(900, t => { if (this.swing !== me) return; this.place(new THREE.Spherical(1, from.phi + (to.phi - from.phi) * t, from.theta + dt * t), from.radius + (d1 - from.radius) * t); }, true);
  }

  /* ----- pieces ----- */
  man(color, type) {
    const g = new THREE.Group(), m = new THREE.Mesh(this.set.geo[type], this.set.mat[color]);
    m.castShadow = m.receiveShadow = true;
    if (type === 'n') m.rotation.y = color === 'w' ? Math.PI / 2 - .85 : -Math.PI / 2 - .85;
    if (type === 'b') m.rotation.y = color === 'w' ? -.5 : Math.PI - .5;
    const s = new THREE.Mesh(this.geoShadow, this.contact); s.rotation.x = -Math.PI / 2; s.position.y = .006; s.scale.setScalar(type === 'p' ? .74 : .92);
    g.add(m, s); g.userData = { color, type, body: m, shade: s }; return g;
  }
  tray(color, n) { // captured men stand on the table beside the board, nearest their captor
    const z = color === 'b' ? 1 : -1; return new THREE.Vector3(z * (HALF + .75 + (n % 2) * .72), TABLE, z * (4 - Math.floor(n / 2) * .85));
  }
  // cells: [{square,color,type}], lost: [{color,type}] in order of capture
  arrange(cells, lost) {
    this.men.clear(); this.bySquare.clear();
    for (const c of cells) { const m = this.man(c.color, c.type); m.position.copy(at(c.square)); m.userData.square = c.square; this.men.add(m); this.bySquare.set(c.square, m); }
    const n = { w: 0, b: 0 }; for (const c of lost) { const m = this.man(c.color, c.type); m.position.copy(this.tray(c.color, n[c.color]++)); this.men.add(m); }
    this.draw();
  }
  async play(move, taken, dropped) { // taken: how many of that colour were captured before
    const run = [], go = (from, to, hop, ms, delay = 0) => {
      const m = this.bySquare.get(from); if (!m) return;
      const a = m.position.clone(), b = typeof to === 'string' ? at(to) : to, lift = hop;
      run.push(this.animate(ms + delay, t => {
        t = Math.max(0, (t * (ms + delay) - delay) / ms); m.position.lerpVectors(a, b, t); const y = Math.sin(Math.PI * t) * lift; m.position.y += y;
        m.userData.shade.visible = m.position.y < .15;
      }));
    };
    if (move.captured) { const sq = move.flags.includes('e') ? move.to[0] + move.from[1] : move.to; go(sq, this.tray(move.color === 'w' ? 'b' : 'w', taken), 1.9, 620, dropped ? 0 : 120); }
    const dist = at(move.from).distanceTo(at(move.to));
    go(move.from, move.to, dropped ? 0 : move.piece === 'n' ? 1.25 : move.captured ? .7 : .28, dropped ? 90 : 300 + dist * 45);
    if (move.flags.includes('k')) go('h' + move.from[1], 'f' + move.from[1], 1.7, 560, 160);
    if (move.flags.includes('q')) go('a' + move.from[1], 'd' + move.from[1], 1.7, 560, 160);
    await Promise.all(run);
  }
  async topple(color) {
    const k = [...this.bySquare.values()].find(m => m.userData.type === 'k' && m.userData.color === color); if (!k) return;
    const b = k.userData.body; k.userData.shade.visible = false;
    await this.animate(800, t => { b.rotation.z = -t * t * 1.47; b.position.set(-.3 * t, .3 * t * t, 0); });
  }

  mark({ last, picked, targets = [], check, cursor, arrow, slip }) {
    this.marks.clear();
    const put = (geo, mat, sq, y) => { const m = new THREE.Mesh(geo, this.markMat[mat]); m.rotation.x = -Math.PI / 2; m.position.copy(at(sq)); m.position.y = y; this.marks.add(m); };
    if (last) for (const s of last) put(this.geoSq, 'last', s, .002);
    if (check) put(this.geoSq, 'check', check, .003);
    if (picked) put(this.geoSq, 'pick', picked, .003);
    for (const t of targets) t.take ? put(this.geoRing, 'take', t.square, .009) : put(this.geoDot, 'dot', t.square, .008);
    for (const [way, mat] of [[slip, 'slip'], [arrow, 'arrow']]) if (way) {
      const a = at(way[0]), b = at(way[1]), len = a.distanceTo(b) - .12, w = .07, h = .2, s = new THREE.Shape();
      s.moveTo(.3, -w); s.lineTo(len - .34, -w); s.lineTo(len - .34, -h); s.lineTo(len, 0); s.lineTo(len - .34, h); s.lineTo(len - .34, w); s.lineTo(.3, w);
      const m = new THREE.Mesh(new THREE.ShapeGeometry(s), this.markMat[mat]); m.rotation.set(-Math.PI / 2, 0, Math.atan2(a.z - b.z, b.x - a.x)); m.position.copy(a); m.position.y = mat === 'slip' ? .012 : .014; this.marks.add(m);
    }
    if (cursor) put(this.geoRing, 'cursor', cursor, .01);
    this.draw();
  }

  /* ----- pointer: click a piece then a square, or drag a piece; drag elsewhere to orbit ----- */
  input() {
    const el = this.canvas, ray = new THREE.Raycaster(), v = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
    const aim = (e, h = 0) => { const r = el.getBoundingClientRect(); v.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v, this.camera); plane.constant = -h; return ray.ray.intersectPlane(plane, hit); };
    const square = p => { if (!p) return null; const f = Math.floor(p.x + 4), r = Math.floor(4 - p.z); return f >= 0 && f < 8 && r >= 0 && r < 8 ? FILES[f] + (r + 1) : null; };
    const under = e => { // a man in view wins over the square behind it
      aim(e); const h = ray.intersectObjects([...this.bySquare.values()].map(m => m.userData.body), false)[0];
      return h ? h.object.parent.userData.square : square(aim(e));
    };
    let down = null;
    el.addEventListener('pointerdown', e => {
      if (e.button || down) return;
      const ground = square(aim(e)), sq = under(e), grab = sq && this.canGrab(sq) ? sq : null;
      down = { x: e.clientX, y: e.clientY, sq, ground, grab, id: e.pointerId };
      if (grab) { this.controls.enabled = false; el.setPointerCapture(e.pointerId); }
    }, true);
    el.addEventListener('pointermove', e => {
      if (!down) { if (e.pointerType === 'mouse') { const s = under(e); el.style.cursor = s && this.canGrab(s) ? 'grab' : ''; } return; }
      if (e.pointerId !== down.id || !down.grab) return;
      if (!down.drag && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7) {
        down.drag = this.bySquare.get(down.grab); down.grab = this.onPick(down.grab, true) || down.grab; down.drag = this.bySquare.get(down.grab); el.style.cursor = 'grabbing';
      }
      if (down.drag) { const p = aim(e, .3); if (p) { const c = v => Math.max(-4.6, Math.min(4.6, v)); down.drag.position.set(c(p.x), .3, c(p.z)); down.drag.userData.shade.visible = false; this.draw(); } }
    });
    const up = e => {
      if (!down || e.pointerId !== down.id) return; const d = down; down = null; this.controls.enabled = true; el.style.cursor = '';
      if (d.drag) { const p = aim(e, .3), to = e.type === 'pointerup' ? square(p) : null; if (!this.onDrop(d.grab, to)) { d.drag.position.copy(at(d.grab)); d.drag.userData.shade.visible = true; this.draw(); } }
      else if (e.type === 'pointerup' && Math.hypot(e.clientX - d.x, e.clientY - d.y) <= 7) this.onPick(d.sq, false, d.ground);
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }
}
