# Scrollytelling — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Scrollytelling”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Blog, Educație, Portofoliu, Landing page. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Derularea e regia: scene lipite pe ecran care se transformă pe măsură ce citești. O poveste cu începutul și finalul ei.
Trăsături definitorii: scene fixate, progres la derulare, capitole, tranziții narative, sticky.
Atmosferă cromatică: Întunecat. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Diagrame și hărți vectoriale care se transformă între pași; fotografii full-bleed în capitolele cheie.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — Newsreader (600), fallback Georgia, "Times New Roman", serif; text — Public Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 18px, raport 1.333 → h1 56.8px (fluid, cu clamp()), h2 42.6px, h3 32px, h4 24px, text 18px, small 13.5px. Newsreader 600 pentru titluri de capitol la 40–64px, Public Sans 18px pentru text; cifre mari pentru statistici.
Paletă (HEX): Fundal #0F1115 · Suprafață #1A1D24 · Text #F1EEE6 · Accent #FFB347 · Accent 2 #6FD3C5 · Text secundar #A6A39A.
Contrast: text pe fundal 16.3:1; text pe suprafață 14.5:1; accent pe fundal 10.6:1.
Fundal antracit, text crem, chihlimbar pentru focalizare și verde-apă pentru contraste secundare.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 4px; bordură 1px solid rgba(241,238,230,.12); umbră none.
Textură: Fundal care se schimbă pe capitole; grain fin; progres ca linie subțire.
Componente de bază: Sticky scene, Chapter marker, Progress line, Step card, Scene transition.
Tokeni CSS: --bg: #0F1115; --surface: #1A1D24; --text: #F1EEE6; --accent: #FFB347; --accent-2: #6FD3C5; --muted: #A6A39A.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: O scenă sticky pe jumătatea din dreapta (o diagramă care se transformă) și pași de text pe stânga; un marcaj de capitole pe margine.
Navigare: Marcaj de capitole pe margine cu progres; salt direct la capitol; buton „sari povestea”; pe telefon, bară de progres sus.
Grilă: Scenă sticky pe 100vh + coloană de text de 420px care se derulează.
Aranjare: Stivă verticală.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Animații legate de progresul derulării, 500ms între pași; fără efect dacă prefers-reduced-motion.
Interacțiuni caracteristice: Scenă care se schimbă pe pași; capitole salvabile; cursor de timp care poate fi tras; variantă „citește fără animații”.
Tokeni de mișcare: durată implicită 500ms, easing cubic-bezier(.4,0,.2,1).
Stări: activ: pasul curent se aprinde și scena se actualizează; focus: capitolele se pot selecta
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: scenă + text pe două jumătăți. Tabletă: scenă 50vh sticky sus. Telefon: scenă sticky mică sus, text dedesubt, pași la 70vh.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Capcane de derulare, animații care blochează textul, pași fără alternativă statică, scene mai lungi de 200vh.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Scenă care se schimbă pe pași; capitole salvabile; cursor de timp care poate fi tras; variantă „citește fără animații”. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
