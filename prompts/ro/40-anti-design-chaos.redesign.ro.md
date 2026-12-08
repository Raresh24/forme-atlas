# Anti-Design Haotic — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Anti-Design Haotic”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Blog, Landing page. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Reguli încălcate cu intenție: suprapuneri, rotiri, clash de culori și ierarhii răsturnate. Haos controlat, nu accident.
Trăsături definitorii: suprapuneri, rotiri, clash cromatic, tipografie brută, ierarhie inversată.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Fotografii brute, capturi de ecran, scanări; suprapuse cu mix-blend-mode; fără retușuri.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Anton (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Courier Prime (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scară: bază 18px, raport 1.618 → h1 123.4px (fluid, cu clamp()), h2 76.2px, h3 47.1px, h4 29.1px, text 18px, small 11.1px. Anton la 80–220px, Courier Prime 18px; dimensiuni extreme alăturate, text tăiat intenționat doar la titluri.
Paletă (HEX): Fundal #F0F0F0 · Suprafață #FFFFFF · Text #000000 · Accent #0000FF · Accent 2 #FF00FF · Text secundar #555555.
Contrast: text pe fundal 18.4:1; text pe suprafață 21:1; accent pe fundal 7.5:1.
Gri deschis, negru pur, albastru de link și magenta, cu pete de galben; contrastul rămâne mare.
Spațiere: unitate 4px (multipli); densitate: medie.
Forme și borduri: rază 0; bordură 2px solid #000000; umbră none.
Textură: Fără regulă: suprapuneri cu mix-blend-mode, texte tăiate, linii groase negre.
Componente de bază: Overlap block, Rotated label, Raw button, Cropped heading, Chaos slider.
Tokeni CSS: --bg: #F0F0F0; --surface: #FFFFFF; --text: #000000; --accent: #0000FF; --accent-2: #FF00FF; --muted: #555555.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Titlul tăiat de marginea ecranului, un bloc rotit −7° peste el, un buton gigant într-un colț și text în diagonală; ordinea din DOM rămâne liniară.
Navigare: Navigare brută în text subliniat, plasată neașteptat dar mereu găsibilă; pe telefon, o listă simplă de linkuri.
Grilă: Grilă ruptă intenționat; ordinea din DOM rămâne logică pentru tastatură și cititoare de ecran.
Aranjare: Haotic controlat.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Schimbări în trepte, 100ms, fără easing; elementele se mută bruscă la hover.
Interacțiuni caracteristice: Slider „nivel de haos” care amestecă rotirile și suprapunerile; elemente trase; buton de „ordine” care aduce layoutul la normal.
Tokeni de mișcare: durată implicită 100ms, easing steps(2, end).
Stări: hover: schimbare bruscă de culoare și de rotație; focus: contur negru gros, mereu vizibil
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: suprapuneri complete. Tabletă: rotiri la jumătate. Telefon: layout aproape liniar cu un singur element rotit pe ecran.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Ascunderea conținutului esențial, ordinea de tab imprevizibilă, text lung rotit, lipsa unui buton de revenire la ordine.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Slider „nivel de haos” care amestecă rotirile și suprapunerile; elemente trase; buton de „ordine” care aduce layoutul la normal. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
