// Hjelpefunksjoner for tekst: lesetid og automatisk ingress.

function rensMarkdown(tekst) {
  return String(tekst ?? "")
    .replace(/<[^>]+>/g, " ") // HTML-tagger
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // bilder
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // lenker: behold lenketeksten
    .replace(/[*_`~]+/g, "") // utheving og kode
    .replace(/\s+/g, " ")
    .trim();
}

// Omtrentlig lesetid i minutter, regnet med 200 ord i minuttet.
export function lesetid(innhold) {
  const ord = rensMarkdown(innhold).split(" ").filter((o) => /[\p{L}\p{N}]/u.test(o)).length;
  return Math.max(1, Math.round(ord / 200));
}

// Lager en ingress fra første vanlige avsnitt i et innlegg,
// for innlegg der feltet «ingress» er tomt.
export function ingress(rainput, maks = 240) {
  const avsnitt = String(rainput ?? "")
    .split(/\n\s*\n/)
    .map((a) => a.trim())
    .find((a) => a && !/^(#|>|[-*+] |\d+\.|!\[|<|```|\||---)/.test(a));
  const tekst = rensMarkdown(avsnitt);
  if (tekst.length <= maks) return tekst;
  const kuttet = tekst.slice(0, maks);
  return kuttet.slice(0, kuttet.lastIndexOf(" ")) + " …";
}
