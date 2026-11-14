const { chromium } = require('/home/shadowfreak/.npm/_npx/e41f203b7505f1fb/node_modules/playwright-core');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const out = {};
  for (const w of [320, 375, 1440]) {
    const p = await b.newPage({ viewport: { width: w, height: 800 }, hasTouch: w < 1000 });
    await p.goto('http://127.0.0.1:4173/#/'); await p.waitForTimeout(400);
    const info = await p.evaluate(() => { const f = document.querySelector('[class*="chk"]'); const btns = [...document.querySelectorAll('button[aria-pressed]')].filter(x => /^(chakra|plot) \d/i.test(x.getAttribute('aria-label') || '')); return { n: btns.length, labels: btns.slice(0, 3).map(x => x.getAttribute('aria-label')), sel: btns.filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.getAttribute('aria-label')) }; });
    const res = { n: info.n, inicial: info.sel, ejemplo: info.labels[0], fallos: [] };
    for (let i = 0; i < info.n; i++) {
      // punto: centro de la cara superior segun elementFromPoint sobre el propio boton
      const r = await p.evaluate((i) => { const btns = [...document.querySelectorAll('button[aria-pressed]')].filter(x => /^(chakra|plot) \d/i.test(x.getAttribute('aria-label') || '')); const el = btns[i]; el.scrollIntoView({ block: 'center' }); const bb = el.getBoundingClientRect(); const cx = bb.left + bb.width / 2, cy = bb.top + bb.height / 2; const hit = document.elementFromPoint(cx, cy); const hb = hit && hit.closest('button'); return { cx, cy, w: Math.round(bb.width), h: Math.round(bb.height), label: el.getAttribute('aria-label'), hit: hb ? hb.getAttribute('aria-label') : (hit && hit.tagName) }; }, i);
      await p.mouse.click(r.cx, r.cy); await p.waitForTimeout(60);
      const sel = await p.evaluate(() => [...document.querySelectorAll('button[aria-pressed="true"]')].filter(x => /^(chakra|plot) \d/i.test(x.getAttribute('aria-label') || '')).map(x => x.getAttribute('aria-label')));
      const det = await p.evaluate(() => (document.querySelector('main h2, main h3') || {}).textContent);
      if (sel.length !== 1 || sel[0] !== r.label || r.w < 44 || r.h < 44) res.fallos.push({ i, label: r.label.slice(0, 22), hit: (r.hit || '').slice(0, 22), sel: sel.map(s => s.slice(0, 22)), w: r.w, h: r.h });
    }
    // teclado
    await p.goto('http://127.0.0.1:4173/#/comparar'); await p.goto('http://127.0.0.1:4173/#/'); await p.waitForTimeout(300);
    const orden = [];
    for (let k = 0; k < 30; k++) { await p.keyboard.press('Tab'); const a = await p.evaluate(() => { const e = document.activeElement; return (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 12); }); orden.push(a); }
    res.tab = orden.join(' > ');
    await p.screenshot({ path: `${process.argv[2]}/3d-${w}.png`, fullPage: true });
    out[w] = res; await p.close();
  }
  await b.close(); console.log(JSON.stringify(out, null, 1));
})().catch(e => { console.error('ERR', e.message.slice(0, 500)); process.exit(1); });
