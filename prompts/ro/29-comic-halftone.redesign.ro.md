# Comic Halftone — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Comic Halftone”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Educație, Landing page, Blog, Joc în browser, Portofoliu. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Panouri de benzi desenate, puncte de tramă, onomatopee și baloane de dialog. Povestea se citește pe cadre.
Trăsături definitorii: panouri, tramă cu puncte, balon de dialog, onomatopee, contururi negre.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Ilustrații vectoriale cu contur gros, fotografii transformate în tramă; efecte de viteză.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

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
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: O pagină de 5–6 panouri de dimensiuni diferite, un titlu-explozie, un balon cu text și un panou final-cu-acțiune.
Navigare: Navigare prin pagini și panouri: săgeți în colțuri, numerotare pe pagină; pe telefon, panouri unul sub altul.
Grilă: Pagină de benzi desenate: grilă de panouri 3×3 cu panouri care ocupă 1–2 celule.
Aranjare: Grilă.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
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
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: grilă 3×3 de panouri. Tabletă: 2 coloane. Telefon: panouri unul sub altul, baloanele rămân suprapuse parțial.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Gradiente fine, umbre moi, fonturi elegante, panouri aliniate perfect, tramă peste text lung.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Editor de baloane: scrii replica și alegi stilul (vorbit, gând, strigăt); panouri întoarse la click; efect POW la acțiune. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
