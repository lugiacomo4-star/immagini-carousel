const { chromium } = require("playwright-core");
const path = require("path");
const DIR = process.argv[2];
const words = s => s.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true });
  const page = await ctx.newPage();
  const errs = []; page.on("pageerror", e => errs.push(e.message)); page.on("console", m => m.type() === "error" && errs.push(m.text()));
  await page.goto("file://" + path.join(DIR, "prototipo/index.html"));
  await page.waitForTimeout(800);
  const seen = new Set(); let total = 0, taps = 0; const log = [];
  const read = async tag => {
    const t = await page.evaluate(() => document.body.innerText);
    let n = 0; for (const l of t.split("\n").map(s => s.trim()).filter(Boolean)) if (!seen.has(l)) { seen.add(l); n += words(l); }
    total += n; log.push([tag, n]);
  };
  const tap = async (sel, tag) => { await page.click(sel); taps++; await page.waitForTimeout(150); await read(tag); };
  await read("apertura");
  await page.screenshot({ path: "/tmp/proto-1-apertura.png" });
  for (const s of ["telefono", "prato", "foto", "auto"]) {
    await tap(`[data-spot="${s}"]`, "guardo " + s);
    if (s === "telefono") await page.screenshot({ path: "/tmp/proto-2-telefono.png" });
    await tap("#chiudi", "chiudo");
  }
  for (const [p, qs] of [["franco", [0, 1]], ["ilenia", [0]]]) {
    await tap(`[data-person="${p}"]`, "apro " + p);
    await tap("#oss", "osservo " + p);
    for (const q of qs) await tap(`[data-q="${q}"]`, `chiedo ${p} ${q}`);
    if (p === "franco") await page.screenshot({ path: "/tmp/proto-3-franco.png" });
    await tap("#chiudi", "chiudo");
  }
  // trascino la tessera "luce" sulla frase di Franco
  const chip = page.locator('[data-chip="luce"]'), target = page.locator('[data-drop="franco"]');
  await target.scrollIntoViewIfNeeded();
  const a = await chip.boundingBox(), b = await target.boundingBox();
  await page.mouse.move(a.x + 20, a.y + 10); await page.mouse.down();
  for (let i = 1; i <= 12; i++) await page.mouse.move(a.x + 20 + (b.x + 60 - a.x - 20) * i / 12, a.y + 10 + (b.y + 25 - a.y - 10) * i / 12);
  await page.mouse.up(); taps++; await page.waitForTimeout(300); await read("trascino luce su Franco");
  // tocco-tocco: noeuro su Davide
  await page.click('[data-chip="noeuro"]'); await page.waitForTimeout(100);
  await page.click('[data-drop="davide"]'); taps += 2; await page.waitForTimeout(300); await read("noeuro su Davide");
  await page.screenshot({ path: "/tmp/proto-4-crollo.png" });
  await tap("#accusa", "apro accusa");
  // primo tentativo sbagliato apposta sul movente
  await tap('[data-v="franco"]', "chi"); await tap('[data-v="luce"]', "prova"); await tap('[data-v="0"]', "perché");
  await tap("#vai", "accuso (1)");
  await page.screenshot({ path: "/tmp/proto-5-accusa.png" });
  await tap('[data-slot="perche"]', "riapro perché"); await tap('[data-v="1"]', "perché giusto");
  await tap("#vai", "accuso (2) + fine");
  await page.screenshot({ path: "/tmp/proto-6-fine.png", fullPage: true });
  console.log("parole lette:", total, "tocchi:", taps, "errori pagina:", errs.length ? errs : "nessuno");
  log.forEach(([t, n]) => n && console.log(String(n).padStart(4), t));
  await browser.close();
})();
