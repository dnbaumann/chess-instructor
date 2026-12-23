import pw from 'playwright';
export const open = async (w = 1280, h = 800) => {
  const b = await pw.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on('console', m => ['error', 'warning'].includes(m.type()) && !/GPU stall|ReadPixels/.test(m.text()) && console.log('[' + m.type() + ']', m.text().slice(0, 300)));
  p.on('pageerror', e => console.log('PAGEERR', e.stack.slice(0, 600)));
  return { b, p };
};
