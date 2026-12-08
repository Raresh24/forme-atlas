# Claymorphism — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Claymorphism”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Educație, Landing page, Magazin, SaaS, Joc în browser. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Forme umflate, ca din plastilină, cu lumină interioară și umbre moi. Interfața pare gata să fie apăsată cu degetul.
Trăsături definitorii: forme umflate, umbră interioară, pastel, rotunjire mare, butoane care se strivesc.
Atmosferă cromatică: Pastel. Formă: Rotunjit. Temă: luminoasă.
Direcția imaginilor: Obiecte 3D de argilă (sfere, inimi, nori) cu lumină interioară; fără fotografii dure.
Direcția trebuie să se vadă din primul ecran, fără explicații.

## C. Sistem de design
Tipografie: titluri — Fredoka (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Nunito (500), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 17px, raport 1.25 → h1 41.5px (fluid, cu clamp()), h2 33.2px, h3 26.6px, h4 21.3px, text 17px, small 13.6px. Fredoka 600 la 36–64px, Nunito 500 la 17px; litere rotunjite, fără majuscule agresive.
Paletă (HEX): Fundal #FDE7E1 · Suprafață #FFF3EE · Text #3A2A35 · Accent #FF7A59 · Accent 2 #7A8CFF · Text secundar #7B6470.
Contrast: text pe fundal 11.3:1; text pe suprafață 12.4:1; accent pe fundal 2.2:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Piersică pastel, corai cald, albastru-liliac, verde mentă; text maro-prună închis pentru contrast.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 32px; bordură none; umbră 12px 12px 24px rgba(160,90,80,.28), -8px -8px 18px rgba(255,255,255,.85), inset -6px -6px 12px rgba(160,90,80,.18), inset 6px 6px 12px rgba(255,255,255,.9).
Textură: Trei umbre: ambientală, lumină sus-stânga și două interioare pentru volum.
Componente de bază: Puffy button, Clay card, Squish toggle, Blob icon, Slider.
Tokeni CSS: --bg: #FDE7E1; --surface: #FFF3EE; --text: #3A2A35; --accent: #FF7A59; --accent-2: #7A8CFF; --muted: #7B6470.
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Un erou cu un buton uriaș umflat și trei carduri-argilă sub el; pictograme „blob” plutesc ușor în jur.
Navigare: Bară cu pastile umflate; elementul activ se „scufundă”; pe telefon, tab-bar jos cu pictograme blob.
Grilă: Carduri umflate pe 2–3 coloane, goluri de 24px.
Aranjare: Grilă.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Strivire elastică de 220ms; obiecte care plutesc 4–6s; ușor wobble la încărcare.
Interacțiuni caracteristice: Butoane care se strivesc; slider care umflă un obiect; comutator-pastilă; carduri care se răstoarnă la atingere.
Tokeni de mișcare: durată implicită 220ms, easing cubic-bezier(.3,1.6,.5,1).
Stări: hover: se umflă 2%; active: se strivește (scale .94, umbre interioare mai adânci)
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: trei carduri în rând. Tabletă: două coloane. Telefon: o coloană, umbre reduse (două straturi), butoane la 56px.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Colțuri drepte, negru pur, umbre dure, text mic pe suprafețe umflate, mai mult de trei culori de fundal.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Butoane care se strivesc; slider care umflă un obiect; comutator-pastilă; carduri care se răstoarnă la atingere. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
