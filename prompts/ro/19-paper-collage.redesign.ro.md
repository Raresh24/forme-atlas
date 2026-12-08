# Colaj din Hârtie — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Colaj din Hârtie”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Blog, Educație, Magazin. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Bucăți de hârtie, bandă adezivă, fotografii rupte și notițe de mână. Pare făcut cu foarfeca și lipici.
Trăsături definitorii: hârtie ruptă, bandă adezivă, fotografii rotite, scris de mână, straturi, textură.
Atmosferă cromatică: Pământ. Formă: Organic. Temă: luminoasă.
Direcția imaginilor: Fotografii decupate cu margine albă sau ruptă, stickere, forme tăiate; texturi de hârtie.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Permanent Marker (400), fallback Impact, "Arial Black", system-ui, sans-serif; text — Special Elite (400), fallback Georgia, "Times New Roman", serif.
Scară: bază 17px, raport 1.333 → h1 53.7px (fluid, cu clamp()), h2 40.3px, h3 30.2px, h4 22.7px, text 17px, small 12.8px. Permanent Marker pentru titluri la 40–72px, Special Elite (mașină de scris) 17px pentru text, notițe de mână ocazionale.
Paletă (HEX): Fundal #E8DFCF · Suprafață #FBF8F1 · Text #231F1A · Accent #E63946 · Accent 2 #2A6F97 · Text secundar #5E5547.
Contrast: text pe fundal 12.4:1; text pe suprafață 15.4:1; accent pe fundal 3.2:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Kraft, crem, negru de cerneală, roșu și albastru de tipar; galben pentru notițe.
Spațiere: unitate 8px (multipli); densitate: densă.
Forme și borduri: rază 2px; bordură 1px solid rgba(35,31,26,.25); umbră 2px 4px 10px rgba(35,31,26,.28).
Textură: Hârtie kraft cu fibre, margini rupte (clip-path), bandă semi-transparentă.
Componente de bază: Taped photo, Torn note, Sticker, Paper tab, Marker underline.
Tokeni CSS: --bg: #E8DFCF; --surface: #FBF8F1; --text: #231F1A; --accent: #E63946; --accent-2: #2A6F97; --muted: #5E5547.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: O masă de lucru: fotografii prinse cu bandă, titluri scrise cu marker pe fâșii de hârtie și un panou unde piesele pot fi mutate.
Navigare: File de agendă cu etichete de hârtie în lateral; pe telefon, o bară de file pe orizontală.
Grilă: Compoziție liberă cu un schelet de 6 coloane; fiecare piesă rotită între −6° și 6°.
Aranjare: Împrăștiat.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Piese care se îndreaptă la hover, cad cu bounce la încărcare, se mută prin drag; fără animații continue.
Interacțiuni caracteristice: Colaj interactiv: tragi stickere și fotografii pe panou, le rotești și le ștergi; notițe editabile; file de agendă.
Tokeni de mișcare: durată implicită 260ms, easing cubic-bezier(.3,1.3,.5,1).
Stări: hover: piesa se îndreaptă și se ridică; drag: umbra crește; active: se așază
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: panou liber cu 8–10 piese. Tabletă: 6 piese. Telefon: piesele se stivuiesc cu rotații mici; panoul se derulează orizontal.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Linii perfect drepte, umbre digitale uniforme, fonturi geometrice, culori fluorescente, piese fără textură.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Colaj interactiv: tragi stickere și fotografii pe panou, le rotești și le ștergi; notițe editabile; file de agendă. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
