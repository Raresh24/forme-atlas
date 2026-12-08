# Wabi-Sabi Minimal — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Wabi-Sabi Minimal”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Blog, Magazin, Landing page. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Spațiu gol folosit conștient, imperfecțiune caldă și ritm lent. Liniștea vine din ce lipsește.
Trăsături definitorii: spațiu negativ, text vertical, pământuri calde, asimetrie liniștită, ritm lent.
Atmosferă cromatică: Pământ. Formă: Organic. Temă: luminoasă / întunecată.
Direcția imaginilor: O singură imagine pe ecran, fotografii naturale cu lumină moale, obiecte imperfecte; fără colaje.
Direcția trebuie să se vadă din primul ecran, fără explicații.

## C. Sistem de design
Tipografie: titluri — Cormorant Garamond (500), fallback Georgia, "Times New Roman", serif; text — Karla (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 17px, raport 1.333 → h1 53.7px (fluid, cu clamp()), h2 40.3px, h3 30.2px, h4 22.7px, text 17px, small 12.8px. Cormorant Garamond 500 la 40–72px (uneori vertical), Karla 16px pentru text; spațiere generoasă, fără majuscule groase.
Paletă (HEX): Fundal #EFEBE4 · Suprafață #F7F4EE · Text #2B2824 · Accent #8C4A2F · Accent 2 #5B6B5A · Text secundar #6E675E.
Mod întunecat: Fundal #1B1916 · Suprafață #24211D · Text #EDE8DF · Accent #D08A68 · Accent 2 #9DB09B · Text secundar #B2AA9D.
Contrast: text pe fundal 12.3:1; text pe suprafață 13.4:1; accent pe fundal 5.6:1.
Crem de hârtie, cărbune cald, ruginiu stins și verde-salvie; mod nocturn cu maro adânc.
Spațiere: unitate 12px (multipli); densitate: foarte aerisită.
Forme și borduri: rază 2px; bordură 1px solid rgba(43,40,36,.18); umbră none.
Textură: Hârtie caldă cu zgomot discret; o linie de cerneală imperfectă ca separator.
Componente de bază: Vertical title, Ink line, Quiet card, Slow reveal, Season switch.
Tokeni CSS: --bg: #EFEBE4; --surface: #F7F4EE; --text: #2B2824; --accent: #8C4A2F; --accent-2: #5B6B5A; --muted: #6E675E.
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Un titlu vertical la dreapta, un singur paragraf scurt la stânga jos, o fotografie mare cu mult aer în jur și o linie de cerneală.
Navigare: Trei linkuri mici vertical pe margine; la derulare apar doar când e nevoie; pe telefon, un singur cuvânt „Meniu”.
Grilă: Margini de 10–15% din lățime; conținut pe 5 din 12 coloane, mult aer.
Aranjare: Asimetric calm.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Reveal lent (900ms) și rare; fără parallax; dispoziția se schimbă cu sezonul, nu cu efecte.
Interacțiuni caracteristice: Comutator de sezon care schimbă lent paleta; text care apare lent la derulare; sunet opțional de ceainic dezactivat implicit.
Tokeni de mișcare: durată implicită 900ms, easing cubic-bezier(.25,.1,.25,1).
Stări: hover: opacitatea crește lent (900ms); focus: subliniere groasă; active: nicio animație agresivă
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: margini largi, titlu vertical. Tabletă: margini de 8%. Telefon: titlul devine orizontal, o imagine pe ecran, margini de 20px.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Mai mult de un element focal pe ecran, culori saturate, carduri cu umbre, icon-uri decorative, mai mult de două fonturi.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Comutator de sezon care schimbă lent paleta; text care apare lent la derulare; sunet opțional de ceainic dezactivat implicit. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
