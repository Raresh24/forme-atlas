# Anti-Design Haotic — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Anti-Design Haotic”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Blog, Landing page. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Reguli încălcate cu intenție: suprapuneri, rotiri, clash de culori și ierarhii răsturnate. Haos controlat, nu accident.
Trăsături definitorii: suprapuneri, rotiri, clash cromatic, tipografie brută, ierarhie inversată.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Fotografii brute, capturi de ecran, scanări; suprapuse cu mix-blend-mode; fără retușuri.
Direcția trebuie să se vadă din primul ecran, fără explicații.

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
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Titlul tăiat de marginea ecranului, un bloc rotit −7° peste el, un buton gigant într-un colț și text în diagonală; ordinea din DOM rămâne liniară.
Navigare: Navigare brută în text subliniat, plasată neașteptat dar mereu găsibilă; pe telefon, o listă simplă de linkuri.
Grilă: Grilă ruptă intenționat; ordinea din DOM rămâne logică pentru tastatură și cititoare de ecran.
Aranjare: Haotic controlat.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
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
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: suprapuneri complete. Tabletă: rotiri la jumătate. Telefon: layout aproape liniar cu un singur element rotit pe ecran.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Ascunderea conținutului esențial, ordinea de tab imprevizibilă, text lung rotit, lipsa unui buton de revenire la ordine.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Slider „nivel de haos” care amestecă rotirile și suprapunerile; elemente trase; buton de „ordine” care aduce layoutul la normal. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
