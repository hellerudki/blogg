// Ser gjennom det ferdige nettstedet (_site) etter lenker og bilder som peker
// på filer som ikke finnes. Funn vises som advarsler i GitHub Actions,
// men stopper ikke publiseringen.

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, posix } from "node:path";

const MAPPE = "_site";
const PREFIKS = (process.env.PATH_PREFIX || "/").replace(/\/+$/, "") || "";
const iActions = Boolean(process.env.GITHUB_ACTIONS);

function htmlFiler(mappe) {
  return readdirSync(mappe, { withFileTypes: true }).flatMap((f) => {
    const sti = join(mappe, f.name);
    if (f.isDirectory()) return htmlFiler(sti);
    return f.name.endsWith(".html") ? [sti] : [];
  });
}

function finnes(urlSti) {
  let sti = decodeURIComponent(urlSti.split(/[?#]/)[0]);
  if (PREFIKS && sti.startsWith(PREFIKS + "/")) sti = sti.slice(PREFIKS.length);
  const fil = join(MAPPE, sti);
  if (existsSync(fil) && statSync(fil).isFile()) return true;
  return existsSync(join(fil, "index.html"));
}

if (!existsSync(MAPPE)) {
  console.error(`Fant ikke mappen ${MAPPE}. Kjør «npm run build» først.`);
  process.exit(1);
}

let feil = 0;
for (const fil of htmlFiler(MAPPE)) {
  const html = readFileSync(fil, "utf-8");
  const sideUrl = "/" + fil.slice(MAPPE.length + 1).replace(/\\/g, "/");
  for (const [, attr, verdi] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|#)/.test(verdi)) continue;
    const absolutt = verdi.startsWith("/") ? verdi : posix.join(posix.dirname(sideUrl), verdi);
    if (!finnes(absolutt)) {
      feil++;
      const tekst = `${sideUrl}: ${attr === "src" ? "bildet" : "lenken"} ${verdi} peker på noe som ikke finnes`;
      console.log(iActions ? `::warning title=Mangler fil::${tekst}` : `Advarsel: ${tekst}`);
    }
  }
}

console.log(feil ? `Fant ${feil} lenke(r) eller bilde(r) som mangler.` : "Alle interne lenker og bilder finnes.");
