# Neo-Brutalism — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Neo-Brutalism”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Landing page, Magazin, Educație, Blog. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Borduri groase, umbre dure fără blur și culori plate, aproape încăpățânate. Interfața pare un set de autocolante lipite pe hârtie.
Trăsături definitorii: borduri groase, umbre offset, culori plate, tipografie grea, asimetrie, autocolante.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Ilustrații plate, decupaje cu contur negru, capturi de ecran în cadre cu bordură; fără fotografii moi sau gradient.
Direcția trebuie să se vadă din primul ecran, fără explicații.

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
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Primul ecran e o bandă asimetrică: titlu uriaș în stânga, autocolant rotit 4° în dreapta, marquee tăiat de marginea de jos.
Navigare: Bară sus cu borduri groase, linkuri-pastilă cu umbră offset; pe telefon, meniu complet-ecran cu butoane uriașe.
Grilă: 12 coloane, goluri de 24px, blocuri care ies conștient din grilă.
Aranjare: Împărțit.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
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
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: două coloane asimetrice. Tabletă: titlul trece deasupra, autocolantul rămâne suprapus. Telefon: o coloană, umbre reduse la 4px, marquee pe un rând.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Gradiente, blur, umbre moi, colțuri rotunjite mari, culori pastel, iconițe subțiri.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Butoane-autocolant care se „apasă”; comutator de preț cu bloc glisant; acordeon cu bordură care se îngroașă. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
