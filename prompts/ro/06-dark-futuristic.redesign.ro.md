# Dark Futuristic — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Dark Futuristic”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Dashboard, Joc în browser, SaaS, Landing page. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Interfață de comandă: panouri unghiulare, telemetrie și semnale neon pe negru adânc. Se simte ca un centru de control.
Trăsături definitorii: HUD, colțuri tăiate, telemetrie, monospațiat, neon, scanare.
Atmosferă cromatică: Neon. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Grafice vectoriale: radare, grile, hărți de căldură; nicio fotografie, doar scheme și semnale.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Chakra Petch (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — JetBrains Mono (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scară: bază 15px, raport 1.25 → h1 36.6px (fluid, cu clamp()), h2 29.3px, h3 23.4px, h4 18.8px, text 15px, small 12px. Chakra Petch pentru titluri tehnice în majuscule, JetBrains Mono 13–15px pentru valori; cifre tabulare peste tot.
Paletă (HEX): Fundal #04070A · Suprafață #0B1318 · Text #D6FFF5 · Accent #00F0B5 · Accent 2 #FF3B6B · Text secundar #7FA6A0.
Contrast: text pe fundal 18.7:1; text pe suprafață 17.4:1; accent pe fundal 13.6:1.
Negru adânc, verde-menta neon pentru starea normală, roșu-roz pentru alerte; text verde-alb luminos.
Spațiere: unitate 6px (multipli); densitate: foarte densă.
Forme și borduri: rază 0; bordură 1px solid rgba(0,240,181,.45); umbră 0 0 24px rgba(0,240,181,.18).
Textură: Linii de scanare 3% și grilă punctată; colțuri tăiate cu clip-path.
Componente de bază: HUD panel, Radar, Readout, Console input, Status LED.
Tokeni CSS: --bg: #04070A; --surface: #0B1318; --text: #D6FFF5; --accent: #00F0B5; --accent-2: #FF3B6B; --muted: #7FA6A0.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Un radar mare în centru încadrat de patru panouri de telemetrie și o consolă de comenzi jos; fiecare panou are colțuri-paranteze.
Navigare: Bară de stare sus cu ceas și coduri; navigarea principală e un rail vertical de iconițe + etichete scurte; pe telefon devine tab-bar jos.
Grilă: Panouri modulare pe 12 coloane, goluri de 12px, rame cu colțuri.
Aranjare: Grilă.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Mișcare în trepte (steps) și pulsații de 1.2s; scanarea radarului în 4s; fără ease fluid, pentru senzația de ecran tehnic.
Interacțiuni caracteristice: Radar cu ținte care se pot selecta; consolă cu comenzi reale (scan, ping, lock); comutatoare de strat; cifre care se actualizează live.
Tokeni de mișcare: durată implicită 180ms, easing steps(6, end).
Stări: hover: cadrul se aprinde și apare un reticul; active: flash scurt de 80ms
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: radar + patru panouri. Tabletă: radar sus, panouri în grilă 2×2. Telefon: panouri colapsabile, radar la 100% lățime, tab-bar jos.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Colțuri rotunjite, pastel, fotografii calde, glow excesiv pe text lung, animații continue pe text.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Radar cu ținte care se pot selecta; consolă cu comenzi reale (scan, ping, lock); comutatoare de strat; cifre care se actualizează live. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
