// Oppsett for Eleventy, som bygger bloggen fra Markdown-filene i src/.
// Du trenger normalt ikke endre noe her for å skrive nye innlegg.

import { HtmlBasePlugin } from "@11ty/eleventy";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";

import { datoLang, datoKort, datoIso, skolear } from "./lib/dato.js";
import { lesetid, ingress } from "./lib/tekst.js";
import { kladdebok } from "./lib/kladdebok.js";
import site from "./src/_data/site.js";
import kategorier from "./src/_data/kategorier.js";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Innlegg merket «utkast: true» vises når du kjører bloggen lokalt (npm start),
  // men blir ikke publisert.
  eleventyConfig.addPreprocessor("utkast", "md", (data) => {
    if (data.utkast && process.env.ELEVENTY_RUN_MODE === "build") {
      return false;
    }
  });

  eleventyConfig.addPassthroughCopy({
    "src/css": "css",
    "src/fonter": "fonter",
    "src/bilder": "bilder",
    "src/filer": "filer",
    "src/favicon.svg": "favicon.svg",
    "src/delingsbilde.png": "delingsbilde.png",
  });

  // Markdown: rå HTML er lov, men ingen «smarte» anførselstegn,
  // slik at «norske» sitattegn blir stående som de er skrevet.
  eleventyConfig.amendLibrary("md", (md) => {
    md.set({ html: true, linkify: true, typographer: false, breaks: false });
  });

  // Samlinger
  const nyesteForst = (a, b) => b.date - a.date || b.inputPath.localeCompare(a.inputPath);

  eleventyConfig.addCollection("innlegg", (api) =>
    api.getFilteredByGlob("src/innlegg/*.md").sort(nyesteForst)
  );

  eleventyConfig.addCollection("hefter", (api) =>
    api
      .getFilteredByGlob("src/hefter/*.md")
      .sort((a, b) => (a.data.rekkefolge ?? 99) - (b.data.rekkefolge ?? 99) || nyesteForst(a, b))
  );

  eleventyConfig.addCollection("omOss", (api) => api.getFilteredByGlob("src/om.md"));

  // Filtre som brukes i malene
  eleventyConfig.addFilter("datoLang", datoLang);
  eleventyConfig.addFilter("datoKort", datoKort);
  eleventyConfig.addFilter("datoIso", datoIso);
  eleventyConfig.addFilter("lesetid", lesetid);
  eleventyConfig.addFilter("ingress", ingress);
  eleventyConfig.addFilter("kladdebok", kladdebok);

  eleventyConfig.addFilter("kategori", (slug) => {
    return kategorier.find((k) => k.slug === slug) ?? { slug, navn: "Uten kategori", farge: "#FFFFFF" };
  });

  eleventyConfig.addFilter("iKategori", (innlegg, slug) =>
    slug && slug !== "alle" ? innlegg.filter((p) => p.data.kategori === slug) : innlegg
  );

  // Grupperer innlegg etter skoleår (august–juli), nyeste skoleår først.
  eleventyConfig.addFilter("grupperSkolear", (innlegg) => {
    const grupper = [];
    for (const p of innlegg) {
      const navn = skolear(p.date);
      let gruppe = grupper.find((g) => g.navn === navn);
      if (!gruppe) {
        gruppe = { navn, innlegg: [] };
        grupper.push(gruppe);
      }
      gruppe.innlegg.push(p);
    }
    return grupper;
  });

  // RSS/Atom-feed på /feed.xml
  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "innlegg", limit: 30, sort: "descending" },
    metadata: {
      language: "nb",
      title: site.tittel,
      subtitle: site.beskrivelse,
      base: site.url + "/",
      author: { name: "KI-gruppa, Hellerud videregående skole" },
    },
  });
}

export const config = {
  dir: {
    input: "src",
    includes: "_includes",
    data: "_data",
    output: "_site",
  },
  // GitHub Pages legger nettstedet under /<repo-navn>/. Adressen settes automatisk
  // i publiseringsoppsettet (.github/workflows/publiser.yml).
  pathPrefix: process.env.PATH_PREFIX || "/",
  // Innlegg i Markdown behandles bare som Markdown, så krøllparenteser
  // i tekst om ledetekster aldri kan ødelegge byggingen.
  markdownTemplateEngine: false,
  htmlTemplateEngine: "njk",
  templateFormats: ["md", "njk"],
};
