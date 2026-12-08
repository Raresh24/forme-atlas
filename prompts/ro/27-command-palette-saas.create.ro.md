# SaaS cu Paletă de Comenzi — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „SaaS cu Paletă de Comenzi”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: SaaS, Dashboard, Landing page. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Totul se face cu tastatura: o paletă de comenzi ⌘K, linii subțiri și o interfață care se retrage din calea utilizatorului.
Trăsături definitorii: paletă de comenzi, scurtături, linii subțiri, densitate medie, focus clar, temă dublă.
Atmosferă cromatică: Monocrom / neutru. Formă: Rotunjit. Temă: luminoasă / întunecată.
Direcția imaginilor: Fără ilustrații mari; capturi de produs în cadre fine; pictograme liniare de 16px.
Direcția trebuie să se vadă din primul ecran, fără explicații.

## C. Sistem de design
Tipografie: titluri — Inter Tight (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Inter (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 14px, raport 1.2 → h1 29px (fluid, cu clamp()), h2 24.2px, h3 20.2px, h4 16.8px, text 14px, small 11.7px. Inter Tight 600 pentru titluri la 20–40px, Inter 14px pentru UI, JetBrains Mono pentru chip-uri kbd.
Paletă (HEX): Fundal #FAFAFB · Suprafață #FFFFFF · Text #14151A · Accent #5B5BD6 · Accent 2 #12A594 · Text secundar #60646C.
Mod întunecat: Fundal #0C0C0F · Suprafață #16161B · Text #EDEDEF · Accent #8E8EF0 · Accent 2 #3DD6C3 · Text secundar #9B9BA5.
Contrast: text pe fundal 17.5:1; text pe suprafață 18.2:1; accent pe fundal 5.1:1.
Alb-rece sau negru-moale, un indigo pentru focus și acțiuni, un turcoaz pentru succes; gri pentru restul.
Spațiere: unitate 4px (multipli); densitate: medie.
Forme și borduri: rază 10px; bordură 1px solid rgba(20,21,26,.10); umbră 0 8px 30px rgba(20,21,26,.12).
Textură: Fără texturi; lumină discretă de margine sus pe suprafețe ridicate.
Componente de bază: Command palette, Kbd chip, List row, Detail panel, Toast.
Tokeni CSS: --bg: #FAFAFB; --surface: #FFFFFF; --text: #14151A; --accent: #5B5BD6; --accent-2: #12A594; --muted: #60646C.
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Un tablou de sarcini în trei coloane (rail, listă, detalii) și, deasupra, paleta de comenzi centrată cu rezultate grupate.
Navigare: Navigare principală prin ⌘K și rail; scurtături G apoi I (inbox) ș.a.; pe telefon, buton de căutare care deschide paleta.
Grilă: Rail 220px + listă 360px + panou de detalii; paleta centrată de 560px.
Aranjare: Centrat.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Doar 140ms pentru deschiderea paletei și evidențiere; fără mișcări decorative.
Interacțiuni caracteristice: Paletă reală: filtrează comenzile, navighează cu săgeți, Enter execută (schimbă tema, creează sarcină, mută sarcină); chip-uri de scurtături.
Tokeni de mișcare: durată implicită 140ms, easing cubic-bezier(.2,0,0,1).
Stări: focus: inel indigo de 2px; rând activ evidențiat; scurtături afișate în chip-uri kbd
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: trei coloane + paletă. Tabletă: rail ascuns, două coloane. Telefon: o coloană, paleta pe tot ecranul, scurtături ascunse.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Funcții doar cu mouse, scurtături fără indicii vizibile, mai mult de un accent, ilustrații de stoc, modale suprapuse.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Paletă reală: filtrează comenzile, navighează cu săgeți, Enter execută (schimbă tema, creează sarcină, mută sarcină); chip-uri de scurtături. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
