# Calm Accesibil — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Calm Accesibil”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Educație, SaaS, Blog, Magazin, Landing page. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Contrast ridicat, ținte mari, text clar și mișcare minimă. Liniștea vine din predictibilitate, nu din decor.
Trăsături definitorii: contrast AAA, ținte mari, coloană unică, erori clare, mișcare redusă.
Atmosferă cromatică: Pastel. Formă: Rotunjit. Temă: luminoasă / întunecată.
Direcția imaginilor: Ilustrații simple cu text alternativ; fotografii cu subiect clar; fără text în imagini.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — Atkinson Hyperlegible (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Atkinson Hyperlegible (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 18px, raport 1.2 → h1 37.3px (fluid, cu clamp()), h2 31.1px, h3 25.9px, h4 21.6px, text 18px, small 15px. Atkinson Hyperlegible 18px corp (line-height 1.6), titluri 700 la 32–44px; fără majuscule lungi sau italic pe paragrafe.
Paletă (HEX): Fundal #F2E8D5 · Suprafață #FFFCF5 · Text #1F2933 · Accent #0B6E4F · Accent 2 #1D4E89 · Text secundar #52606D.
Mod întunecat: Fundal #14181C · Suprafață #1D2329 · Text #EDEFF2 · Accent #5BD6A5 · Accent 2 #8DB8F0 · Text secundar #A9B4BF.
Contrast: text pe fundal 12.1:1; text pe suprafață 14.4:1; accent pe fundal 5.1:1.
Fundal cald, text gri-albastru închis (contrast 13:1), verde pădure pentru acțiuni, albastru pentru linkuri; erorile folosesc și text, nu doar roșu.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 12px; bordură 2px solid #1F2933; umbră none.
Textură: Fără texturi; suprafețe plate cu borduri vizibile.
Componente de bază: Field with hint, Inline error, Large button, Text-size control, Skip link.
Tokeni CSS: --bg: #F2E8D5; --surface: #FFFCF5; --text: #1F2933; --accent: #0B6E4F; --accent-2: #1D4E89; --muted: #52606D.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: O singură coloană: titlu, explicație scurtă, apoi formular cu etichete deasupra câmpurilor și un panou de ajutor lipit sub fiecare câmp.
Navigare: Link „Sari la conținut”, bară simplă cu trei destinații și etichete text; breadcrumb unde e nevoie.
Grilă: Coloană unică de 680px, spațiere verticală de 24–32px.
Aranjare: Stivă verticală.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Doar tranziții de 150ms pe culoare și contur; animațiile esențiale se opresc cu prefers-reduced-motion.
Interacțiuni caracteristice: Verificare de formular cu mesaje clare și focus mutat pe prima eroare; control pentru mărimea textului; mod luminos/întunecat.
Tokeni de mișcare: durată implicită 150ms, easing ease-out.
Stări: focus: inel de 3px cu offset 2px; eroare: iconiță + text + bordură; hover: doar schimbare de culoare
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: coloană de 680px centrată cu ajutor lateral. Tabletă: aceeași coloană. Telefon: margini de 16px, butoane pe toată lățimea, text 18px menținut.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Ținte sub 44px, culoare ca unic indiciu, placeholder în loc de etichetă, auto-play, timeout-uri scurte.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Verificare de formular cu mesaje clare și focus mutat pe prima eroare; control pentru mărimea textului; mod luminos/întunecat. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
