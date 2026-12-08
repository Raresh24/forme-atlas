# Gradient cu Grăunte — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Gradient cu Grăunte”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Landing page, Blog, Magazin. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Gradiente calde cu zgomot de film și o serifă elegantă. Digital, dar cu senzația unei fotografii pe hârtie.
Trăsături definitorii: zgomot, gradiente calde, serif, aer, centrat, fotografic.
Atmosferă cromatică: Pastel. Formă: Rotunjit. Temă: luminoasă.
Direcția imaginilor: Gradiente generate cu grăunte; fotografii cu lumină caldă și grăunte de film aplicat.
Direcția trebuie să se vadă din primul ecran, fără explicații.

## C. Sistem de design
Tipografie: titluri — Instrument Serif (400), fallback Georgia, "Times New Roman", serif; text — Instrument Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 17px, raport 1.414 → h1 68px (fluid, cu clamp()), h2 48.1px, h3 34px, h4 24px, text 17px, small 12px. Instrument Serif 400 la 64–120px (italic pentru cuvinte-cheie), Instrument Sans 17px pentru text.
Paletă (HEX): Fundal #FBF3EA · Suprafață #FFFFFF · Text #2A1A14 · Accent #E8553D · Accent 2 #7A5CFA · Text secundar #6F5C52.
Contrast: text pe fundal 15.2:1; text pe suprafață 16.7:1; accent pe fundal 3.3:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Piersică, coral, violet și crem; text maro-închis; fiecare card are propriul gradient radial.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 24px; bordură none; umbră 0 20px 50px rgba(232,85,61,.18).
Textură: Zgomot SVG feTurbulence la 10–14% overlay peste gradiente radiale.
Componente de bază: Grain hero, Gradient card, Serif quote, Pill button, Marquee strip.
Tokeni CSS: --bg: #FBF3EA; --surface: #FFFFFF; --text: #2A1A14; --accent: #E8553D; --accent-2: #7A5CFA; --muted: #6F5C52.
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Titlu serif mare în centru peste un gradient radial cald cu grăunte, un rând de trei carduri-gradient și o citare într-un panou lat.
Navigare: Bară minimală cu logo serif și trei linkuri; la derulare devine pastilă; pe telefon, un meniu cu litere mari.
Grilă: Compoziție centrată, panouri late de 960px, mult spațiu vertical.
Aranjare: Centrat.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Gradiente care derivă lent (20–30s), reveal de 420ms; grăuntele este static ca să nu obosească.
Interacțiuni caracteristice: Generator de gradient: alegi culori, mărimea grăuntelui și copiezi CSS; carduri cu gradient care urmărește cursorul.
Tokeni de mișcare: durată implicită 420ms, easing cubic-bezier(.3,.7,.2,1).
Stări: hover: gradientul se mută, grăuntele rămâne fix; focus: contur închis de 2px
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: hero + trei carduri. Tabletă: carduri în două coloane. Telefon: o coloană, grăunte la 8% pentru performanță, titlu la 56px.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Grăunte peste text mic, gradiente reci neonate, umbre dure, mai mult de trei culori într-un gradient, fonturi geometrice.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Generator de gradient: alegi culori, mărimea grăuntelui și copiezi CSS; carduri cu gradient care urmărește cursorul. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
