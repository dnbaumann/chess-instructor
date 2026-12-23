// Staunton-style pieces. One unit is one board square. Turned parts are lathed;
// the knight and the bishop's mitre are sculpted from distance fields.
import * as THREE from '../vendor/three.module.min.js';

const { min, max, abs, hypot, sin, cos, PI } = Math;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const smin = (a, b, k) => { const h = clamp(.5 + .5 * (b - a) / k); return mix(b, a, h) - k * h * (1 - h); };
const smax = (a, b, k) => -smin(-a, -b, k);

/* ---------- lathe profile builder ---------- */
class Profile {
  constructor() { this.p = [new THREE.Vector2(0.0001, 0)]; }
  get end() { return this.p[this.p.length - 1]; }
  to(r, y) { this.p.push(new THREE.Vector2(max(r, 0.0001), y)); return this; }
  // a crisp edge: extra points hugging the corner keep the lathe's normals tight
  edge(r, y) {
    const e = this.end, d = hypot(r - e.x, y - e.y), t = min(.45, .004 / d);
    this.to(mix(e.x, r, t), mix(e.y, y, t)); this.to(mix(e.x, r, 1 - t), mix(e.y, y, 1 - t));
    return this.to(r, y);
  }
  curve(cr, cy, r, y, n = 14) {
    const e = this.end.clone();
    for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t; this.to(u * u * e.x + 2 * u * t * cr + t * t * r, u * u * e.y + 2 * u * t * cy + t * t * y); }
    return this;
  }
  bulge(h, amount, n = 10) {
    const e = this.end.clone();
    for (let i = 1; i <= n; i++) { const a = PI * i / n; this.to(e.x + sin(a) * amount, e.y + h * (1 - cos(a)) / 2); }
    return this;
  }
  ball(r, n = 16) { // sits on the axis, starting at the current radius
    const e = this.end.clone(), a0 = Math.asin(clamp(e.x / r)), cy = e.y + r * cos(a0);
    for (let i = 1; i <= n; i++) { const a = mix(a0, PI, i / n); this.to(r * sin(a), cy - r * cos(a)); }
    return this;
  }
  build(seg = 72) { return new THREE.LatheGeometry(this.p, seg); }
}

const foot = R => new Profile().edge(R * .97, 0).bulge(.085, R * .05).edge(R * .93, .088).edge(R * .9, .1)
  .bulge(.05, R * .045).edge(R * .84, .155);

/* ---------- surface nets: distance field to mesh ---------- */
function sculpt(f, lo, hi, step) {
  const n = lo.map((v, i) => Math.ceil((hi[i] - v) / step) + 1), [nx, ny, nz] = n;
  const val = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++)
    val[id(i, j, k)] = f(lo[0] + i * step, lo[1] + j * step, lo[2] + k * step);
  const vert = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [];
  const C = [0, 1, 2, 3, 4, 5, 6, 7].map(c => [c & 1, c >> 1 & 1, c >> 2 & 1]);
  const E = []; for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) E.push([a, a | b]);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const v = C.map(c => val[id(i + c[0], j + c[1], k + c[2])]);
    let x = 0, y = 0, z = 0, m = 0;
    for (const [a, b] of E) if ((v[a] < 0) !== (v[b] < 0)) {
      const t = v[a] / (v[a] - v[b]);
      x += mix(C[a][0], C[b][0], t); y += mix(C[a][1], C[b][1], t); z += mix(C[a][2], C[b][2], t); m++;
    }
    if (m) { vert[id(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + x / m) * step, lo[1] + (j + y / m) * step, lo[2] + (k + z / m) * step); }
  }
  const S = [1, nx, nx * ny];
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const o = id(i, j, k), inside = val[o] < 0;
    for (let a = 0; a < 3; a++) if (inside !== (val[o + S[a]] < 0)) {
      const u = S[(a + 1) % 3], w = S[(a + 2) % 3], q = [vert[o], vert[o - u], vert[o - u - w], vert[o - w]];
      inside ? idx.push(q[0], q[1], q[2], q[0], q[2], q[3]) : idx.push(q[0], q[2], q[1], q[0], q[3], q[2]);
    }
  }
  const nor = new Float32Array(pos.length), h = step * .6;
  for (let i = 0; i < pos.length; i += 3) {
    const [x, y, z] = [pos[i], pos[i + 1], pos[i + 2]];
    const a = f(x + h, y, z) - f(x - h, y, z), b = f(x, y + h, z) - f(x, y - h, z), c = f(x, y, z + h) - f(x, y, z - h), l = hypot(a, b, c) || 1;
    nor[i] = a / l; nor[i + 1] = b / l; nor[i + 2] = c / l;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

function merge(list) {
  const P = [], N = [];
  for (let g of list) {
    if (g.index) g = g.toNonIndexed();
    P.push(g.attributes.position.array); N.push(g.attributes.normal.array);
  }
  const join = a => { const o = new Float32Array(a.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(join(P), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(join(N), 3));
  return g;
}

/* ---------- the knight ---------- */
function knightHead() {
  const outline = new THREE.CatmullRomCurve3([
    [.19, .17], [.225, .27], [.205, .39], [.125, .5], [.075, .585], [.095, .635], [.17, .615], [.245, .56], [.305, .535], [.345, .56],
    [.365, .62], [.35, .69], [.29, .775], [.215, .875], [.15, .955], [.07, .985], [-.03, .97], [-.135, .9], [-.215, .785], [-.255, .64],
    [-.26, .48], [-.245, .32], [-.225, .17],
  ].map(p => new THREE.Vector3(p[0], p[1], 0)), true, 'centripetal').getPoints(110).map(p => [p.x, p.y]);
  const side = (x, y) => { // signed distance to the side-view outline
    let d = 9, s = 1;
    for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
      const [ax, ay] = outline[i], [bx, by] = outline[j], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay;
      const t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey || 1)); d = min(d, hypot(wx - ex * t, wy - ey * t));
      if ((ay > y) !== (by > y) && x < ex * (y - ay) / ey + ax) s = -s;
    }
    return s * d;
  };
  const cache = new Map(); // the outline does not depend on z
  const sideC = (x, y) => { const k = x.toFixed(4) + y.toFixed(4); let v = cache.get(k); if (v === undefined) cache.set(k, v = side(x, y)); return v; };
  const seg = (x, y, z, a, b, r0, r1) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], t = clamp(((x - a[0]) * e[0] + (y - a[1]) * e[1] + (z - a[2]) * e[2]) / (e[0] ** 2 + e[1] ** 2 + e[2] ** 2));
    return hypot(x - a[0] - e[0] * t, y - a[1] - e[1] * t, z - a[2] - e[2] * t) - mix(r0, r1, t);
  };
  const f = (x, y, zz) => {
    const z = abs(zz), p = sideC(x, y);
    let w = mix(.2, .115, smooth(.2, .8, y)); // half thickness: broad chest, fine head
    w = mix(w, .072, smooth(.12, .33, x) * smooth(.45, .56, y));
    w *= mix(.62, 1, smooth(0, .15, -p));     // thins toward the edges
    const r = .06, a = p + r, b = z - w + r;
    let d = hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r;
    d = smin(d, hypot((x - .115) / 1.15, y - .715, (z - .045) * 1.1) - .092, .035);            // cheek
    d = smin(d, seg(x, y, z, [.2, .845, .07], [.32, .69, .045], .026, .02), .03);              // cheekbone to nose
    // carved mane: flowing grooves over the back half
    const mane = smooth(.03, -.07, x + (y - .75) * .28) * smooth(.24, .34, y);
    d += mane * (.0065 * sin(58 * (y + .55 * x + .9 * x * x)) - .004);
    d = smin(d, seg(x, y, z, [.085, .95, .058], [.075, 1.075, .066], .036, .008), .02);         // ears
    d = smax(d, -(seg(x, y, z, [.112, .985, .066], [.098, 1.05, .07], .014, .004)), .008);
    d = smax(d, -(hypot((x - .192) * .8, y - .84, (z - .1) * 1.1) - .03), .012);                 // eye socket
    d = min(d, hypot(x - .188, y - .84, z - .078) - .023);                                     // eye
    d = smax(d, -(hypot(x - .325, (y - .655) * 1.3, z - .074) - .019), .01);                    // nostril
    d = smax(d, -seg(x, y, z, [.38, .588, .09], [.262, .632, .088], .011, .007), .008);         // mouth
    return d;
  };
  return sculpt(f, [-.3, .15, -.24], [.41, 1.11, .24], .0115);
}

function bishopHead(y0) {
  const n = [sin(.62), cos(.62)];
  const f = (x, y, z) => {
    const r = hypot(x, z), t = y - y0;
    let d = hypot(r, (t - .13) * .86) - .142;
    d = smin(d, hypot(r, (t - .2) * .62) - .092, .06);
    const s = (x - .035) * n[1] + (t - .225) * n[0] * -1; // slanted slot
    const slot = max(abs((x - .1) * n[0] * 1 + (t - .2) * n[1] * -1 + .02) - .014, -(s + .06));
    return smax(d, -slot, .006);
  };
  return sculpt(f, [-.17, y0 - .03, -.17], [.17, y0 + .37, .17], .0085);
}

/* ---------- the set ---------- */
const make = {
  p() {
    const g = foot(.27).curve(.115, .2, .095, .46).edge(.15, .475).bulge(.035, .015).edge(.075, .525).ball(.135);
    return merge([g.build()]);
  },
  r() {
    const body = foot(.325).curve(.2, .23, .185, .62).edge(.235, .64).bulge(.04, .014).edge(.215, .69).curve(.215, .73, .25, .77).edge(.25, .84).edge(.165, .84).edge(.165, .785).edge(.0001, .785).build();
    const parts = [body];
    for (let i = 0; i < 6; i++) { // battlements
      const a = i * PI / 3 + .1, b = a + PI / 3 - .2, s = new THREE.Shape();
      s.absarc(0, 0, .246, a, b, false); s.absarc(0, 0, .169, b, a, true); s.closePath();
      const m = new THREE.ExtrudeGeometry(s, { depth: .085, bevelSize: .004, bevelThickness: .004, bevelSegments: 2, curveSegments: 10 });
      m.rotateX(-PI / 2); m.translate(0, .838, 0); parts.push(m);
    }
    return merge(parts);
  },
  n() {
    const base = foot(.325).curve(.27, .17, .255, .2).edge(.0001, .215).build();
    return merge([base, knightHead()]);
  },
  b() {
    const g = foot(.305).curve(.125, .22, .1, .66).edge(.175, .68).bulge(.035, .014).edge(.115, .725).edge(.14, .74).bulge(.025, .01).edge(.085, .775).edge(.0001, .8);
    const tip = new Profile(); tip.p = [new THREE.Vector2(.0001, 1.115)]; tip.to(.028, 1.115).ball(.043);
    return merge([g.build(), bishopHead(.765), tip.build(32)]);
  },
  q() {
    const g = foot(.345).curve(.135, .25, .115, .9).edge(.2, .925).bulge(.04, .016).edge(.13, .975).edge(.155, .99).bulge(.03, .012).edge(.11, 1.03)
      .curve(.125, 1.2, .205, 1.3).edge(.212, 1.325).edge(.17, 1.325).curve(.12, 1.3, .085, 1.345).curve(.06, 1.375, .03, 1.38).ball(.05);
    const m = g.build(108), p = m.attributes.position;
    for (let i = 0; i < p.count; i++) { // scalloped coronet
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = hypot(x, z);
      if (y > 1.24 && y < 1.33 && r > .15) p.setY(i, y - .05 * smooth(1.24, 1.32, y) * Math.pow(abs(cos(4.5 * Math.atan2(z, x))), 5));
    }
    m.computeVertexNormals();
    return merge([m]);
  },
  k() {
    const g = foot(.36).curve(.15, .27, .13, 1).edge(.215, 1.025).bulge(.045, .017).edge(.145, 1.08).edge(.17, 1.095).bulge(.03, .013).edge(.125, 1.135)
      .curve(.135, 1.3, .195, 1.42).edge(.2, 1.44).bulge(.02, .006).curve(.13, 1.51, .05, 1.52).edge(.045, 1.55).edge(.0001, 1.55).build();
    const s = new THREE.Shape(), w = .035, W = .062, H = .185, m = .105; // cross pattée
    s.moveTo(-W, 0); s.lineTo(W, 0); s.quadraticCurveTo(w * .8, .04, w, m - w); s.quadraticCurveTo(.06, m - w * .8, .09, m - W * .85); s.lineTo(.09, m + W * .85);
    s.quadraticCurveTo(.06, m + w * .8, w, m + w); s.quadraticCurveTo(w * .8, m + .05, W, H); s.lineTo(-W, H); s.quadraticCurveTo(-w * .8, m + .05, -w, m + w);
    s.quadraticCurveTo(-.06, m + w * .8, -.09, m + W * .85); s.lineTo(-.09, m - W * .85); s.quadraticCurveTo(-.06, m - w * .8, -w, m - w); s.quadraticCurveTo(-w * .8, .04, -W, 0);
    const c = new THREE.ExtrudeGeometry(s, { depth: .035, bevelSize: .01, bevelThickness: .012, bevelSegments: 3, curveSegments: 8 });
    c.translate(0, 1.545, -.0175);
    return merge([g, c]);
  },
};

/* ---------- solid wood: the grain runs through the piece ---------- */
export function wood({ light, dark, scale = 1, contrast = 1, ...rest }) {
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, ...rest });
  m.onBeforeCompile = s => {
    s.uniforms.uA = { value: new THREE.Color(light) }; s.uniforms.uB = { value: new THREE.Color(dark) };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vObj; uniform vec3 uA, uB;
      float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
        return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 q = (vObj + vec3(.9, 3., .55)) * ${scale.toFixed(2)};
        float warp = n3(q * vec3(3., .7, 3.)) * .35 + n3(q * vec3(8., 1.6, 8.)) * .08;
        float rings = .5 + .5 * sin((length(q.xz) + warp) * 46.);
        float fibre = n3(q * vec3(90., 5., 90.));
        float g = clamp(smoothstep(.25, 1., rings) * .55 + fibre * .4, 0., 1.) * ${contrast.toFixed(2)};
        diffuseColor.rgb *= mix(uA, uB, g); }`);
  };
  m.customProgramCacheKey = () => 'wood' + scale + contrast;
  return m;
}

export function buildSet() {
  const geo = {};
  for (const t in make) { geo[t] = make[t](); geo[t].computeBoundingBox(); }
  const mat = {
    w: wood({ light: '#efd09a', dark: '#c08d4f', roughness: .42, clearcoat: .55, clearcoatRoughness: .28 }),
    b: wood({ light: '#3a221b', dark: '#130b0a', roughness: .36, clearcoat: .7, clearcoatRoughness: .22 }),
  };
  return { geo, mat };
}
