# Risograph Duotone — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Risograph Duotone”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Blog, Educație, Magazin, Landing page. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Două cerneluri care se suprapun pe hârtie, cu decalaje de tipar și grăunte. Aspectul unui zine tipărit cu mâna.
Trăsături definitorii: duotone, suprapunere multiply, decalaj de tipar, grăunte, hârtie.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Fotografii convertite în duotone cu tramă și grăunte; ilustrații în două cerneluri.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Archivo Black (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Courier Prime (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scară: bază 17px, raport 1.414 → h1 68px (fluid, cu clamp()), h2 48.1px, h3 34px, h4 24px, text 17px, small 12px. Archivo Black pentru titluri la 56–120px, Courier Prime 16px pentru text; titluri uneori suprapuse în ambele cerneluri.
Paletă (HEX): Fundal #F4EEE2 · Suprafață #FBF7EE · Text #1F2A7A · Accent #FF48B0 · Accent 2 #0078BF · Text secundar #5B5F8F.
Contrast: text pe fundal 10.9:1; text pe suprafață 11.8:1; accent pe fundal 2.7:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Hârtie crem, albastru-cerneală și roz fluorescent; suprapunerea lor creează o a treia nuanță violet.
Spațiere: unitate 8px (multipli); densitate: medie.
Forme și borduri: rază 0; bordură 2px solid #1F2A7A; umbră 3px 3px 0 #FF48B0.
Textură: mix-blend-mode: multiply pe cerneluri, grăunte SVG (feTurbulence) pe hârtie, decalaj de 2–3px între straturi.
Componente de bază: Ink block, Overprint photo, Stamp, Label tag, Registration marks.
Tokeni CSS: --bg: #F4EEE2; --surface: #FBF7EE; --text: #1F2A7A; --accent: #FF48B0; --accent-2: #0078BF; --muted: #5B5F8F.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Un afiș cu două blocuri de culoare suprapuse, o fotografie duotone, titlu uriaș și semne de registru în colțuri.
Navigare: Etichete de hârtie rotunde sau dreptunghiulare ca linkuri; pe telefon, listă de etichete într-o coloană.
Grilă: Afiș pe 6 coloane cu blocuri de culoare care se suprapun.
Aranjare: Editorial.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Straturi care alunecă 260ms până la înregistrare; fără animații continue.
Interacțiuni caracteristice: Selector de perechi de cerneluri (albastru/roz, verde/portocaliu); slider de decalaj; fotografie care se retipărește la hover.
Tokeni de mișcare: durată implicită 260ms, easing cubic-bezier(.3,.7,.2,1).
Stări: hover: straturile se suprapun mai exact (decalaj → 0); active: culoarea se inversează în cealaltă cerneală
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: afiș pe două jumătăți. Tabletă: blocuri stivuite. Telefon: o coloană, decalajul scade la 1px pentru lizibilitate.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Mai mult de două cerneluri, gradiente netede, umbre blur, fotografii color, text lung la decalaj mare.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Selector de perechi de cerneluri (albastru/roz, verde/portocaliu); slider de decalaj; fotografie care se retipărește la hover. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
