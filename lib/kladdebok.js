// Gjør vanlig Markdown om til kladdebok-elementene i designet.
//
// Skribentene skriver helt vanlig Markdown. Tre mønstre får egen form:
//
// 1. Et sitat som starter med et uthevet navn og kolon blir en samtale med KI:
//      > **Erling skrev:** Lag et blogginnlegg på maksimalt 200 ord …
//    Står det «svar» i navnet (for eksempel «Ledeteksthjelperen svarte:»),
//    vises teksten som en innlimt utskrift. Ellers vises den som
//    en ledetekst markert med tusj.
//
// 2. En overskrift som begynner med «Prøv selv» (eller «Dette kan dere teste selv»)
//    blir en avkrysningsliste, med overskriften skrevet i margen.
//
// 3. Bilder som står alene i et avsnitt blir «teipede» fotografier.
//    Tittelen i Markdown blir bildetekst: ![Beskrivelse](/bilder/foto.jpg "Bildetekst")

import { parseHTML } from "linkedom";

const PROV_SELV = /^(prøv selv|prøv det selv|dette kan (dere|du) (teste|prøve) selv|test selv)/i;

function erTomTekst(node) {
  return node && node.nodeType === 3 && !node.textContent.trim();
}

function forsteInnhold(el) {
  let n = el.firstChild;
  while (erTomTekst(n)) n = n.nextSibling;
  return n;
}

function fjernLedendeTomrom(el) {
  while (el.firstChild && (erTomTekst(el.firstChild) || el.firstChild.nodeName === "BR")) {
    el.firstChild.remove();
  }
  if (el.firstChild && el.firstChild.nodeType === 3) {
    el.firstChild.textContent = el.firstChild.textContent.replace(/^\s+/, "");
  }
}

function samtaler(document, rot) {
  for (const sitat of [...rot.querySelectorAll("blockquote")]) {
    const forste = sitat.firstElementChild;
    if (!forste || forste.tagName !== "P") continue;

    const uthevet = forsteInnhold(forste);
    if (!uthevet || uthevet.nodeType !== 1 || uthevet.tagName !== "STRONG") continue;

    let navn = uthevet.textContent.trim();
    const etter = uthevet.nextSibling;
    if (!navn.endsWith(":")) {
      // Godta også **Erling skrev**: med kolon utenfor uthevingen
      if (etter && etter.nodeType === 3 && etter.textContent.startsWith(":")) {
        etter.textContent = etter.textContent.slice(1);
        navn += ":";
      } else {
        continue;
      }
    }

    uthevet.remove();
    fjernLedendeTomrom(forste);
    if (!forste.textContent.trim() && !forste.querySelector("img")) forste.remove();

    const erSvar = /svar/i.test(navn);
    const figur = document.createElement("figure");
    figur.className = erSvar ? "samtale samtale--svar" : "samtale samtale--ledetekst";

    const marg = document.createElement("figcaption");
    marg.className = "marg-notat";
    marg.textContent = navn;

    const innhold = document.createElement("div");
    innhold.className = erSvar ? "utskrift" : "ledetekst";
    while (sitat.firstChild) innhold.appendChild(sitat.firstChild);

    if (!erSvar) {
      for (const avsnitt of innhold.querySelectorAll("p")) {
        const merke = document.createElement("mark");
        while (avsnitt.firstChild) merke.appendChild(avsnitt.firstChild);
        avsnitt.appendChild(merke);
      }
    }

    figur.append(marg, innhold);
    sitat.replaceWith(figur);
  }
}

function provSelv(document, rot) {
  for (const overskrift of [...rot.querySelectorAll("h2, h3")]) {
    const tekst = overskrift.textContent.trim().replace(/[:!.]+$/, "");
    if (!PROV_SELV.test(tekst)) continue;

    const seksjon = document.createElement("section");
    seksjon.className = "prov-selv";
    const neste = overskrift.nextElementSibling;
    overskrift.replaceWith(seksjon);
    overskrift.classList.add("marg-notat");
    seksjon.appendChild(overskrift);
    if (neste && (neste.tagName === "UL" || neste.tagName === "OL")) {
      neste.classList.add("sjekkliste");
      seksjon.appendChild(neste);
    }
  }
}

function bilder(document, rot) {
  for (const avsnitt of [...rot.querySelectorAll("p")]) {
    const barn = [...avsnitt.childNodes].filter((n) => !erTomTekst(n) && n.nodeName !== "BR");
    if (!barn.length || !barn.every((n) => n.nodeName === "IMG")) continue;

    const figurer = barn.map((bilde) => {
      const figur = document.createElement("figure");
      figur.className = "foto";
      bilde.setAttribute("loading", "lazy");
      bilde.setAttribute("decoding", "async");
      figur.appendChild(bilde);
      const tittel = bilde.getAttribute("title");
      if (tittel) {
        bilde.removeAttribute("title");
        const tekst = document.createElement("figcaption");
        tekst.textContent = tittel;
        figur.appendChild(tekst);
      }
      return figur;
    });
    avsnitt.replaceWith(...figurer);
  }
}

function tabeller(document, rot) {
  for (const tabell of [...rot.querySelectorAll("table")]) {
    const boks = document.createElement("div");
    boks.className = "tabell";
    boks.setAttribute("tabindex", "0");
    boks.setAttribute("role", "region");
    boks.setAttribute("aria-label", "Tabell");
    tabell.replaceWith(boks);
    boks.appendChild(tabell);
  }
}

export function kladdebok(html) {
  const { document } = parseHTML(`<!doctype html><html><body><div id="rot">${html ?? ""}</div></body></html>`);
  const rot = document.getElementById("rot");
  samtaler(document, rot);
  provSelv(document, rot);
  bilder(document, rot);
  tabeller(document, rot);
  return rot.innerHTML;
}
