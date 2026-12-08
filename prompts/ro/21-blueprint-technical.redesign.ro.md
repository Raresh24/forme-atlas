# Plan Tehnic (Blueprint) — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Plan Tehnic (Blueprint)”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, SaaS, Educație, Dashboard, Landing page. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Albastru de copie heliografică, linii fine, cote și adnotări. Interfața arată ca desenul unei mașini în curs de proiectare.
Trăsături definitorii: linii fine, cote, adnotări, albastru blueprint, grilă milimetrică, scheme.
Atmosferă cromatică: Monocrom / neutru. Formă: Unghiular. Temă: întunecată.
Direcția imaginilor: Desene vectoriale: planuri, secțiuni, vederi explodate; nicio fotografie.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Barlow Condensed (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Share Tech Mono (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scară: bază 16px, raport 1.25 → h1 39.1px (fluid, cu clamp()), h2 31.3px, h3 25px, h4 20px, text 16px, small 12.8px. Barlow Condensed 600 în majuscule pentru titluri, Share Tech Mono 14px pentru adnotări și valori.
Paletă (HEX): Fundal #0A3A73 · Suprafață #0E4A8F · Text #E8F1FF · Accent #FFD84D · Accent 2 #7FD6FF · Text secundar #A9C4E8.
Contrast: text pe fundal 9.9:1; text pe suprafață 7.7:1; accent pe fundal 8.1:1.
Albastru de blueprint, linii albe-albăstrui și accent galben pentru elementul selectat.
Spațiere: unitate 8px (multipli); densitate: foarte densă.
Forme și borduri: rază 0; bordură 1px solid rgba(232,241,255,.6); umbră none.
Textură: Grilă milimetrică de 8px și 64px (linii la 8% și 16%); linii punctate pentru cote.
Componente de bază: Title block, Dimension line, Callout, Layer toggle, Measure tool.
Tokeni CSS: --bg: #0A3A73; --surface: #0E4A8F; --text: #E8F1FF; --accent: #FFD84D; --accent-2: #7FD6FF; --muted: #A9C4E8.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: O planșă cu un obiect desenat în vedere de sus, linii de cotă în jurul lui, coloană de note în dreapta și un cartuș cu titlu jos.
Navigare: Index de planșe în margine (A1, A2…), cartuș cu numele paginii; pe telefon, listă de planșe în meniu.
Grilă: Planșă cu cartuș: zonă de desen + coloană de adnotări.
Aranjare: Grilă.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Linii care se „desenează” (stroke-dashoffset) în 600ms; cote care apar la hover.
Interacțiuni caracteristice: Instrument de măsurare care arată cote la hover; straturi activabile (structură, cote, note); zoom pe planșă.
Tokeni de mișcare: durată implicită 240ms, easing linear.
Stări: hover: apar cote și linii de ghidaj; active: obiectul se evidențiază în galben
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: planșă + coloană de note. Tabletă: note sub desen. Telefon: desenul la scară redusă cu zoom prin ciupire, note în acordeon.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Gradiente, umbre, culori calde, linii sub 1px pe ecrane obișnuite, fotografii color.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Instrument de măsurare care arată cote la hover; straturi activabile (structură, cote, note); zoom pe planșă. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
