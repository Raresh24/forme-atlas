# Y2K Chrome — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Y2K Chrome”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, Portofoliu, Magazin, Joc în browser. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Optimismul începutului de mileniu: crom lucios, bule, stele și butoane de sticlă. Viitorul așa cum era imaginat în 2001.
Trăsături definitorii: crom, gradient lucios, bule, stele, butoane glossy, culori electrice.
Atmosferă cromatică: Vii. Formă: Rotunjit. Temă: luminoasă.
Direcția imaginilor: Orbi, bule și stele randate din gradient; texturi de metal; fotografii în ferestre rotunjite.
Direcția trebuie să se vadă din primul ecran, fără explicații.

## C. Sistem de design
Tipografie: titluri — Michroma (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Exo 2 (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.333 → h1 50.5px (fluid, cu clamp()), h2 37.9px, h3 28.4px, h4 21.3px, text 16px, small 12px. Michroma pentru titluri late la 28–56px, Exo 2 pentru text; efecte de crom doar pe titlurile mari.
Paletă (HEX): Fundal #E9F0FF · Suprafață #F8FBFF · Text #101B3D · Accent #2F5BFF · Accent 2 #FF4FD8 · Text secundar #55608A.
Contrast: text pe fundal 14.7:1; text pe suprafață 16.2:1; accent pe fundal 4.5:1.
Albastru-alb de cer, albastru electric și roz magenta, argintiu pentru metal; text bleumarin închis.
Spațiere: unitate 8px (multipli); densitate: medie.
Forme și borduri: rază 999px; bordură 1px solid rgba(16,27,61,.35); umbră inset 0 2px 0 rgba(255,255,255,.9), 0 8px 18px rgba(47,91,255,.35).
Textură: Gradiente metalice (180°), reflexie albă în jumătatea de sus a butoanelor, stele SVG.
Componente de bază: Gel button, Chrome title bar, Bubble, Orb, Sparkle cursor.
Tokeni CSS: --bg: #E9F0FF; --surface: #F8FBFF; --text: #101B3D; --accent: #2F5BFF; --accent-2: #FF4FD8; --muted: #55608A.
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Titlu cromat în centru, un orb lucios în spate, ferestre rotunjite cu bară de titlu albastră și un rând de butoane-gel jos.
Navigare: Bară de „start” plutitoare cu butoane-gel; meniu cu sub-ferestre; pe telefon, rând de butoane-orb jos.
Grilă: Compoziție liberă pe fundal cu bule, ferestre rotunjite plutitoare.
Aranjare: Straturi.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Bounce elastic de 260ms, bule care urcă lent, stele care se aprind la trecerea cursorului.
Interacțiuni caracteristice: Butoane-gel care se apasă; urmă de stele după cursor; ferestre care se pot închide; generator de „temă”.
Tokeni de mișcare: durată implicită 260ms, easing cubic-bezier(.3,1.6,.5,1).
Stări: hover: reflexia coboară și butonul luminează; active: gel apăsat (inset)
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: ferestre plutitoare. Tabletă: două ferestre. Telefon: o fereastră pe ecran, butoane-orb jos, bule reduse.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Culori mate și plate, text mic pe gradient lucios, mai mult de două ferestre mari, fonturi neutre pentru titluri.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Butoane-gel care se apasă; urmă de stele după cursor; ferestre care se pot închide; generator de „temă”. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
