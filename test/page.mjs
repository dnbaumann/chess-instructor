// Checks the built single page on its own: no network, opened over http and straight from disk.
import { open } from './shot.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';
import { resolve } from 'path';
const html = readFileSync('index.html'), s = createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(q.url === '/chess/' ? html : ''); }).listen(8124, '127.0.0.1');
let bad = 0;
const run = async url => {
  const { b, p } = await open(1100, 720), out = []; const ok = (n, c, x = '') => { console.log(c ? 'ok  ' : 'FAIL', n, x); if (!c) bad = 1; };
  p.on('request', r => { if (!/^(data|blob|file):/.test(r.url()) && !r.url().startsWith('http://127.0.0.1:8124/chess/')) out.push(r.url()); });
  await p.goto(url); await p.waitForFunction("document.getElementById('load').hidden", null, { timeout: 40000 });
  await p.fill('#say', 'e4'); await p.press('#say', 'Enter'); await p.waitForFunction("document.querySelectorAll('#moves button').length === 2", null, { timeout: 30000 }).catch(() => {});
  ok(url.slice(0, 5) + ' computer replies', await p.locator('#moves button').count() === 2, (await p.innerText('#moves')).replace(/\s+/g, ' '));
  await p.click('#c-hint'); await p.waitForFunction("/Look at|win|lesson/.test(document.getElementById('c-text').textContent)", null, { timeout: 15000 }).catch(() => {}); ok('coach answers', /Look at|win|lesson/.test(await p.innerText('#c-text')), await p.innerText('#c-text'));
  await p.waitForTimeout(800); await p.screenshot({ path: `/tmp/page-${url.slice(0, 4)}.png` });
  await p.click('#t-learn'); ok('40 openings', await p.locator('.opening').count() === 40); await p.click('.opening >> nth=0'); await p.click('#l-next'); await p.waitForTimeout(900);
  ok('lesson steps', /1\. e4/.test(await p.innerText('#l-head'))); ok('fonts inside', await p.evaluate("document.fonts.check('600 20px Alegreya') && [...document.fonts].some(f => f.status === 'loaded')")); await p.click('#t-train'); await p.click('#k-endgames'); await p.click('#k-breakthrough'); await p.click('#k-hint'); await p.waitForFunction("/b6/.test(document.getElementById('k-head').textContent)", null, { timeout: 15000 }).catch(() => {}); ok('endgame hint', /b6/.test(await p.innerText('#k-head')), await p.innerText('#k-head')); ok('nothing loaded from elsewhere', !out.length, out.join(' ')); await b.close();
};
await Promise.all([run('http://127.0.0.1:8124/chess/'), run('file://' + resolve('index.html'))]); s.close(); process.exit(bad);
