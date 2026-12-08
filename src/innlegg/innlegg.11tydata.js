// Felles innstillinger for alle innlegg i denne mappen.
// Adressen blir /innlegg/<filnavn-uten-dato>/, for eksempel
// 2025-02-03-ki-gruppas-arbeid.md -> /innlegg/ki-gruppas-arbeid/

import { lesetid, ingress } from "../../lib/tekst.js";

export default {
  layout: "innlegg.njk",
  eleventyComputed: {
    permalink: (data) => `/innlegg/${data.page.fileSlug}/`,
    summary: (data) => data.ingress || ingress(data.page.rawInput),
    lesetidMin: (data) => lesetid(data.page.rawInput),
  },
};
