# Skeuomorfism Hardware — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Skeuomorfism Hardware”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Joc în browser, SaaS, Portofoliu, Educație. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Butoane, potențiometre, LED-uri și faders ca pe un aparat real. Interfața invită la atingere și la experimentare.
Trăsături definitorii: potențiometre, faders, LED-uri, metal periat, bevel, ecran VU.
Atmosferă cromatică: Întunecat. Formă: Rotunjit. Temă: întunecată.
Direcția imaginilor: Controale desenate din CSS/SVG, texturi de metal; fără fotografii de produs.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Big Shoulders Display (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — DM Mono (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scară: bază 15px, raport 1.25 → h1 36.6px (fluid, cu clamp()), h2 29.3px, h3 23.4px, h4 18.8px, text 15px, small 12px. Big Shoulders Display 700 în majuscule pentru etichete de panou, DM Mono 14px pentru valori; text gravat.
Paletă (HEX): Fundal #2B2B2E · Suprafață #3A3A3F · Text #EDEDED · Accent #FF5A1F · Accent 2 #3DDC84 · Text secundar #A8A8B0.
Contrast: text pe fundal 12.1:1; text pe suprafață 9.7:1; accent pe fundal 4.5:1.
Antracit metalic, portocaliu pentru accente active, verde pentru semnale; text gri-deschis.
Spațiere: unitate 8px (multipli); densitate: densă.
Forme și borduri: rază 12px; bordură 1px solid #1A1A1D; umbră inset 0 1px 0 rgba(255,255,255,.12), 0 6px 14px rgba(0,0,0,.5).
Textură: Metal periat (repeating-linear-gradient), șuruburi, rainuri; LED-uri cu glow.
Componente de bază: Knob, Fader, LED, VU meter, Toggle switch.
Tokeni CSS: --bg: #2B2B2E; --surface: #3A3A3F; --text: #EDEDED; --accent: #FF5A1F; --accent-2: #3DDC84; --muted: #A8A8B0.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Un panou de mixer: patru faders, două potențiometre mari, un ecran VU și un rând de butoane cu LED sub un titlu de aparat.
Navigare: Selector de canale cu butoane LED; pe telefon, un singur modul pe ecran cu săgeți.
Grilă: Panou de aparat pe 12 coloane, module de 120–240px, rânduri de fader.
Aranjare: Grilă.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Faders și potențiometre cu inerție de 160ms, VU cu balistică reală, LED-uri care pâlpâie scurt.
Interacțiuni caracteristice: Potențiometre rotite prin drag; faders trași; butoane cu LED; ecran VU live; sunet opțional prin Web Audio, oprit implicit.
Tokeni de mișcare: durată implicită 160ms, easing cubic-bezier(.3,0,.2,1).
Stări: active: butonul intră 2px; LED-ul aferent se aprinde; focus: contur portocaliu
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: panou de 12 coloane. Tabletă: două rânduri de module. Telefon: un modul pe ecran, controale la 56px, glisare între module.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Texturi foto de metal grele, controale fără acces din tastatură, sunete automate, text mic gravat fără contrast.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Potențiometre rotite prin drag; faders trași; butoane cu LED; ecran VU live; sunet opțional prin Web Audio, oprit implicit. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
