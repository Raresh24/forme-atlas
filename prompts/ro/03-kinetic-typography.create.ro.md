# Tipografie Cinetică — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Tipografie Cinetică”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Landing page, Blog. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Cuvintele sunt interfața: litere care se întind, ondulează și reacționează la cursor. Imaginile sunt secundare.
Trăsături definitorii: fonturi variabile, text uriaș, reacție la cursor, marquee, mișcare tipografică.
Atmosferă cromatică: Neon. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Aproape fără imagini; dacă apar, sunt decupaje monocrome tăiate de litere (mask-image).
Direcția trebuie să se vadă din primul ecran, fără explicații.

## C. Sistem de design
Tipografie: titluri — Bricolage Grotesque (800), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — DM Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 18px, raport 1.5 → h1 91.1px (fluid, cu clamp()), h2 60.8px, h3 40.5px, h4 27px, text 18px, small 12px. Font variabil cu axă de greutate (200–800); titluri la 12–20vw, corp 18px; spațiere ajustată dinamic la hover.
Paletă (HEX): Fundal #0E0E10 · Suprafață #17171A · Text #F5F2EA · Accent #D7FF3A · Accent 2 #FF4D8D · Text secundar #A3A3A8.
Contrast: text pe fundal 17.2:1; text pe suprafață 16:1; accent pe fundal 16.8:1.
Fundal aproape negru, text crem, un lime acid pentru cuvântul activ și un roz pentru erori sau accente rare.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 999px; bordură 1px solid #F5F2EA; umbră none.
Textură: Fără texturi; mărimea și greutatea fontului sunt textura.
Componente de bază: Hero word, Marquee, Weight slider, Text scrambler, Pill CTA.
Tokeni CSS: --bg: #0E0E10; --surface: #17171A; --text: #F5F2EA; --accent: #D7FF3A; --accent-2: #FF4D8D; --muted: #A3A3A8.
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Un cuvânt de 20vw domină primul ecran; textul secundar stă pe o singură linie sub el, iar marquee-ul taie pagina în secțiuni.
Navigare: Linkuri de text uriașe care își schimbă greutatea la hover; pe telefon, listă verticală plină de cuvinte.
Grilă: Grilă liberă, titlurile ocupă lățimea completă, 8 coloane pentru text.
Aranjare: Stivă verticală.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Mișcare pe transform și font-variation-settings, 420ms cu ease-out lung; marquee de 30s per buclă.
Interacțiuni caracteristice: Cuvântul urmărește cursorul (greutate și înclinare); un câmp „scrie cuvântul tău” cu stiluri de mișcare; scramble la hover.
Tokeni de mișcare: durată implicită 420ms, easing cubic-bezier(.16,1,.3,1).
Stări: hover: greutatea fontului urcă la 800 și literele se despart; focus: contur lime
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: cuvânt la 20vw. Tabletă: 16vw. Telefon: 18vw pe două rânduri, efectul de cursor înlocuit de atingere și înclinare prin slider.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Animarea paragrafelor lungi, litere sub 14px în mișcare, contrast scăzut, mai mult de două efecte simultane.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Cuvântul urmărește cursorul (greutate și înclinare); un câmp „scrie cuvântul tău” cu stiluri de mișcare; scramble la hover. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
