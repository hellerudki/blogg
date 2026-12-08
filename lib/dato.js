// Datoformater på norsk. Alle datoer tolkes i UTC, slik Eleventy leser dem fra filene.

const langtFormat = new Intl.DateTimeFormat("nb-NO", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function somDato(verdi) {
  return verdi instanceof Date ? verdi : new Date(verdi);
}

// 3. februar 2025
export function datoLang(verdi) {
  return langtFormat.format(somDato(verdi));
}

// 3.2.25 (slik man skriver datoen i margen i en kladdebok)
export function datoKort(verdi) {
  const d = somDato(verdi);
  return `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${String(d.getUTCFullYear()).slice(2)}`;
}

// 2025-02-03 (til datetime-attributter)
export function datoIso(verdi) {
  return somDato(verdi).toISOString().slice(0, 10);
}

// Skoleåret starter i august: 3. februar 2025 hører til skoleåret 2024–2025.
export function skolear(verdi) {
  const d = somDato(verdi);
  const start = d.getUTCMonth() >= 7 ? d.getUTCFullYear() : d.getUTCFullYear() - 1;
  return `${start}–${start + 1}`;
}
