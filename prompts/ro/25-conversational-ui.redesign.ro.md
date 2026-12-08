# Interfață Conversațională — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Interfață Conversațională”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: SaaS, Magazin, Educație, Landing page. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Interfața e o conversație: întrebări scurte, răspunsuri rapide și carduri care apar în flux. Utilizatorul nu completează formulare, vorbește.
Trăsături definitorii: bule de chat, răspunsuri rapide, carduri în flux, indicator de scriere, pas cu pas.
Atmosferă cromatică: Pastel. Formă: Rotunjit. Temă: luminoasă.
Direcția imaginilor: Avatar rotund simplu, pictograme mici în carduri; fără ilustrații mari în flux.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Onest (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Onest (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.2 → h1 33.2px (fluid, cu clamp()), h2 27.6px, h3 23px, h4 19.2px, text 16px, small 13.3px. Onest 16px pentru mesaje, 700 pentru titluri de card; mesajele scurte, sub 120 de caractere.
Paletă (HEX): Fundal #E3F3EA · Suprafață #FFFFFF · Text #12281F · Accent #0B7A55 · Accent 2 #F59E0B · Text secundar #4F655A.
Contrast: text pe fundal 13.5:1; text pe suprafață 15.6:1; accent pe fundal 4.7:1.
Fundal verde-mentă foarte deschis, bule albe pentru agent, verde-pădure pentru utilizator, chihlimbar pentru avertismente.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 20px; bordură 1px solid rgba(27,34,54,.08); umbră 0 2px 8px rgba(27,34,54,.08).
Textură: Fără texturi; bule plate cu colțul apropiat de emițător mai mic.
Componente de bază: Bubble, Quick reply, Typing dots, Choice card, Composer.
Tokeni CSS: --bg: #E3F3EA; --surface: #FFFFFF; --text: #12281F; --accent: #0B7A55; --accent-2: #F59E0B; --muted: #4F655A.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: O fereastră de conversație centrată cu antet de agent, bule alternate și, în fluxul mesajelor, un card de alegere cu trei planuri; un compozitor jos.
Navigare: Fără meniu clasic: sugestii de acțiuni rapide sub compozitor și un buton „începe din nou”; pe telefon, ecran complet.
Grilă: Coloană de conversație de 560px, carduri de 100% din coloană.
Aranjare: Stivă verticală.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Mesaje cu slide de 8px și fade de 280ms, puncte de „scrie…” 1.2s; scroll automat la capăt.
Interacțiuni caracteristice: Flux real: botul întreabă, utilizatorul alege răspunsuri rapide sau scrie, apar carduri cu planuri; istoric derulabil; editare ultim răspuns.
Tokeni de mișcare: durată implicită 280ms, easing cubic-bezier(.2,.8,.2,1).
Stări: mesaj nou: apare cu slide de 8px; hover pe răspuns rapid: umplere; focus: contur albastru
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: fereastră de 560px centrată cu panou de rezumat lateral. Tabletă: fără panou lateral. Telefon: conversație pe tot ecranul, compozitor lipit jos.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Mesaje lungi, botul care nu poate fi ocolit, fără opțiune de contact uman, animații care întârzie răspunsul.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Flux real: botul întreabă, utilizatorul alege răspunsuri rapide sau scrie, apar carduri cu planuri; istoric derulabil; editare ultim răspuns. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
