# Revistă Editorială — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Revistă Editorială”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Blog, Portofoliu, Educație, Landing page. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Ritm de revistă: titluri cu serife, coloane, litere ornamentale și citate pull-quote. Conținutul e tratat ca publicație.
Trăsături definitorii: serife, coloane, literă ornamentală, pull-quote, fotografie mare, ritm vertical.
Atmosferă cromatică: Monocrom / neutru. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Fotografii mari, editoriale, cu legende; decupaje drepte, fără colțuri rotunjite.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Playfair Display (800), fallback Georgia, "Times New Roman", serif; text — Source Serif 4 (400), fallback Georgia, "Times New Roman", serif.
Scară: bază 18px, raport 1.414 → h1 72px (fluid, cu clamp()), h2 50.9px, h3 36px, h4 25.5px, text 18px, small 12.7px. Playfair Display 800 la 48–96px pentru titluri, Source Serif 4 la 18–19px pentru text (line-height 1.65), legende în small-caps.
Paletă (HEX): Fundal #FAF7F2 · Suprafață #FFFFFF · Text #1A1816 · Accent #B3261E · Accent 2 #1A1816 · Text secundar #6B655C.
Contrast: text pe fundal 16.6:1; text pe suprafață 17.7:1; accent pe fundal 6.1:1.
Hârtie crem, cerneală aproape neagră și un singur roșu de revistă pentru litere ornamentale și linii.
Spațiere: unitate 8px (multipli); densitate: densă.
Forme și borduri: rază 0; bordură 1px solid #1A1816; umbră none.
Textură: Hârtie caldă plată; linii subțiri și duble pentru separare.
Componente de bază: Masthead, Drop cap, Pull quote, Byline, Caption.
Tokeni CSS: --bg: #FAF7F2; --surface: #FFFFFF; --text: #1A1816; --accent: #B3261E; --accent-2: #1A1816; --muted: #6B655C.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Un masthead cu titlu mare, o linie dublă, apoi un articol pe două coloane cu literă ornamentală, citat decupat și imagine pe toată lățimea.
Navigare: Navigare în masthead cu rubrici (Cultură, Design, Tehnologie) și o bară de progres a lecturii; pe telefon, meniu cu rubrici pe rânduri.
Grilă: Text pe 2–3 coloane cu gutter de 32px, imagini care ies din coloană.
Aranjare: Editorial.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Aproape static; imaginile apar cu un fade de 240ms; bara de progres urmărește derularea.
Interacțiuni caracteristice: Mod de lectură: mărime text și număr de coloane controlabile; hover pe pull-quote evidențiază pasajul; bară de progres.
Tokeni de mișcare: durată implicită 240ms, easing ease-out.
Stări: hover: linkul primește subliniere roșie; focus: contur de 2px; cititul păstrează poziția
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: 3 coloane de text. Tabletă: 2 coloane. Telefon: o coloană de 18px, litera ornamentală rămâne, pull-quote pe toată lățimea.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Sans-serif pentru textul lung, carduri cu umbre, culori multiple, animații decorative, linii de text peste 75 de caractere.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Mod de lectură: mărime text și număr de coloane controlabile; hover pe pull-quote evidențiază pasajul; bară de progres. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
