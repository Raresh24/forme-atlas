# Swiss Grid — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Swiss Grid”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Blog, Landing page, Educație, SaaS. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Grilă vizibilă, ierarhie strictă și o singură culoare de accent. Ordinea devine principalul element decorativ.
Trăsături definitorii: grilă vizibilă, cifre mari, aliniere stânga, un singur accent, spațiu alb activ.
Atmosferă cromatică: Monocrom / neutru. Formă: Unghiular. Temă: luminoasă / întunecată.
Direcția imaginilor: Fotografii alb-negru sau duotone, mereu aliniate la grilă, fără colțuri rotunjite și fără umbre.
Direcția trebuie să se vadă din primul ecran, fără explicații.

## C. Sistem de design
Tipografie: titluri — Archivo (800), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Inter (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.5 → h1 81px (fluid, cu clamp()), h2 54px, h3 36px, h4 24px, text 16px, small 10.7px. Grotesque în trei trepte (96/24/16px), cifre uriașe pentru indexare, fără italic; spațiere negativă la titluri.
Paletă (HEX): Fundal #F4F4F0 · Suprafață #FFFFFF · Text #0A0A0A · Accent #E4002B · Accent 2 #0A0A0A · Text secundar #5A5A55.
Mod întunecat: Fundal #0B0B0B · Suprafață #151515 · Text #F4F4F0 · Accent #FF3B52 · Accent 2 #F4F4F0 · Text secundar #A5A5A0.
Contrast: text pe fundal 18:1; text pe suprafață 19.8:1; accent pe fundal 4.4:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Alb-cald, negru, un roșu semnal folosit de maximum 3 ori pe ecran.
Spațiere: unitate 8px (multipli); densitate: densă.
Forme și borduri: rază 0; bordură 1px solid #0A0A0A; umbră none.
Textură: Fără texturi; linii fine de 1px care arată grila.
Componente de bază: Index list, Ruled table, Numeral heading, Underline link, Grid toggle.
Tokeni CSS: --bg: #F4F4F0; --surface: #FFFFFF; --text: #0A0A0A; --accent: #E4002B; --accent-2: #0A0A0A; --muted: #5A5A55.
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Șase coloane de conținut peste o grilă de 12 vizibilă; titlurile ocupă 8 coloane, textul 4, aliniate la stânga pe aceeași linie de bază.
Navigare: Index numerotat fix în stânga; pe telefon devine o listă numerotată sus, cu rânduri de 56px.
Grilă: 12 coloane vizibile, goluri 16px, linie de bază de 8px.
Aranjare: Grilă.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Aproape static: tranziții de 200ms pe culoare și poziție, fără parallax.
Interacțiuni caracteristice: Buton care arată/ascunde grila; sortare a listei pe coloane; rând care se extinde cu o linie accent.
Tokeni de mișcare: durată implicită 200ms, easing cubic-bezier(.2,0,0,1).
Stări: hover: linia de sub rând devine accent; focus: contur de 2px; activ: numărul se colorează
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: 12 coloane. Tabletă: 8 coloane, index sus. Telefon: 4 coloane, numere mari rămân dar scad la 64px.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Umbre, rotunjiri, iconițe decorative, mai mult de un accent, text centrat pe paragrafe lungi.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Buton care arată/ascunde grila; sortare a listei pe coloane; rând care se extinde cu o linie accent. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
