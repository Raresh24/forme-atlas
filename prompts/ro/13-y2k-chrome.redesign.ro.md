# Y2K Chrome — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Y2K Chrome”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, Portofoliu, Magazin, Joc în browser. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Optimismul începutului de mileniu: crom lucios, bule, stele și butoane de sticlă. Viitorul așa cum era imaginat în 2001.
Trăsături definitorii: crom, gradient lucios, bule, stele, butoane glossy, culori electrice.
Atmosferă cromatică: Vii. Formă: Rotunjit. Temă: luminoasă.
Direcția imaginilor: Orbi, bule și stele randate din gradient; texturi de metal; fotografii în ferestre rotunjite.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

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
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Titlu cromat în centru, un orb lucios în spate, ferestre rotunjite cu bară de titlu albastră și un rând de butoane-gel jos.
Navigare: Bară de „start” plutitoare cu butoane-gel; meniu cu sub-ferestre; pe telefon, rând de butoane-orb jos.
Grilă: Compoziție liberă pe fundal cu bule, ferestre rotunjite plutitoare.
Aranjare: Straturi.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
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
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: ferestre plutitoare. Tabletă: două ferestre. Telefon: o fereastră pe ecran, butoane-orb jos, bule reduse.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Culori mate și plate, text mic pe gradient lucios, mai mult de două ferestre mari, fonturi neutre pentru titluri.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Butoane-gel care se apasă; urmă de stele după cursor; ferestre care se pot închide; generator de „temă”. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
