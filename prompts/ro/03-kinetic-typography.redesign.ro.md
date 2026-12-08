# Tipografie Cinetică — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Tipografie Cinetică”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Landing page, Blog. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Cuvintele sunt interfața: litere care se întind, ondulează și reacționează la cursor. Imaginile sunt secundare.
Trăsături definitorii: fonturi variabile, text uriaș, reacție la cursor, marquee, mișcare tipografică.
Atmosferă cromatică: Neon. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Aproape fără imagini; dacă apar, sunt decupaje monocrome tăiate de litere (mask-image).
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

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
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Un cuvânt de 20vw domină primul ecran; textul secundar stă pe o singură linie sub el, iar marquee-ul taie pagina în secțiuni.
Navigare: Linkuri de text uriașe care își schimbă greutatea la hover; pe telefon, listă verticală plină de cuvinte.
Grilă: Grilă liberă, titlurile ocupă lățimea completă, 8 coloane pentru text.
Aranjare: Stivă verticală.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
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
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: cuvânt la 20vw. Tabletă: 16vw. Telefon: 18vw pe două rânduri, efectul de cursor înlocuit de atingere și înclinare prin slider.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Animarea paragrafelor lungi, litere sub 14px în mișcare, contrast scăzut, mai mult de două efecte simultane.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Cuvântul urmărește cursorul (greutate și înclinare); un câmp „scrie cuvântul tău” cu stiluri de mișcare; scramble la hover. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
