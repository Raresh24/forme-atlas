# Dopamine Playful — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Dopamine Playful”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Educație, Joc în browser, Magazin, Landing page. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Culori vii, forme rotunde, recompense și mascote. Fiecare acțiune mică produce un mic zâmbet.
Trăsături definitorii: culori vii, rotunjire, recompense, serii (streak), mascotă, confetti.
Atmosferă cromatică: Vii. Formă: Rotunjit. Temă: luminoasă.
Direcția imaginilor: Mascotă originală din forme simple, pictograme groase, fundaluri cu puncte; fără fotografii realiste.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — Lilita One (400), fallback Impact, "Arial Black", system-ui, sans-serif; text — Baloo 2 (500), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 18px, raport 1.25 → h1 43.9px (fluid, cu clamp()), h2 35.2px, h3 28.1px, h4 22.5px, text 18px, small 14.4px. Lilita One pentru titluri și butoane la 28–64px, Baloo 2 500 pentru text la 18px; litere rotunde, fără subțiri.
Paletă (HEX): Fundal #FFEE9E · Suprafață #FFFFFF · Text #2B1B4D · Accent #FF3D8B · Accent 2 #2D9CFF · Text secundar #5B4C80.
Contrast: text pe fundal 13.2:1; text pe suprafață 15.4:1; accent pe fundal 2.9:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Galben-unt ca fundal, roz-aprins, albastru-cer, galben și verde; text indigo-închis pentru contrast.
Spațiere: unitate 8px (multipli); densitate: medie.
Forme și borduri: rază 24px; bordură 3px solid #2B1B4D; umbră 0 6px 0 #2B1B4D.
Textură: Fundal crem cu puncte colorate; forme de mascotă simple.
Componente de bază: Chunky button, Lesson card, Streak flame, Progress bar, Confetti.
Tokeni CSS: --bg: #FFEE9E; --surface: #FFFFFF; --text: #2B1B4D; --accent: #FF3D8B; --accent-2: #2D9CFF; --muted: #5B4C80.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: O lecție: mascotă în colț, o întrebare mare, patru răspunsuri-buton, bară de progres sus și contor de serie.
Navigare: Tab-bar jos cu pictograme mari și etichete; pe desktop, rail lateral; progresul e mereu vizibil.
Grilă: Carduri-lecție pe 2–3 coloane, bară de progres lată, mascotă lipită de colț.
Aranjare: Grilă.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Sărituri elastice de 260ms, confetti la succes, flacără animată pentru serie; toate opribile.
Interacțiuni caracteristice: Chestionar zilnic cu feedback imediat, confetti și serie; mascota reacționează; progres care urcă.
Tokeni de mișcare: durată implicită 260ms, easing cubic-bezier(.3,1.7,.5,1).
Stări: hover: butonul sare 3px; active: umbra dispare (apăsat); răspuns corect: confetti
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: rail + lecție de 720px. Tabletă: lecție centrată. Telefon: lecție pe ecran complet, tab-bar jos, butoane la 64px.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Recompense care presează sau manipulează, culori fără contrast, text subțire, mascote copiate, culpabilizare la eroare.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Chestionar zilnic cu feedback imediat, confetti și serie; mascota reacționează; progres care urcă. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
