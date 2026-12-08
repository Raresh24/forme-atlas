# Noir Cinematic — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Noir Cinematic”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Landing page, Blog, Magazin. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Ecran lat cu benzi negre, lumină dramatică și subtitrări. Fiecare secțiune e o scenă cu timp propriu.
Trăsături definitorii: letterbox, contrast dramatic, subtitrări, scene, bandă de film, roșu semnal.
Atmosferă cromatică: Întunecat. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Fotografii dramatice alb-negru cu un singur punct de lumină; benzi de film ca navigare.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Bebas Neue (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Courier Prime (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scară: bază 17px, raport 1.414 → h1 68px (fluid, cu clamp()), h2 48.1px, h3 34px, h4 24px, text 17px, small 12px. Bebas Neue la 56–140px cu spațiere largă, Courier Prime 18px pentru subtitrări și text.
Paletă (HEX): Fundal #0A0A0B · Suprafață #141416 · Text #ECE7DD · Accent #C1121F · Accent 2 #8D99AE · Text secundar #A09A8E.
Contrast: text pe fundal 16.1:1; text pe suprafață 14.9:1; accent pe fundal 3.2:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Negru, alb-os, roșu semnal pentru accente rare și gri-oțel pentru text secundar.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 0; bordură 1px solid rgba(236,231,221,.14); umbră 0 0 120px rgba(0,0,0,.8) inset.
Textură: Vignetă, grăunte de film 6%, benzi negre 12vh sus și jos.
Componente de bază: Letterbox frame, Subtitle line, Scene index, Film strip, Timecode.
Tokeni CSS: --bg: #0A0A0B; --surface: #141416; --text: #ECE7DD; --accent: #C1121F; --accent-2: #8D99AE; --muted: #A09A8E.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Un cadru 21:9 cu titlul în treimea inferioară ca subtitrare, un timecode în colț și o bandă de film cu scene dedesubt.
Navigare: Bandă de film cu scene numerotate; săgeți ca „timeline”; pe telefon, scene pe verticală și un timecode lipit sus.
Grilă: Cadre 21:9 centrate; titluri în terțimea inferioară (regula treimilor).
Aranjare: Împărțit.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Tranziții lente (700ms), fade-uri prin negru, tăieturi rapide la schimbarea scenei; subtitrări care apar rând cu rând.
Interacțiuni caracteristice: Cursor de timeline care schimbă scena; subtitrări activabile; bandă de film cu miniaturi; mod „cinema” cu bare mai late.
Tokeni de mișcare: durată implicită 700ms, easing cubic-bezier(.4,0,.2,1).
Stări: hover: cadrul se luminează; active: tăietură rapidă de 120ms; focus: contur roșu
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: cadru 21:9 + bandă. Tabletă: cadru 16:9. Telefon: cadru 4:5 cu benzi mai subțiri, scene derulabile pe orizontală.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Culori vii, colțuri rotunjite, carduri cu umbre, text mic gri pe negru, mai mult de un punct roșu pe ecran.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Cursor de timeline care schimbă scena; subtitrări activabile; bandă de film cu miniaturi; mod „cinema” cu bare mai late. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
