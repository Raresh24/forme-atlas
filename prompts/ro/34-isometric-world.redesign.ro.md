# Lume Izometrică — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Lume Izometrică”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, Educație, Joc în browser, SaaS. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Blocuri și scene la 30°, ca într-un oraș-machetă. Informația devine o lume care poate fi construită.
Trăsături definitorii: proiecție izometrică, blocuri, culori plate, umbre lungi, scene miniatură.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Scene construite din CSS/SVG; fără fotografii; ilustrații cu proiecție consecventă.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Rubik (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Rubik (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.25 → h1 39.1px (fluid, cu clamp()), h2 31.3px, h3 25px, h4 20px, text 16px, small 12.8px. Rubik 700 la 32–56px, Rubik 400 la 16px; etichete mici atașate de clădiri cu un pin.
Paletă (HEX): Fundal #ECE6FF · Suprafață #FFFFFF · Text #14213D · Accent #FF6B6B · Accent 2 #4D96FF · Text secundar #5E5A85.
Contrast: text pe fundal 13.2:1; text pe suprafață 16:1; accent pe fundal 2.3:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Fundal lavandă foarte deschis, clădiri în coral, albastru, galben și verde; trei nuanțe pe fiecare culoare.
Spațiere: unitate 8px (multipli); densitate: medie.
Forme și borduri: rază 4px; bordură none; umbră 12px 14px 0 rgba(20,33,61,.12).
Textură: Fețe cu trei nuanțe (sus, stânga, dreapta) pe culoare; umbre lungi la 30°.
Componente de bază: Iso tile, Building block, Tool palette, Label pin, Stat tower.
Tokeni CSS: --bg: #ECE6FF; --surface: #FFFFFF; --text: #14213D; --accent: #FF6B6B; --accent-2: #4D96FF; --muted: #5E5A85.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: O scenă izometrică de oraș 6×6 în centru, o paletă de construcții în stânga și statistici (turnuri) în dreapta.
Navigare: Navigare prin „clădiri” din scenă și un meniu clasic redundant pentru accesibilitate; pe telefon, scena e mai mică.
Grilă: Scenă izometrică (rotateX 60°, rotateZ 45°) cu celule de 64px; text în afara scenei.
Aranjare: Straturi.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Blocuri care se ridică (280ms, bounce), oraș care „respiră” 5s; fără rotații bruște.
Interacțiuni caracteristice: Construiești orașul: alegi o clădire din paletă și o plasezi pe grilă; statisticile se actualizează; ștergere și resetare.
Tokeni de mișcare: durată implicită 280ms, easing cubic-bezier(.3,1.4,.5,1).
Stări: hover: blocul se ridică 8px; active: se așază cu bounce; focus: contur galben
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: scenă 6×6 + panouri laterale. Tabletă: panouri sub scenă. Telefon: scenă 5×5 la 100% lățime, paletă ca bară orizontală.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Proiecție mixtă (perspectivă + izometric), text în scenă rotit, umbre blur, mai mult de patru culori de bază.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Construiești orașul: alegi o clădire din paletă și o plasezi pe grilă; statisticile se actualizează; ștergere și resetare. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
