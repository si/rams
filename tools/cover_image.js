#!/usr/bin/env node
// Match cover art: diagonal split in each club's spot colour, crests in white
// circles, score in the middle, club names underneath in Alfa Slab One,
// competition and date along the top, SuperRams.com watermark bottom right.
// --mascot adds a transparent PNG (e.g. tools/mascots/super-rammy-disappointed.png)
// in the middle between the two teams; the names move outwards to make room.
//
// Usage: node tools/cover_image.js <out.jpg|png> "<Home team>" "<Away team>" "<score>" --date YYYY-MM-DD
//          [--competition "EFL Championship"]
//          [--mascot tools/mascots/<file>.png]
//          [--home-colour "#hex"] [--away-colour "#hex"] [--font path/to/font.woff2]
// e.g.   node tools/cover_image.js hero.jpg "Southampton" "Derby County" "2 - 0" --date 2026-11-21
//
// Crests: tools/crests/<team-slug>.svg if present, else <team-slug>.png.
// Colours: tools/club_colours.json, overridable with the flags above.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dataUri = f => {
  const mime = f.endsWith('.svg') ? 'image/svg+xml' : f.endsWith('.woff2') ? 'font/woff2' : 'image/png';
  return `data:${mime};base64,${fs.readFileSync(f).toString('base64')}`;
};
const crest = team => {
  for (const ext of ['svg', 'png']) {
    const f = path.join(DIR, 'crests', `${slug(team)}.${ext}`);
    if (fs.existsSync(f)) return dataUri(f);
  }
  throw new Error(`No crest for ${team} in tools/crests/`);
};

const args = process.argv.slice(2);
const flag = n => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1]; };
const homeColour = flag('--home-colour'), awayColour = flag('--away-colour');
const competition = flag('--competition') || 'EFL Championship';
const date = flag('--date');
const mascot = flag('--mascot');
const fontFile = flag('--font') || path.join(DIR, 'fonts', 'alfa-slab-one.woff2');
const [out, home, away, score] = args;
if (!score || !/^\d{4}-\d{2}-\d{2}$/.test(date || '')) {
  console.error('Usage: node tools/cover_image.js out.jpg "Home" "Away" "2 - 0" --date YYYY-MM-DD'); process.exit(1);
}
// "Sat 21 Nov 2026"
const d = new Date(date + 'T12:00:00Z');
const prettyDate = `${'Sun Mon Tue Wed Thu Fri Sat'.split(' ')[d.getUTCDay()]} ${d.getUTCDate()} ` +
  `${'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

const colours = JSON.parse(fs.readFileSync(path.join(DIR, 'club_colours.json')));
const colour = (team, override) => {
  const c = override || colours[team];
  if (!c) throw new Error(`No colour for ${team}: add it to tools/club_colours.json or pass a flag`);
  return c;
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// With a mascot in the middle, names get narrower columns pushed outwards
const NAME_W = mascot ? 620 : 720;
const side = (team, x, nameX) => `
  <div class="badge" style="left:${x - 128}px"><img src="${crest(team)}"></div>
  <div class="name" style="left:${nameX - NAME_W / 2}px"><span>${esc(team)}</span></div>`;

const html = `<!doctype html><html><head><style>
@font-face { font-family: CoverFont; src: url(${dataUri(fontFile)}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1920px; height: 1080px; position: relative; overflow: hidden;
       background: ${colour(away, awayColour)}; font-family: CoverFont; color: #fff; }
.home { position: absolute; inset: 0; background: ${colour(home, homeColour)};
        clip-path: polygon(0 0, 1110px 0, 790px 1080px, 0 1080px); }
.badge { position: absolute; top: 257px; width: 256px; height: 256px; border-radius: 50%;
         background: #fff; display: flex; align-items: center; justify-content: center; }
.badge img { width: 72%; height: 72%; object-fit: contain; }
.score { position: absolute; left: 660px; width: 600px; top: 385px; transform: translateY(-50%);
         text-align: center; font-size: 150px; letter-spacing: 6px;
         -webkit-text-stroke: 10px #000; paint-order: stroke fill; }
.name { position: absolute; width: ${NAME_W}px; top: 700px; transform: translateY(-50%);
        text-align: center; font-size: 128px; line-height: 132px; text-transform: uppercase;
        -webkit-text-stroke: 8px #000; paint-order: stroke fill; }
.name span { display: inline-block; }
.top { position: absolute; left: 0; right: 0; top: 70px; text-align: center;
       font-size: 48px; letter-spacing: 2px; -webkit-text-stroke: 6px #000; paint-order: stroke fill; }
.mascot { position: absolute; left: 960px; bottom: 20px; height: 520px; transform: translateX(-50%);
          filter: drop-shadow(0 8px 10px rgba(0,0,0,0.35)); }
.mark { position: absolute; right: 48px; bottom: 36px; text-align: right;
        font-size: 40px; letter-spacing: 8px; text-transform: uppercase; color: rgba(255,255,255,0.6); }
</style></head><body>
<div class="home"></div>
${side(home, 533, mascot ? 400 : 533)}${side(away, 1385, mascot ? 1500 : 1385)}
${mascot ? `<img class="mascot" src="${dataUri(mascot)}">` : ''}
<div class="top">${esc(competition)} ${prettyDate}</div>
<div class="score">${esc(score)}</div>
<div class="mark">SuperRams.com</div>
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  // Shrink any name that still overflows its 720px column
  const dbg = await page.evaluate(() => [...document.querySelectorAll('.name')].map(el => {
    let s = 128;
    const span = el.firstElementChild;
    while ((span.offsetWidth > el.clientWidth || el.offsetHeight > 280) && s > 48) {
      s -= 4; el.style.fontSize = s + 'px'; el.style.lineHeight = (s + 4) + 'px';
    }
    const a = span.getBoundingClientRect(), b = el.getBoundingClientRect();
    return [el.textContent, s, a.left, a.right, b.left, b.right].join(' ');
  }));
  if (process.env.COVER_DEBUG) console.log(dbg);
  const type = out.endsWith('.png') ? 'png' : 'jpeg';
  await page.screenshot({ path: out, type, ...(type === 'jpeg' ? { quality: 92 } : {}) });
  await browser.close();
  console.log(`${out}: ${home} ${score} ${away}`);
})();
