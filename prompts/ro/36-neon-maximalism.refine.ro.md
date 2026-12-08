# Neon Maximalism — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Neon Maximalism”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, Portofoliu, Magazin. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Mai mult este mai mult: straturi, neon, text care pâlpâie și marquee-uri suprapuse. Un club noaptea, în browser.
Trăsături definitorii: neon, straturi, glitch, marquee, suprapuneri, contrast maxim.
Atmosferă cromatică: Neon. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Forme geometrice, stickere vectoriale, fotografii în duotone neon; fără imagini fine.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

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
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: Un semn neon uriaș în centru, trei marquee-uri suprapuse pe diagonală și stickere-explozie care ies din marginea ecranului.
Navigare: Linkuri mari ca semne neon aprinse; un meniu complet-ecran cu marquee; pe telefon, buton-sticker mare.
Grilă: Compoziție în straturi suprapuse; marquee-uri la unghi de −4°.
Aranjare: Straturi.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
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
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: straturi complete. Tabletă: două marquee. Telefon: un marquee, semn neon la 90% lățime, stickere reduse.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Text lung pe straturi, mișcare fără oprire, mai mult de trei efecte pe un singur cuvânt, contrast mic pe text de lectură.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Constructor de semn neon: scrii textul, alegi culoarea și intensitatea pâlpâirii; stickere care explodează la click. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
