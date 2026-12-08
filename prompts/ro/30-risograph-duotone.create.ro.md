# Risograph Duotone — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Risograph Duotone”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Blog, Educație, Magazin, Landing page. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Două cerneluri care se suprapun pe hârtie, cu decalaje de tipar și grăunte. Aspectul unui zine tipărit cu mâna.
Trăsături definitorii: duotone, suprapunere multiply, decalaj de tipar, grăunte, hârtie.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Fotografii convertite în duotone cu tramă și grăunte; ilustrații în două cerneluri.
Direcția trebuie să se vadă din primul ecran, fără explicații.

## C. Sistem de design
Tipografie: titluri — Archivo Black (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Courier Prime (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scară: bază 17px, raport 1.414 → h1 68px (fluid, cu clamp()), h2 48.1px, h3 34px, h4 24px, text 17px, small 12px. Archivo Black pentru titluri la 56–120px, Courier Prime 16px pentru text; titluri uneori suprapuse în ambele cerneluri.
Paletă (HEX): Fundal #F4EEE2 · Suprafață #FBF7EE · Text #1F2A7A · Accent #FF48B0 · Accent 2 #0078BF · Text secundar #5B5F8F.
Contrast: text pe fundal 10.9:1; text pe suprafață 11.8:1; accent pe fundal 2.7:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Hârtie crem, albastru-cerneală și roz fluorescent; suprapunerea lor creează o a treia nuanță violet.
Spațiere: unitate 8px (multipli); densitate: medie.
Forme și borduri: rază 0; bordură 2px solid #1F2A7A; umbră 3px 3px 0 #FF48B0.
Textură: mix-blend-mode: multiply pe cerneluri, grăunte SVG (feTurbulence) pe hârtie, decalaj de 2–3px între straturi.
Componente de bază: Ink block, Overprint photo, Stamp, Label tag, Registration marks.
Tokeni CSS: --bg: #F4EEE2; --surface: #FBF7EE; --text: #1F2A7A; --accent: #FF48B0; --accent-2: #0078BF; --muted: #5B5F8F.
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Un afiș cu două blocuri de culoare suprapuse, o fotografie duotone, titlu uriaș și semne de registru în colțuri.
Navigare: Etichete de hârtie rotunde sau dreptunghiulare ca linkuri; pe telefon, listă de etichete într-o coloană.
Grilă: Afiș pe 6 coloane cu blocuri de culoare care se suprapun.
Aranjare: Editorial.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Straturi care alunecă 260ms până la înregistrare; fără animații continue.
Interacțiuni caracteristice: Selector de perechi de cerneluri (albastru/roz, verde/portocaliu); slider de decalaj; fotografie care se retipărește la hover.
Tokeni de mișcare: durată implicită 260ms, easing cubic-bezier(.3,.7,.2,1).
Stări: hover: straturile se suprapun mai exact (decalaj → 0); active: culoarea se inversează în cealaltă cerneală
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: afiș pe două jumătăți. Tabletă: blocuri stivuite. Telefon: o coloană, decalajul scade la 1px pentru lizibilitate.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Mai mult de două cerneluri, gradiente netede, umbre blur, fotografii color, text lung la decalaj mare.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Selector de perechi de cerneluri (albastru/roz, verde/portocaliu); slider de decalaj; fotografie care se retipărește la hover. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
