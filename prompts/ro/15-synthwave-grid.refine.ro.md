# Synthwave Grid — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Synthwave Grid”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, Portofoliu, Joc în browser. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Apus de soare în perspectivă, grilă neon și violet de noapte. Estetica anilor '80 reimaginată pentru web.
Trăsături definitorii: grilă în perspectivă, soare, neon roz-cyan, violet, cromuri, mișcare înainte.
Atmosferă cromatică: Neon. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Scene vectoriale: soare, munți-linie, palmieri siluetă; fără fotografii realiste.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — Orbitron (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Exo 2 (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.333 → h1 50.5px (fluid, cu clamp()), h2 37.9px, h3 28.4px, h4 21.3px, text 16px, small 12px. Orbitron 700 cu litere spațiate pentru titluri, Exo 2 17px pentru text; titlul principal cu gradient roz–galben.
Paletă (HEX): Fundal #1A0B3B · Suprafață #2A1459 · Text #F6EEFF · Accent #FF2E97 · Accent 2 #00E5FF · Text secundar #B9A3E8.
Contrast: text pe fundal 16.1:1; text pe suprafață 13.8:1; accent pe fundal 5.3:1.
Violet de noapte, roz neon, cyan, galben-auriu pentru soare; textul rămâne alb-lavandă.
Spațiere: unitate 8px (multipli); densitate: medie.
Forme și borduri: rază 4px; bordură 2px solid #FF2E97; umbră 0 0 18px rgba(255,46,151,.6).
Textură: Grilă în perspectivă, linii de scanare, sol reflectorizant.
Componente de bază: Sun, Perspective grid, Neon title, Glow button, Speed slider.
Tokeni CSS: --bg: #1A0B3B; --surface: #2A1459; --text: #F6EEFF; --accent: #FF2E97; --accent-2: #00E5FF; --muted: #B9A3E8.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: Un soare dungat în spatele unui orizont, grila fugind spre privitor, titlu cromat și un panou de conținut plutind deasupra.
Navigare: Linkuri cu glow într-o bară translucidă sus; pe telefon, meniu complet-ecran cu soarele în fundal.
Grilă: Scenă centrală cu orizont la 55%; conținut într-un panou central.
Aranjare: Centrat.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Grila se mișcă spre privitor continuu (viteză reglabilă); soarele pulsează; fără mișcări bruște.
Interacțiuni caracteristice: Slider de viteză a grilei; comutator zi/noapte-apus; titlu care pâlpâie la hover; panou de pistă audio simulat.
Tokeni de mișcare: durată implicită 300ms, easing cubic-bezier(.4,0,.2,1).
Stări: hover: contur neon crește; active: flash roz de 100ms; focus: contur cyan
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: scenă completă. Tabletă: scenă mai înaltă. Telefon: soare mic, grilă cu mai puține linii, panou pe toată lățimea.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Fundal alb, culori calde pastel, text lung pe neon, mai mult de două culori de neon pe element.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Slider de viteză a grilei; comutator zi/noapte-apus; titlu care pâlpâie la hover; panou de pistă audio simulat. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
