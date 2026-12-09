// Uso: node tools/impacchetta-prototipo.js → prototipo/il-lettore-prova.html
// Un file solo, con le immagini dentro: si carica così com'è su claude.ai per farlo provare.
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), P = path.join(ROOT, "prototipo");
let html = fs.readFileSync(path.join(P, "index.html"), "utf8");
const dataUri = rel => {
  const f = path.join(P, rel), ext = path.extname(f).slice(1).replace("jpg", "jpeg");
  return `"data:image/${ext};base64,${fs.readFileSync(f).toString("base64")}"`;
};
const base = html.match(/const IMG = "([^"]+)";/)[1];
html = html.replace(/IMG \+ "([^"]+)"/g, (_, f) => dataUri(base + f));
html = html.replace(/"(\.\.\/img\/[^"]+\.(?:webp|png|jpe?g))"/g, (_, f) => dataUri(f));
const out = path.join(P, "il-lettore-prova.html");
fs.writeFileSync(out, html);
console.log(`${path.relative(ROOT, out)}: ${(html.length / 1024).toFixed(0)} KB, immagini esterne rimaste: ${(html.match(/\.\.\/img\/[^"]+\.(webp|png|jpe?g)/g) || []).length}`);
