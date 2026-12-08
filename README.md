# Forme — Web Design Atlas

Atlas bilingv (RO/EN) de inspirație web design: **40 de stiluri**, fiecare cu demo interactiv real, imagini capturate din demo, 3 prompturi × 2 limbi pentru fiecare scop (Create Website / Complete Redesign / Design Refinement) = **120 prompturi canonice, 240 de versiuni**.
Fără bundler și fără dependențe la rulare: JavaScript vanilla (ES modules).

## Pornire (macOS, Terminal)

```bash
cd forme
node serve.mjs          # apoi deschide http://localhost:5173
```

Ai nevoie de Node 18+ (`node -v`). Dacă nu ai Node: `python3 -m http.server 5173` funcționează pentru tot, în afară de sugestiile AI opționale.
Nu deschide `index.html` direct (file://) — modulele ES cer http://.

## Verificări

```bash
node tools/validate.mjs            # validează registrul, imaginile, demo-urile, cele 240 de prompturi (trunchieri, contradicții, similaritate, echivalență RO/EN)
node tools/validate.mjs --export   # idem + scrie cele 240 de prompturi în prompts/{ro,en}/*.md și prompts/inventory.json
node tools/e2e.mjs                 # teste în browser (Playwright): 360/375/768/1280/1920, toate fluxurile, cele 40 de demo-uri
node tools/e2e.mjs --quick         # doar 375 și 1280
node tools/audit.mjs               # auditul de diferențiere (similaritate culoare/ton/aglomerare între stiluri)
```
Testele e2e cer `playwright` și Chrome (`PW_PATH`, `CHROME_PATH` dacă nu sunt la locurile implicite). Raportul rămâne în `audit/e2e-report.json`.

## Cum adaugi un stil

1. Copiază `data/styles/neo-brutalism.js` → `data/styles/<id-nou>.js` și completează câmpurile (nume, alias-uri, descrieri RO/EN, categorii, paletă de 6 culori, fonturi, DNA, blueprint, stiluri similare). Perechile sunt `[ro, en]`.
2. Adaugă `'<id-nou>'` în `ORDER` din `data/registry.js`.
3. Creează `demos/<id-nou>.html` pornind de la un demo existent (contract: secțiunile `#intro`, `#components`, `#exercise`; elemente interactive cu `data-ix="EN|RO"`; blocul `/*TOKENS*/…/*/TOKENS*/`).
4. `node tools/sync-tokens.mjs` (completează tokenii din paleta/fonturile stilului), apoi `node tools/shots.mjs --ids <id-nou>` (capturi reale + `data/images.json`).
5. `node tools/validate.mjs` — spune exact ce lipsește. Prompturile, DNA, Playground, Compare etc. apar automat.

## Servicii externe (opționale)

- **Sugestii AI în Prompt Workshop**: dezactivate implicit. Pornește serverul cu o cheie reală, păstrată doar pe server:
  `ANTHROPIC_API_KEY=... node serve.mjs` (sau `FORME_AI_KEY`; opțional `FORME_ACCESS_CODE`, `FORME_AI_URL`, `FORME_AI_MODEL`, `FORME_AI_LIMIT_PER_HOUR`). Online: vezi secțiunea Vercel. Fără cheie, interfața spune clar că funcția e oprită; nu există răspunsuri simulate.
- **Prompturi originale**: dacă ai propriile prompturi, pune-le în `data/originals.json` (`{ "<style-id>": { "<goal>": { "ro": "...", "en": "..." } } }`) — apar verbatim în zona „Prompt original". Fișierul lipsește acum (un 404 pentru el în consolă e normal).
- Fonturile sunt locale (`assets/fonts`, `node tools/fonts.mjs` le reface). Nimic nu cere internet la rulare.


## Web app (fără server)

Forme e o aplicație web instalabilă (PWA): manifest, pictograme și service worker. După prima vizită merge și offline (paginile și demo-urile deschise o dată rămân salvate).

1. `node tools/build-web.mjs` creează folderul `dist/` (doar fișierele necesare, ~14 MB). Arhiva `forme-web-app.zip` conține deja acest folder.
2. Pune-l online, fără Terminal: intră pe app.netlify.com/drop, fă-ți cont gratuit (ca site-ul să rămână permanent) și trage folderul `dist` în pagină. Primești o adresă `https://…netlify.app`. Merge la fel pe Cloudflare Pages sau GitHub Pages.
3. Actualizare: refaci `dist/` și îl tragi din nou peste același site (Netlify: Deploys → zona de drag-and-drop).

Instalare: pe Mac în Safari, File → Add to Dock; în Chrome, iconița de instalare din bara de adrese; pe iPhone, Share → Add to Home Screen.
Service worker-ul se activează doar pe https (local doar cu `?sw` în adresă), ca să nu încurce dezvoltarea.

## Web app pe Vercel (opțional, cu sugestii AI)

Proiectul e gata de Vercel: `api/ai-status.js` și `api/suggest.js` sunt funcțiile de server, `vercel.json` le configurează, `.vercelignore` lasă afară uneltele de dezvoltare. Nu e nevoie de build.

1. **Cheie Anthropic**: console.anthropic.com → adaugă credit → API Keys → Create key. Setează și o **limită lunară de cheltuieli** (Settings → Limits) — e plafonul real.
2. **GitHub**: instalează GitHub Desktop, File → Add Local Repository → alege folderul `forme` → „create a repository" → Publish repository (poate fi Private).
3. **Vercel**: vercel.com → Sign up with GitHub → Add New → Project → importă repository-ul `forme` → Framework: Other → Deploy.
4. **Variabile** (Project → Settings → Environment Variables), apoi Deployments → Redeploy:
   - `ANTHROPIC_API_KEY` = cheia ta (obligatoriu pentru AI)
   - `FORME_ACCESS_CODE` = un cod pe care îl dai doar prietenilor (recomandat; fără el, oricine are linkul poate folosi AI-ul pe banii tăi)
   - opțional: `FORME_AI_LIMIT_PER_HOUR` (implicit 30 de cereri pe oră pentru fiecare vizitator), `FORME_AI_MODEL`
5. Deschide adresa primită (`…vercel.app`) → Workshop → „Sugestii AI": introdu codul o dată; browserul îl ține minte.

Actualizări: modifici fișierele, apoi în GitHub Desktop: Commit → Push. Vercel republică singur.
Local, același lucru: `ANTHROPIC_API_KEY=… FORME_ACCESS_CODE=… node serve.mjs`.

## Note

- Demo-urile rulează în iframe cu `sandbox="allow-scripts allow-same-origin allow-forms"`; Chrome afișează un avertisment despre această combinație. E intenționat: Inspectorul de interacțiuni citește CSS-ul real din demo. Conținutul e al proiectului, nu de la terți.
- Datele tale (favorite, colecții, prompturi editate, preferințe) stau în `localStorage` (cheia `forme.v1`, cu versiune de schemă). Exportul/importul JSON validează tot.
- Căutarea după imagine e locală (culoare, luminozitate, contrast, saturație, cald/rece, aglomerare); nu recunoaște layout sau tipografie.

## Structură

`index.html`, `src/` (app, views, lib), `data/` (registru, stiluri, taxonomii, imagini, audit), `demos/` (40 mini-site-uri + `_kit`), `assets/` (imagini, fonturi, audit), `prompts/` (export), `tools/` (validare, capturi, audit, e2e, server).
