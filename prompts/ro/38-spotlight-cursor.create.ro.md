# Spotlight Cursor — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Spotlight Cursor”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Landing page, Joc în browser. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Totul stă în întuneric până când cursorul îl luminează. Descoperirea devine mecanismul principal.
Trăsături definitorii: lanternă, mască, cursor, conținut ascuns, întuneric, descoperire.
Atmosferă cromatică: Întunecat. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Pictograme și forme vectoriale ascunse; fotografii care apar prin mască.
Direcția trebuie să se vadă din primul ecran, fără explicații.

## C. Sistem de design
Tipografie: titluri — Familjen Grotesk (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Inter (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 17px, raport 1.333 → h1 53.7px (fluid, cu clamp()), h2 40.3px, h3 30.2px, h4 22.7px, text 17px, small 12.8px. Familjen Grotesk 600 la 44–96px, Inter 17px; textul esențial e mereu lizibil, nu doar în lanternă.
Paletă (HEX): Fundal #07070A · Suprafață #111116 · Text #F2F2F5 · Accent #FFD166 · Accent 2 #EF476F · Text secundar #9A9AA8.
Contrast: text pe fundal 18:1; text pe suprafață 16.8:1; accent pe fundal 14:1.
Negru-albăstrui, alb rece, galben cald pentru lumină și roz pentru ținte ascunse.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 6px; bordură 1px solid rgba(242,242,245,.12); umbră none.
Textură: Mască radial-gradient care urmărește cursorul; conținut la 8% opacitate în întuneric.
Componente de bază: Spotlight, Hidden card, Radius slider, Reveal grid, Hint chip.
Tokeni CSS: --bg: #07070A; --surface: #111116; --text: #F2F2F5; --accent: #FFD166; --accent-2: #EF476F; --muted: #9A9AA8.
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Un titlu vizibil sus, o grilă de nouă carduri cu conținut ascuns care apare în raza lanternei și un slider de rază jos.
Navigare: Meniu vizibil mereu, discret; „arată tot” pentru a opri efectul; pe telefon, lanterna urmărește degetul.
Grilă: Scenă pe toată lățimea cu 6–9 obiecte ascunse; text principal mereu vizibil.
Aranjare: Centrat.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Urmărirea cursorului la 120ms cu easing; fără mișcare când e dezactivată sau cu mișcare redusă.
Interacțiuni caracteristice: Lanternă care urmărește cursorul sau degetul; slider de rază; comutator „arată tot”; ținte ascunse de găsit.
Tokeni de mișcare: durată implicită 120ms, easing cubic-bezier(.2,.8,.2,1).
Stări: hover: zona din jurul cursorului se luminează; focus (tastatură): elementul se luminează complet
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: lanternă la cursor. Tabletă: la atingere. Telefon: lanternă cu rază de 120px care urmărește degetul + buton „arată tot”.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Informații esențiale ascunse, imposibil de folosit fără mouse, lumină prea îngustă, text lung în întuneric.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Lanternă care urmărește cursorul sau degetul; slider de rază; comutator „arată tot”; ținte ascunse de găsit. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
