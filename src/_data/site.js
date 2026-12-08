// Felles opplysninger om nettstedet. Tekstene redigeres i innstillinger.json
// (også fra Pages CMS). Adressen settes automatisk når GitHub publiserer siden.

import { readFileSync } from "node:fs";

const innstillinger = JSON.parse(
  readFileSync(new URL("./innstillinger.json", import.meta.url), "utf-8")
);

export default {
  ...innstillinger,
  // For eksempel https://erlingmi.github.io (uten /repo-navn, det legges til automatisk)
  url: (process.env.SITE_URL || "http://localhost:8080").replace(/\/$/, ""),
  lang: "nb",
  // Brukes for å tvinge nettleseren til å hente ny CSS etter en endring
  versjon: Date.now().toString(36),
  redigering: "https://app.pagescms.org",
};
