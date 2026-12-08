# Terminal / TUI — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Terminal / TUI”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, SaaS, Dashboard, Blog, Joc în browser. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Interfață de terminal: text monospațiat, panouri cu cadre ASCII și comenzi. Totul se face din tastatură.
Trăsături definitorii: monospațiat, cadre ASCII, comenzi, cursor blocat, verde fosfor, tastatură.
Atmosferă cromatică: Monocrom / neutru. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Fără fotografii: ASCII art, tabele, grafice cu bare din caractere.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — VT323 (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace; text — IBM Plex Mono (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scară: bază 15px, raport 1.2 → h1 31.1px (fluid, cu clamp()), h2 25.9px, h3 21.6px, h4 18px, text 15px, small 12.5px. IBM Plex Mono 15px pentru tot textul, VT323 pentru titluri mari; line-height 1.5; fără altă familie de fonturi.
Paletă (HEX): Fundal #0C0F0A · Suprafață #141A10 · Text #CFE8C0 · Accent #7CFF6B · Accent 2 #FFB000 · Text secundar #86A07A.
Contrast: text pe fundal 14.7:1; text pe suprafață 13.5:1; accent pe fundal 15:1.
Negru verzui, text verde-pal, accent verde fosfor și chihlimbar pentru avertismente; fără alte culori.
Spațiere: unitate 8px (multipli); densitate: foarte densă.
Forme și borduri: rază 0; bordură 1px solid #3A5A2E; umbră none.
Textură: Linii de scanare 4%, strălucire fosfor pe text, cadre cu caractere box-drawing.
Componente de bază: Prompt, Pane, Status line, Command palette, ASCII table.
Tokeni CSS: --bg: #0C0F0A; --surface: #141A10; --text: #CFE8C0; --accent: #7CFF6B; --accent-2: #FFB000; --muted: #86A07A.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Două panouri cu cadre ASCII: stânga o listă de fișiere/proiecte, dreapta un terminal cu prompt activ; o linie de stare jos.
Navigare: Comenzi (help, ls, cd, open) și scurtături de tastatură; un meniu ascuns se deschide cu „?”; pe telefon, butoane-comandă rapide.
Grilă: Grilă de caractere (ch): panouri de 40–80ch, linie de 1.5.
Aranjare: Grilă.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Fără tranziții; cursor intermitent la 1s; text care apare rând cu rând.
Interacțiuni caracteristice: Terminal funcțional: help, ls, open, theme, clear, whoami; istoric cu săgeți; autocompletare cu Tab; teme de culoare.
Tokeni de mișcare: durată implicită 0ms, easing steps(1, end).
Stări: focus: cursor bloc intermitent; hover: inversare culori; comenzile răspund imediat
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: două panouri. Tabletă: panourile se stivuiesc. Telefon: un singur panou, bară de comenzi rapide și tastatură virtuală de sistem.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Colțuri rotunjite, umbre, fonturi proporționale, imagini rastru, gradient, animații de tip „fade”.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Terminal funcțional: help, ls, open, theme, clear, whoami; istoric cu săgeți; autocompletare cu Tab; teme de culoare. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
