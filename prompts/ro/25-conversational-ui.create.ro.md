# Interfață Conversațională — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Interfață Conversațională”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: SaaS, Magazin, Educație, Landing page. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Interfața e o conversație: întrebări scurte, răspunsuri rapide și carduri care apar în flux. Utilizatorul nu completează formulare, vorbește.
Trăsături definitorii: bule de chat, răspunsuri rapide, carduri în flux, indicator de scriere, pas cu pas.
Atmosferă cromatică: Pastel. Formă: Rotunjit. Temă: luminoasă.
Direcția imaginilor: Avatar rotund simplu, pictograme mici în carduri; fără ilustrații mari în flux.
Direcția trebuie să se vadă din primul ecran, fără explicații.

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
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: O fereastră de conversație centrată cu antet de agent, bule alternate și, în fluxul mesajelor, un card de alegere cu trei planuri; un compozitor jos.
Navigare: Fără meniu clasic: sugestii de acțiuni rapide sub compozitor și un buton „începe din nou”; pe telefon, ecran complet.
Grilă: Coloană de conversație de 560px, carduri de 100% din coloană.
Aranjare: Stivă verticală.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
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
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: fereastră de 560px centrată cu panou de rezumat lateral. Tabletă: fără panou lateral. Telefon: conversație pe tot ecranul, compozitor lipit jos.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Mesaje lungi, botul care nu poate fi ocolit, fără opțiune de contact uman, animații care întârzie răspunsul.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Flux real: botul întreabă, utilizatorul alege răspunsuri rapide sau scrie, apar carduri cu planuri; istoric derulabil; editare ultim răspuns. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
