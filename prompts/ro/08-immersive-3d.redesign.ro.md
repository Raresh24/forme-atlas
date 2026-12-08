# 3D Imersiv — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „3D Imersiv”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Magazin, Joc în browser, Landing page. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Obiecte și scene cu perspectivă reală, rotite cu mouse-ul sau degetul. Utilizatorul explorează în loc să deruleze.
Trăsături definitorii: perspectivă, rotație la drag, obiecte 3D, lumină, explorare.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Obiecte construite din CSS 3D sau WebGL, texturate cu gradient; fără PNG-uri plate care imită 3D.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Syne (800), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — DM Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.333 → h1 50.5px (fluid, cu clamp()), h2 37.9px, h3 28.4px, h4 21.3px, text 16px, small 12px. Syne ExtraBold pentru titluri la 48–88px, DM Sans pentru etichete; textul rămâne plat, în fața scenei.
Paletă (HEX): Fundal #14161B · Suprafață #1E2128 · Text #F2F0EA · Accent #FF6B2C · Accent 2 #4DD0E1 · Text secundar #A4A8B3.
Contrast: text pe fundal 15.9:1; text pe suprafață 14.1:1; accent pe fundal 6.4:1.
Fundal grafit, accent portocaliu pe fața luminată și turcoaz pe fața din umbră; negru nu e total pentru profunzime.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 6px; bordură 1px solid rgba(242,240,234,.16); umbră 0 40px 80px rgba(0,0,0,.5).
Textură: Lumină pe fețe (gradient 135°) și umbră de contact sub obiecte.
Componente de bază: Stage, Cube, Angle slider, Perspective control, Hotspot.
Tokeni CSS: --bg: #14161B; --surface: #1E2128; --text: #F2F0EA; --accent: #FF6B2C; --accent-2: #4DD0E1; --muted: #A4A8B3.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Un obiect 3D mare în centru pe o scenă întunecată, cu etichete (hotspot) atașate muchiilor și controale de unghi într-o coloană în dreapta.
Navigare: Navigarea e o bară minimală sus; „capitolele” sunt hotspot-uri pe obiect; pe telefon, săgeți mari și puncte de pagină.
Grilă: Scenă centrală de 560px cu perspectivă 1200px; controale în margini.
Aranjare: Straturi.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Rotație cu inerție de 600ms, auto-rotire lentă oprită la interacțiune; transform și opacity doar.
Interacțiuni caracteristice: Rotație prin drag/atingere; slidere pentru unghi X/Y și perspectivă; hotspot-uri care deschid detalii; buton de resetare a camerei.
Tokeni de mișcare: durată implicită 600ms, easing cubic-bezier(.2,.9,.2,1).
Stări: hover: obiectul se înclină spre cursor; drag: rotație directă; active: inerție 600ms
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: scenă + coloană de controale. Tabletă: controalele trec sub scenă. Telefon: scenă la 100% lățime, rotație prin atingere și slidere sub ea.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Obiecte fără alternativă text, auto-rotire nesfârșită, scene pe tot ecranul fără control tastatură, texte rotite 3D.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Rotație prin drag/atingere; slidere pentru unghi X/Y și perspectivă; hotspot-uri care deschid detalii; buton de resetare a camerei. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
