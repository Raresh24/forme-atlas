# Pixel Art — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Pixel Art”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Joc în browser, Portofoliu, Educație, Landing page. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Pixeli vizibili, paletă limitată și interfață de joc retro. Fiecare element stă pe o grilă strictă de pixeli.
Trăsături definitorii: pixeli mari, paletă limitată, HUD de joc, borduri în trepte, sprite-uri.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Sprite-uri și tile-uri desenate pe grilă, scalate cu multipli întregi, fără filtrare.
Direcția trebuie să se vadă din primul ecran, fără explicații.

## C. Sistem de design
Tipografie: titluri — Press Start 2P (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace; text — Pixelify Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.25 → h1 39.1px (fluid, cu clamp()), h2 31.3px, h3 25px, h4 20px, text 16px, small 12.8px. Press Start 2P la 12–16px în multipli de 4 pentru titluri și HUD; Pixelify Sans 18px pentru text lung.
Paletă (HEX): Fundal #1A1C2C · Suprafață #29366F · Text #F4F4F4 · Accent #FFCD75 · Accent 2 #73EFF7 · Text secundar #94B0C2.
Contrast: text pe fundal 15.3:1; text pe suprafață 10.3:1; accent pe fundal 11.4:1.
Paletă de 16 culori: noapte indigo, galben-auriu, cyan; fiecare element folosește maximum 4 culori.
Spațiere: unitate 4px (multipli); densitate: densă.
Forme și borduri: rază 0; bordură 4px solid #F4F4F4; umbră 4px 4px 0 #000000.
Textură: image-rendering: pixelated; grilă de 4px; fără anti-aliasing pe imagini.
Componente de bază: Pixel button, HUD bar, Dialog box, Inventory slot, D-pad.
Tokeni CSS: --bg: #1A1C2C; --surface: #29366F; --text: #F4F4F4; --accent: #FFCD75; --accent-2: #73EFF7; --muted: #94B0C2.
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Un ecran de joc 20×12 în centru, HUD cu inimi și scor deasupra, o cutie de dialog jos și un D-pad pe mobil.
Navigare: Meniu în stil „selectează opțiunea” cu cursor-săgeată; pe telefon, butoane mari-bloc și D-pad.
Grilă: Grilă de 16×16px; scena de joc 20×12 celule.
Aranjare: Grilă.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Animații în trepte la 8 fps; sprite-uri cu 2–4 cadre; fără interpolare fluidă.
Interacțiuni caracteristice: Joc pe grilă controlat de tastatură sau D-pad (colectezi monede); HUD care se actualizează; dialoguri cu text care apare literă cu literă.
Tokeni de mișcare: durată implicită 120ms, easing steps(4, end).
Stări: hover: culoare inversată în trepte; active: bordura intră 4px; focus: cursor-săgeată pixelat
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: scenă 20×12 la 4×. Tabletă: scenă la 3×. Telefon: scenă la 2× cu D-pad virtual și HUD pe două rânduri.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Gradiente netede, umbre blur, fonturi moi, scalare fracționară, mai mult de 16 culori.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Joc pe grilă controlat de tastatură sau D-pad (colectezi monede); HUD care se actualizează; dialoguri cu text care apare literă cu literă. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
