# Spotlight Cursor — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Spotlight Cursor”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Landing page, Joc în browser. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Totul stă în întuneric până când cursorul îl luminează. Descoperirea devine mecanismul principal.
Trăsături definitorii: lanternă, mască, cursor, conținut ascuns, întuneric, descoperire.
Atmosferă cromatică: Întunecat. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Pictograme și forme vectoriale ascunse; fotografii care apar prin mască.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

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
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Un titlu vizibil sus, o grilă de nouă carduri cu conținut ascuns care apare în raza lanternei și un slider de rază jos.
Navigare: Meniu vizibil mereu, discret; „arată tot” pentru a opri efectul; pe telefon, lanterna urmărește degetul.
Grilă: Scenă pe toată lățimea cu 6–9 obiecte ascunse; text principal mereu vizibil.
Aranjare: Centrat.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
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
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: lanternă la cursor. Tabletă: la atingere. Telefon: lanternă cu rază de 120px care urmărește degetul + buton „arată tot”.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Informații esențiale ascunse, imposibil de folosit fără mouse, lumină prea îngustă, text lung în întuneric.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Lanternă care urmărește cursorul sau degetul; slider de rază; comutator „arată tot”; ținte ascunse de găsit. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
