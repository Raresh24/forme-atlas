# Art Deco Luxe — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Art Deco Luxe”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, Magazin, Portofoliu, Blog. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Simetrie, aur pe verde-nocturn și ornamente geometrice în evantai. Eleganță care promite o seară lungă.
Trăsături definitorii: simetrie, aur, evantaie, linii paralele, majuscule înalte, rame ornate.
Atmosferă cromatică: Metalic / lux. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Ilustrații geometrice aurii (evantaie, soare, scări), fotografii în rame cu colțuri tăiate.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Cinzel (700), fallback Georgia, "Times New Roman", serif; text — Josefin Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 17px, raport 1.333 → h1 53.7px (fluid, cu clamp()), h2 40.3px, h3 30.2px, h4 22.7px, text 17px, small 12.8px. Cinzel 700 la 36–64px cu spațiere largă, Josefin Sans 17px pentru text; majuscule înalte pentru etichete.
Paletă (HEX): Fundal #101820 · Suprafață #1A2A33 · Text #F3E9D2 · Accent #C9A24B · Accent 2 #2E8B7A · Text secundar #B3A98F.
Contrast: text pe fundal 14.8:1; text pe suprafață 12.2:1; accent pe fundal 7.5:1.
Verde-nocturn, aur antic, crem cald și un verde-jad pentru acțiuni secundare.
Spațiere: unitate 8px (multipli); densitate: medie.
Forme și borduri: rază 0; bordură 1px solid #C9A24B; umbră 0 0 0 4px #101820, 0 0 0 5px #C9A24B.
Textură: Linii aurii paralele, evantaie SVG în colțuri, fundal verde-nocturn plat.
Componente de bază: Framed card, Fan ornament, Gold rule, Stepper, Engraved button.
Tokeni CSS: --bg: #101820; --surface: #1A2A33; --text: #F3E9D2; --accent: #C9A24B; --accent-2: #2E8B7A; --muted: #B3A98F.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Titlu centrat sub un evantai auriu, o rezervare în trei pași într-o ramă cu colțuri tăiate și panouri decorative simetrice pe margini.
Navigare: Bară centrată cu linkuri separate de romburi aurii; pe telefon, meniu cu linii paralele aurii.
Grilă: Simetrie axială: coloană centrală de 760px, panouri laterale decorative.
Aranjare: Centrat.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Linii care se extind simetric (400ms), aurul care strălucește lent; fără mișcări bruște.
Interacțiuni caracteristice: Rezervare în trei pași cu stepper; ramă care se desenează la hover; galerie cu carduri în evantai.
Tokeni de mișcare: durată implicită 400ms, easing cubic-bezier(.4,0,.2,1).
Stări: hover: aurul se luminează, linia dublă se extinde; active: umplere aurie de 100ms
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: panouri decorative laterale. Tabletă: panouri ascunse, evantai peste titlu. Telefon: ramă pe toată lățimea, stepper vertical.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Asimetrie, pastel, aur lucios plat pe text mic, ornamente peste conținut, mai mult de o culoare metalică.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Rezervare în trei pași cu stepper; ramă care se desenează la hover; galerie cu carduri în evantai. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
