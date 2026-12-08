# Comic Halftone — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Comic Halftone”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Educație, Landing page, Blog, Joc în browser, Portofoliu. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Panouri de benzi desenate, puncte de tramă, onomatopee și baloane de dialog. Povestea se citește pe cadre.
Trăsături definitorii: panouri, tramă cu puncte, balon de dialog, onomatopee, contururi negre.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Ilustrații vectoriale cu contur gros, fotografii transformate în tramă; efecte de viteză.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — Bangers (400), fallback Impact, "Arial Black", system-ui, sans-serif; text — Comic Neue (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 18px, raport 1.333 → h1 56.8px (fluid, cu clamp()), h2 42.6px, h3 32px, h4 24px, text 18px, small 13.5px. Bangers pentru titluri și onomatopee la 40–96px, Comic Neue 700 pentru baloane la 17px; majuscule în baloane.
Paletă (HEX): Fundal #FFF3C4 · Suprafață #FFFFFF · Text #14141E · Accent #E71D36 · Accent 2 #2EC4B6 · Text secundar #4A4A5E.
Contrast: text pe fundal 16.4:1; text pe suprafață 18.3:1; accent pe fundal 4.1:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Galben-hârtie, roșu, turcoaz, albastru și negru de cerneală; puncte de tramă în culori primare.
Spațiere: unitate 8px (multipli); densitate: densă.
Forme și borduri: rază 0; bordură 4px solid #14141E; umbră 6px 6px 0 #14141E.
Textură: Tramă cu puncte (radial-gradient 6px), linii de mișcare, margini groase de cerneală.
Componente de bază: Panel, Speech bubble, Burst, Caption box, Halftone fill.
Tokeni CSS: --bg: #FFF3C4; --surface: #FFFFFF; --text: #14141E; --accent: #E71D36; --accent-2: #2EC4B6; --muted: #4A4A5E.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: O pagină de 5–6 panouri de dimensiuni diferite, un titlu-explozie, un balon cu text și un panou final-cu-acțiune.
Navigare: Navigare prin pagini și panouri: săgeți în colțuri, numerotare pe pagină; pe telefon, panouri unul sub altul.
Grilă: Pagină de benzi desenate: grilă de panouri 3×3 cu panouri care ocupă 1–2 celule.
Aranjare: Grilă.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Panouri care intră cu un mic zoom (180ms); onomatopee care apar cu bounce; fără mișcare continuă.
Interacțiuni caracteristice: Editor de baloane: scrii replica și alegi stilul (vorbit, gând, strigăt); panouri întoarse la click; efect POW la acțiune.
Tokeni de mișcare: durată implicită 180ms, easing cubic-bezier(.3,1.5,.5,1).
Stări: hover: panoul se înclină 1°; active: apare un „POW!”; focus: contur galben
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: grilă 3×3 de panouri. Tabletă: 2 coloane. Telefon: panouri unul sub altul, baloanele rămân suprapuse parțial.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Gradiente fine, umbre moi, fonturi elegante, panouri aliniate perfect, tramă peste text lung.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Editor de baloane: scrii replica și alegi stilul (vorbit, gând, strigăt); panouri întoarse la click; efect POW la acțiune. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
