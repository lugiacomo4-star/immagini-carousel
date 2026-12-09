// Gioca un caso come un giocatore che va dritto alla soluzione e conta le parole lette.
// Uso: node gioca.js <cartella-gioco> <id-caso> [altri id]
const { chromium } = require("playwright-core");
const path = require("path"), fs = require("fs");
const DIR = process.argv[2], IDS = process.argv.slice(3);
const words = s => s.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
  const src = fs.readFileSync(path.join(DIR, "cases.js"), "utf8"); const w = {}; new Function("window", src)(w);
  for (const id of IDS) {
    const c = w.CASES.find(c => c.id === id), idx = w.CASES.indexOf(c);
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto("file://" + path.join(DIR, "index.html") + "#it");
    const seenLines = new Set(); let total = 0, taps = 0; const log = [];
    const read = async (tag) => {
      const t = await page.locator("#app").innerText();
      let n = 0;
      for (const l of t.split("\n").map(s => s.trim()).filter(Boolean)) if (!seenLines.has(l)) { seenLines.add(l); n += words(l); }
      total += n; log.push([tag, n]);
    };
    const tap = async (sel, tag) => { await page.click(sel); taps++; await read(tag); };
    await read("home (regole + caso del giorno)");
    await page.evaluate(i => start(i, false), idx); taps++; await read("apertura caso + intro");
    // Dettagli: prima quelli che sbloccano domande sul colpevole, poi gli altri in ordine
    const reqs = new Set(c.suspects.flatMap(s => s.questions.flatMap(q => q.req || [])).filter(r => !r.startsWith("t_")));
    const order = [...c.details.map(d => d.id).filter(d => reqs.has(d)), ...c.details.map(d => d.id).filter(d => !reqs.has(d))].slice(0, 4);
    for (const d of order) await tap(`[data-detail="${d}"]`, "dettaglio " + d);
    await tap('[data-tab="sospetti"]', "scheda sospettati");
    for (const s of c.suspects) await tap(`[data-read="${s.id}"]`, "osserva " + s.id);
    // Domande: quelle nelle contraddizioni e nella chiave per prime
    const want = new Set([...c.key, ...c.contradictions.flatMap(x => [x.a, x.b])]);
    let asked = 0;
    for (let round = 0; round < 3 && asked < 5; round++) {
      for (const s of c.suspects) for (const q of s.questions) {
        if (asked >= 5) break;
        const b = page.locator(`[data-ask="${q.id}"]`);
        if (want.has(q.id) && await b.count() && await b.isEnabled()) { await b.click(); taps++; asked++; await read("domanda " + q.id); }
      }
    }
    await tap("#bluff", "bluff");
    await tap('[data-tab="taccuino"]', "taccuino");
    for (const x of c.contradictions) {
      const a = page.locator(`[data-note="${x.a}"]`), b = page.locator(`[data-note="${x.b}"]`);
      if (await a.count() && await b.count() && await page.locator("#confront").count()) {
        await a.click(); await b.click(); taps += 2;
        if (await page.locator("#confront").isEnabled()) await tap("#confront", "confronto " + x.id);
      }
    }
    await page.screenshot({ path: `/tmp/lettore-${id}-taccuino.png`, fullPage: true });
    await tap('[data-tab="accusa"]', "scheda accusa");
    await tap(`[data-who="${c.culprit}"]`, "scelgo colpevole");
    const ev = c.key.find(k => true);
    const evb = page.locator(`[data-ev]`).filter({ has: page.locator("xpath=.") });
    const keys = c.key; let picked = false;
    for (const k of keys) { const l = page.locator(`[data-ev="${k}"]`); if (await l.count()) { await l.click(); taps++; picked = true; break; } }
    await tap(`[data-mo="${c.motive.correct}"]`, "movente");
    await tap("#accuse", "risultato + soluzione");
    const stars = await page.locator(".big-stars").innerText();
    await page.screenshot({ path: `/tmp/lettore-${id}-fine.png`, fullPage: true });
    const h = await page.evaluate(() => document.body.scrollHeight);
    console.log(`\n=== ${c.title} (${id}) ===  parole lette: ${total}  tocchi: ${taps}  prova trovata: ${picked}  stelle: ${stars.replace(/\s/g, "")}`);
    log.forEach(([t, n]) => console.log(`  ${String(n).padStart(4)}  ${t}`));
    await ctx.close();
  }
  await browser.close();
})();
