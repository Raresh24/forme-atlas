# Revistă Editorială — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Revistă Editorială”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Blog, Portofoliu, Educație, Landing page. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Ritm de revistă: titluri cu serife, coloane, litere ornamentale și citate pull-quote. Conținutul e tratat ca publicație.
Trăsături definitorii: serife, coloane, literă ornamentală, pull-quote, fotografie mare, ritm vertical.
Atmosferă cromatică: Monocrom / neutru. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Fotografii mari, editoriale, cu legende; decupaje drepte, fără colțuri rotunjite.
Direcția trebuie să se vadă din primul ecran, fără explicații.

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
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Un masthead cu titlu mare, o linie dublă, apoi un articol pe două coloane cu literă ornamentală, citat decupat și imagine pe toată lățimea.
Navigare: Navigare în masthead cu rubrici (Cultură, Design, Tehnologie) și o bară de progres a lecturii; pe telefon, meniu cu rubrici pe rânduri.
Grilă: Text pe 2–3 coloane cu gutter de 32px, imagini care ies din coloană.
Aranjare: Editorial.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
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
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: 3 coloane de text. Tabletă: 2 coloane. Telefon: o coloană de 18px, litera ornamentală rămâne, pull-quote pe toată lățimea.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Sans-serif pentru textul lung, carduri cu umbre, culori multiple, animații decorative, linii de text peste 75 de caractere.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Mod de lectură: mărime text și număr de coloane controlabile; hover pe pull-quote evidențiază pasajul; bară de progres. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
