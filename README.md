# KI-gruppas blogg

Bloggen til KI-gruppa ved Hellerud videregående skole. Innleggene er vanlige tekstfiler (Markdown) i mappen `src/innlegg`. Hver gang noe endres, bygger GitHub nettstedet på nytt og publiserer det på GitHub Pages. Det tar et par minutter.

Designet heter «Kladdeboka»: rutepapir, rød marg, datoer skrevet for hånd, ledetekster markert med tusj og svar fra KI teipet inn som utskrifter.

## Skrive et nytt innlegg

### Med nettredaktøren (enklest)

1. Gå til [app.pagescms.org](https://app.pagescms.org) og logg inn med GitHub-kontoen din.
2. Velg dette repoet. Første gang må du installere Pages CMS-appen på GitHub og gi den tilgang til repoet.
3. Velg **Innlegg** og lag et nytt innlegg. Fyll inn tittel, dato, kategori og gjerne en ingress, og skriv teksten.
4. Er du ikke ferdig, huker du av for **Utkast**. Da blir innlegget lagret, men ikke publisert.
5. Lagre. Etter et par minutter ligger innlegget på bloggen.

Bilder lastes opp direkte i redaktøren. PDF-er til nye hefter legges inn under **Hefter**.

### Rett på github.com

1. Åpne mappen `src/innlegg` på github.com og velg **Add file → Create new file**.
2. Gi filen navnet `ÅÅÅÅ-MM-DD-kort-tittel.md`, for eksempel `2026-11-16-ki-i-norskfaget.md`. Bruk små bokstaver, tall og bindestrek, og skriv æ, ø og å som ae, o og a. Datoen i filnavnet forsvinner fra nettadressen.
3. Kopier innholdet i [`maler/nytt-innlegg.md`](maler/nytt-innlegg.md), fyll inn feltene øverst og skriv innlegget.
4. Trykk **Commit changes**. Bloggen publiseres automatisk.

### Feltene øverst i innlegget

| Felt | Hva det er |
| --- | --- |
| `title` | Tittelen. |
| `date` | Publiseringsdatoen, skrevet `2026-11-16`. |
| `forfatter` | Navnet som står i margen. Kan sløyfes. |
| `kategori` | `fra-klasserommet`, `refleksjon`, `slik-virker-ki` eller `fra-gruppa`. |
| `ingress` | En eller to setninger som vises på forsiden og når innlegget deles i Teams. Står den tom, brukes første avsnitt. |
| `lang` | Skriv `nn` hvis innlegget er på nynorsk. |
| `utkast` | Skriv `true` for å lagre uten å publisere. |

## Slik får du kladdebok-effektene

Du skriver helt vanlig Markdown. Tre ting får en egen form på bloggen.

**Samtaler med en praterobot.** Skriv et sitat (`>`) som starter med et navn i fet skrift og kolon. Navnet havner i margen.

```markdown
> **Erling skrev:**
> Lag et blogginnlegg på maksimalt 200 ord.

> **Ledeteksthjelperen svarte:**
> Hva ønsker du å fokusere på i blogginnlegget?
```

Står ordet «svar» i navnet («svarte:», «Svar:»), vises teksten som en utskrift teipet inn i boka. Ellers blir den markert med gul tusj, som en ledetekst. I nettredaktøren lager du det samme med sitatknappen og fet skrift.

**Prøv selv.** En overskrift som begynner med «Prøv selv» (eller «Dette kan dere teste selv»), fulgt av en punktliste, blir en avkrysningsliste med overskriften skrevet i margen.

```markdown
## Prøv selv

- Be en praterobot forenkle en fagtekst for elevene dine.
- Sammenlign svaret fra to ulike prateroboter.
```

**Bilder.** Et bilde som står alene i et avsnitt blir et fotografi teipet på arket. Teksten i hakeparentesen er beskrivelsen for dem som ikke ser bildet. Teksten i anførselstegn blir bildetekst.

```markdown
![Publikum i salen på Studentersamfundet](/bilder/nkul-2025-teachmeet.jpg "TeachMeet på Studentersamfundet")
```

## Husk at bloggen er offentlig

Alt som publiseres her kan leses av alle. Ikke skriv navn på elever eller annen informasjon om enkeltpersoner, og ikke legg ut interne dokumenter.

Bloggen bruker ingen informasjonskapsler, sporing eller analyseverktøy. Skriftene ligger på nettstedet selv, så besøkende blir ikke koblet til Google eller andre.

## Oppsett første gang

Dette gjøres én gang, av den som administrerer bloggen.

1. Lag et nytt repo på GitHub, for eksempel `ki-gruppa-blogg`, og last opp alle filene i denne mappen.
2. Gå til **Settings → Pages**, og velg **GitHub Actions** under **Build and deployment → Source**.
3. Gå til fanen **Actions** og vent til «Publiser bloggen» er grønn. Bloggen ligger da på `https://<brukernavn>.github.io/ki-gruppa-blogg/`.
4. Gi kollegaene tilgang under **Settings → Collaborators**. De trenger hver sin GitHub-konto.
5. Installer Pages CMS-appen på repoet via [app.pagescms.org](https://app.pagescms.org).

Får bloggen et eget domene senere, settes det opp under **Settings → Pages → Custom domain**. Adressene i bloggen tilpasser seg automatisk.

Under **Actions** kan du se hver publisering. Mangler et bilde eller en fil som et innlegg lenker til, står det som en gul advarsel der, men bloggen blir publisert likevel.

## Kjøre bloggen på egen maskin

Krever [Node.js](https://nodejs.org) 20 eller nyere.

```sh
npm install
npm start
```

Bloggen vises da på <http://localhost:8080>, og den oppdateres mens du skriver. Lokalt vises også innlegg som er merket som utkast.

## Hvor ting ligger

| Sti | Innhold |
| --- | --- |
| `src/innlegg/` | Innleggene, én Markdown-fil per innlegg. |
| `src/hefter/` | Heftene på forsiden og på `/hefter/`, med lenke til PDF-en. |
| `src/filer/` | PDF-filene. |
| `src/bilder/` | Bilder til innleggene. |
| `src/om.md` | Om oss-siden. Ingressen vises også på forsiden. |
| `src/_data/innstillinger.json` | Navnet på bloggen og teksten på omslaget. |
| `src/_data/kategorier.js` | Kategoriene og fargene på fanearkene. Nye kategorier må også legges inn i `.pages.yml`. |
| `src/_data/gamleAdresser.json` | Sender gamle lenker som `post1.html` videre til de nye adressene. |
| `src/_includes/` | Sidemalene (Nunjucks). |
| `src/css/kladdebok.css` | Hele designet: farger, skrifter og oppsett. |
| `lib/` | Hjelpefunksjoner, blant annet `kladdebok.js`, som lager samtalene, «Prøv selv» og fotografiene. |
| `.pages.yml` | Oppsettet for nettredaktøren Pages CMS. |
| `.github/workflows/publiser.yml` | Byggingen og publiseringen på GitHub Pages. |

Skriftene er Atkinson Hyperlegible Next (laget for god lesbarhet) og Kalam (håndskrift). Begge er lisensiert under SIL Open Font License; lisensene ligger i `src/fonter/`.
