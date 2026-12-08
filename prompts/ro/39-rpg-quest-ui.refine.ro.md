# Quest UI (RPG) — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Quest UI (RPG)”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Joc în browser, Educație, Dashboard, Portofoliu. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Jurnal de misiuni, inventar și bare de statistici într-un decor de pergament și lemn. Munca devine o aventură.
Trăsături definitorii: jurnal de misiuni, inventar, bare de statistici, pergament, ornamente, progres.
Atmosferă cromatică: Pământ. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Pictograme de obiecte desenate original (sabie, poțiune, cheie), hartă ilustrată; fără IP existent.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — MedievalSharp (400), fallback Georgia, "Times New Roman", serif; text — Alegreya Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 17px, raport 1.25 → h1 41.5px (fluid, cu clamp()), h2 33.2px, h3 26.6px, h4 21.3px, text 17px, small 13.6px. MedievalSharp la 28–56px pentru titluri, Alegreya Sans 18px pentru text; majuscule pentru etichete de statistici.
Paletă (HEX): Fundal #2A1F14 · Suprafață #3B2D1E · Text #F3E3C3 · Accent #E0A526 · Accent 2 #6BBF59 · Text secundar #C2AD87.
Contrast: text pe fundal 12.7:1; text pe suprafață 10.5:1; accent pe fundal 7.3:1.
Lemn întunecat, pergament cald, auriu pentru accent, verde pentru viață, roșu-cărămiziu pentru pericol.
Spațiere: unitate 8px (multipli); densitate: densă.
Forme și borduri: rază 6px; bordură 3px double #C2AD87; umbră 0 6px 0 #140E08.
Textură: Pergament cu fibre, margini arse, ramă de lemn cu nituri, ornamente de colț.
Componente de bază: Quest card, Inventory slot, Stat bar, Tooltip, Dialogue box.
Tokeni CSS: --bg: #2A1F14; --surface: #3B2D1E; --text: #F3E3C3; --accent: #E0A526; --accent-2: #6BBF59; --muted: #C2AD87.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: Trei panouri: jurnal de misiuni cu pași bifabili, o hartă centrală cu marcaje și un inventar 4×3 cu bare de statistici dedesubt.
Navigare: File de jurnal și un meniu de „taverna”; tastele I, Q, M deschid inventar, misiuni, hartă; pe telefon, tab-uri jos.
Grilă: Trei panouri: jurnal de misiuni (stânga), scenă/hartă (centru), inventar (dreapta).
Aranjare: Grilă.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Ridicare de 220ms a slotului, bare de statistici care se umplu 600ms, text de dialog literă cu literă.
Interacțiuni caracteristice: Inventar real: echipezi obiecte care schimbă statisticile; misiuni bifabile cu recompense; tooltip-uri cu detalii.
Tokeni de mișcare: durată implicită 220ms, easing cubic-bezier(.3,1.2,.5,1).
Stări: hover: slotul se luminează aurit și apare tooltip; active: obiectul se echipează; focus: contur auriu
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: trei panouri. Tabletă: două panouri + tab pentru al treilea. Telefon: un panou pe ecran cu tab-bar jos.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Personaje sau simboluri din jocuri existente, texturi grele sub text, culori neon, tipografie fantasy ilizibilă la corp mic.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Inventar real: echipezi obiecte care schimbă statisticile; misiuni bifabile cu recompense; tooltip-uri cu detalii. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
