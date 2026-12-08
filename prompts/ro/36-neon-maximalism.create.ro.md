# Neon Maximalism — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Neon Maximalism”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, Portofoliu, Magazin. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Mai mult este mai mult: straturi, neon, text care pâlpâie și marquee-uri suprapuse. Un club noaptea, în browser.
Trăsături definitorii: neon, straturi, glitch, marquee, suprapuneri, contrast maxim.
Atmosferă cromatică: Neon. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Forme geometrice, stickere vectoriale, fotografii în duotone neon; fără imagini fine.
Direcția trebuie să se vadă din primul ecran, fără explicații.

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
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Un semn neon uriaș în centru, trei marquee-uri suprapuse pe diagonală și stickere-explozie care ies din marginea ecranului.
Navigare: Linkuri mari ca semne neon aprinse; un meniu complet-ecran cu marquee; pe telefon, buton-sticker mare.
Grilă: Compoziție în straturi suprapuse; marquee-uri la unghi de −4°.
Aranjare: Straturi.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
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
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: straturi complete. Tabletă: două marquee. Telefon: un marquee, semn neon la 90% lățime, stickere reduse.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Text lung pe straturi, mișcare fără oprire, mai mult de trei efecte pe un singur cuvânt, contrast mic pe text de lectură.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Constructor de semn neon: scrii textul, alegi culoarea și intensitatea pâlpâirii; stickere care explodează la click. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
