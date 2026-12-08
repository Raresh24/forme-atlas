# Neon Maximalism — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Neon Maximalism”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, Portofoliu, Magazin. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Mai mult este mai mult: straturi, neon, text care pâlpâie și marquee-uri suprapuse. Un club noaptea, în browser.
Trăsături definitorii: neon, straturi, glitch, marquee, suprapuneri, contrast maxim.
Atmosferă cromatică: Neon. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Forme geometrice, stickere vectoriale, fotografii în duotone neon; fără imagini fine.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Monoton (400), fallback Impact, "Arial Black", system-ui, sans-serif; text — Rajdhani (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 18px, raport 1.5 → h1 91.1px (fluid, cu clamp()), h2 60.8px, h3 40.5px, h4 27px, text 18px, small 12px. Monoton doar pentru titluri scurte la 48–120px, Rajdhani 700 pentru text la 18px; mai multe corpuri în același titlu.
Paletă (HEX): Fundal #0A0A0A · Suprafață #151515 · Text #FFFFFF · Accent #C6FF00 · Accent 2 #FF2D95 · Text secundar #B0B0B0.
Contrast: text pe fundal 19.8:1; text pe suprafață 18.3:1; accent pe fundal 16.7:1.
Negru, lime acid, magenta; cyan și violet ca straturi secundare; text alb pur pentru lectură.
Spațiere: unitate 8px (multipli); densitate: foarte densă.
Forme și borduri: rază 0; bordură 2px solid #C6FF00; umbră 0 0 12px #C6FF00, 0 0 36px rgba(198,255,0,.5).
Textură: Glow multiplu pe text (text-shadow în 3 straturi), linii de scanare, grăunte.
Componente de bază: Neon sign, Marquee, Glitch title, Sticker burst, Flicker button.
Tokeni CSS: --bg: #0A0A0A; --surface: #151515; --text: #FFFFFF; --accent: #C6FF00; --accent-2: #FF2D95; --muted: #B0B0B0.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Un semn neon uriaș în centru, trei marquee-uri suprapuse pe diagonală și stickere-explozie care ies din marginea ecranului.
Navigare: Linkuri mari ca semne neon aprinse; un meniu complet-ecran cu marquee; pe telefon, buton-sticker mare.
Grilă: Compoziție în straturi suprapuse; marquee-uri la unghi de −4°.
Aranjare: Straturi.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Pâlpâiri în trepte, marquee continuu 12s, glitch de 180ms; toate dezactivate la prefers-reduced-motion.
Interacțiuni caracteristice: Constructor de semn neon: scrii textul, alegi culoarea și intensitatea pâlpâirii; stickere care explodează la click.
Tokeni de mișcare: durată implicită 180ms, easing steps(3, end).
Stări: hover: pâlpâire de 180ms și inversare de culoare; focus: contur dublu neon
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: straturi complete. Tabletă: două marquee. Telefon: un marquee, semn neon la 90% lățime, stickere reduse.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Text lung pe straturi, mișcare fără oprire, mai mult de trei efecte pe un singur cuvânt, contrast mic pe text de lectură.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Constructor de semn neon: scrii textul, alegi culoarea și intensitatea pâlpâirii; stickere care explodează la click. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
