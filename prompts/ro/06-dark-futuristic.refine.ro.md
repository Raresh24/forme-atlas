# Dark Futuristic — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Dark Futuristic”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Dashboard, Joc în browser, SaaS, Landing page. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Interfață de comandă: panouri unghiulare, telemetrie și semnale neon pe negru adânc. Se simte ca un centru de control.
Trăsături definitorii: HUD, colțuri tăiate, telemetrie, monospațiat, neon, scanare.
Atmosferă cromatică: Neon. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Grafice vectoriale: radare, grile, hărți de căldură; nicio fotografie, doar scheme și semnale.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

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
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: Un radar mare în centru încadrat de patru panouri de telemetrie și o consolă de comenzi jos; fiecare panou are colțuri-paranteze.
Navigare: Bară de stare sus cu ceas și coduri; navigarea principală e un rail vertical de iconițe + etichete scurte; pe telefon devine tab-bar jos.
Grilă: Panouri modulare pe 12 coloane, goluri de 12px, rame cu colțuri.
Aranjare: Grilă.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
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
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: radar + patru panouri. Tabletă: radar sus, panouri în grilă 2×2. Telefon: panouri colapsabile, radar la 100% lățime, tab-bar jos.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Colțuri rotunjite, pastel, fotografii calde, glow excesiv pe text lung, animații continue pe text.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Radar cu ținte care se pot selecta; consolă cu comenzi reale (scan, ping, lock); comutatoare de strat; cifre care se actualizează live. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
