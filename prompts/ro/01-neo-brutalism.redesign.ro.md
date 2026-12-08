# Neo-Brutalism — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Neo-Brutalism”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Landing page, Magazin, Educație, Blog. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Borduri groase, umbre dure fără blur și culori plate, aproape încăpățânate. Interfața pare un set de autocolante lipite pe hârtie.
Trăsături definitorii: borduri groase, umbre offset, culori plate, tipografie grea, asimetrie, autocolante.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Ilustrații plate, decupaje cu contur negru, capturi de ecran în cadre cu bordură; fără fotografii moi sau gradient.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Space Grotesk (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Space Mono (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scară: bază 17px, raport 1.333 → h1 53.7px (fluid, cu clamp()), h2 40.3px, h3 30.2px, h4 22.7px, text 17px, small 12.8px. Grotesque grea (700) pentru titluri la 56–96px, monospațiat pentru etichete și corp; majuscule scurte pentru butoane.
Paletă (HEX): Fundal #FFF4E0 · Suprafață #FFFFFF · Text #111111 · Accent #FF5C39 · Accent 2 #3D5AFE · Text secundar #6B6455.
Contrast: text pe fundal 17.3:1; text pe suprafață 18.9:1; accent pe fundal 2.8:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Fundal crem, text negru pur, un accent portocaliu-roșu și unul albastru electric; fiecare card are o singură culoare plină.
Spațiere: unitate 8px (multipli); densitate: medie.
Forme și borduri: rază 0; bordură 3px solid #111111; umbră 6px 6px 0 #111111.
Textură: Fără texturi; hârtie plată, eventual puncte discrete.
Componente de bază: Sticker button, Offset card, Tab bar, Accordion, Marquee.
Tokeni CSS: --bg: #FFF4E0; --surface: #FFFFFF; --text: #111111; --accent: #FF5C39; --accent-2: #3D5AFE; --muted: #6B6455.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Primul ecran e o bandă asimetrică: titlu uriaș în stânga, autocolant rotit 4° în dreapta, marquee tăiat de marginea de jos.
Navigare: Bară sus cu borduri groase, linkuri-pastilă cu umbră offset; pe telefon, meniu complet-ecran cu butoane uriașe.
Grilă: 12 coloane, goluri de 24px, blocuri care ies conștient din grilă.
Aranjare: Împărțit.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Mișcări scurte și elastice (140ms, overshoot mic); marquee continuu cu pauză la hover.
Interacțiuni caracteristice: Butoane-autocolant care se „apasă”; comutator de preț cu bloc glisant; acordeon cu bordură care se îngroașă.
Tokeni de mișcare: durată implicită 140ms, easing cubic-bezier(.3,1.4,.5,1).
Stări: hover: umbra se scurtează și elementul se mută cu 2px; active: elementul se lipește de pagină (umbră 0)
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: două coloane asimetrice. Tabletă: titlul trece deasupra, autocolantul rămâne suprapus. Telefon: o coloană, umbre reduse la 4px, marquee pe un rând.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Gradiente, blur, umbre moi, colțuri rotunjite mari, culori pastel, iconițe subțiri.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Butoane-autocolant care se „apasă”; comutator de preț cu bloc glisant; acordeon cu bordură care se îngroașă. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
