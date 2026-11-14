// uso: node shot.cjs <dirSalida> <ruta,ruta> <ancho,ancho> [idiomas]
const { chromium } = require('/home/shadowfreak/.npm/_npx/e41f203b7505f1fb/node_modules/playwright-core');
const [dir, rutas, anchos, langs = 'ES,EN'] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const bad = []; let ok = 0;
  for (const w of anchos.split(',').map(Number)) {
    const p = await b.newPage({ viewport: { width: w, height: w > 1000 ? 900 : 740 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 120))); p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 120)));
    for (const r of rutas.split(',')) {
      await p.goto('http://127.0.0.1:4173/#' + r); await p.waitForTimeout(350);
      for (const lang of langs.split(',')) {
        await p.locator('button:visible', { hasText: new RegExp('^' + lang + '$') }).first().click(); await p.waitForTimeout(150);
        const m = await p.evaluate(() => {
          const cs = e => getComputedStyle(e), cw = document.documentElement.clientWidth;
          const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && cs(e).visibility !== 'hidden'; };
          const all = [...document.querySelectorAll('body *')].filter(vis);
          const wide = all.filter(e => e.getBoundingClientRect().right > cw + 1 && !e.closest('.sr-only') && !e.closest('.overflow-x-auto') && !e.closest('[data-3d]')).slice(0, 4).map(e => e.tagName + ':' + (e.textContent || '').trim().slice(0, 18) + ':' + Math.round(e.getBoundingClientRect().right));
          const small = [...new Set(all.filter(e => !e.closest('.sr-only') && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(cs(e).fontSize) < 16).map(e => e.tagName + ':' + e.textContent.trim().slice(0, 14) + ':' + cs(e).fontSize))].slice(0, 5);
          const clip = all.filter(e => e.children.length === 0 && e.textContent.trim() && e.scrollWidth > e.clientWidth + 2 && cs(e).overflow !== 'visible' && !e.closest('.sr-only') && !e.classList.contains('sr-only')).slice(0, 4).map(e => e.textContent.trim().slice(0, 18) + ':' + e.scrollWidth + '/' + e.clientWidth);
          const tap = [...document.querySelectorAll('a,button,summary,input')].filter(vis).filter(e => !e.closest('.sr-only')).map(e => { const r = e.getBoundingClientRect(); return [(e.getAttribute('aria-label') || e.textContent || e.type).trim().slice(0, 16), Math.round(r.width), Math.round(r.height)]; }).filter(x => (x[1] < 44 || x[2] < 44) && x[1] > 1).slice(0, 5);
          const hs = [...document.querySelectorAll('main h1,main h2,main h3,main h4')].filter(vis).map(e => +e.tagName[1]); let jump = false; for (let i = 1; i < hs.length; i++) if (hs[i] - hs[i - 1] > 1) jump = true;
          const raw = [...document.querySelector('main').innerText.matchAll(/\b[a-z]{2,}\.[a-zA-Z_][a-zA-Z_.0-9]*\b/g)].map(x => x[0]).slice(0, 4);
          return { sw: document.documentElement.scrollWidth, cw, wide, small, clip, tap, h1: hs.filter(x => x === 1).length, jump, raw, alto: document.documentElement.scrollHeight };
        });
        const fail = m.sw > m.cw || m.wide.length || m.small.length || m.clip.length || m.tap.length || m.h1 !== 1 || m.jump || m.raw.length || errs.length;
        if (fail) bad.push({ w, r, lang, ...m, errs: errs.splice(0) }); else ok++;
        await p.screenshot({ path: `${dir}/s${r.replace(/\//g, '_') || '_'}-${w}-${lang}.png`, fullPage: true });
      }
    }
    await p.close();
  }
  await b.close(); console.log(JSON.stringify({ ok, bad }, null, 1));
})().catch(e => { console.error('ERR', e.message.slice(0, 500)); process.exit(1); });
