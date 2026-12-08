# Dashboard Dens de Date — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Dashboard Dens de Date”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Dashboard, SaaS. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Cât mai multă informație utilă pe ecran: tabele, sparklines, filtre și cifre mici. Eficiența bate decorul.
Trăsături definitorii: tabele, sparklines, filtre, cifre tabulare, densitate mare, tastatură.
Atmosferă cromatică: Monocrom / neutru. Formă: Unghiular. Temă: luminoasă / întunecată.
Direcția imaginilor: Doar grafice și iconițe; sparklines în celule; fără fotografii.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — IBM Plex Sans (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — IBM Plex Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 13px, raport 1.2 → h1 27px (fluid, cu clamp()), h2 22.5px, h3 18.7px, h4 15.6px, text 13px, small 10.8px. IBM Plex Sans 13px pentru tabele, 600 pentru etichete, cifre tabulare; valorile KPI la 28px.
Paletă (HEX): Fundal #D5DDE7 · Suprafață #F4F6F9 · Text #1C2430 · Accent #0B7285 · Accent 2 #C2410C · Text secundar #4A5668.
Mod întunecat: Fundal #0D1117 · Suprafață #151B23 · Text #E6EDF3 · Accent #39C5CF · Accent 2 #FF9F43 · Text secundar #9BA7B4.
Contrast: text pe fundal 11.4:1; text pe suprafață 14.4:1; accent pe fundal 4.1:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Gri-albăstrui neutru, turcoaz pentru selecție și date principale, portocaliu pentru alerte; semantica prin text și iconițe.
Spațiere: unitate 4px (multipli); densitate: foarte densă.
Forme și borduri: rază 4px; bordură 1px solid #CBD3DD; umbră none.
Textură: Fără texturi; linii fine, zebra discretă pe rânduri.
Componente de bază: Data table, Sparkline, Filter bar, KPI strip, Status badge.
Tokeni CSS: --bg: #D5DDE7; --surface: #F4F6F9; --text: #1C2430; --accent: #0B7285; --accent-2: #C2410C; --muted: #4A5668.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: Antet cu filtre, o bandă de cinci KPI-uri, un grafic principal și un tabel sortabil cu rânduri de 32px; panou lateral de detalii.
Navigare: Rail lateral cu iconițe și tooltip, breadcrumb sus; scurtături de tastatură; pe telefon, meniu jos și tabele cu derulare orizontală.
Grilă: Rail lateral 56px, antet 44px, zonă de conținut pe 12 coloane cu goluri de 8px.
Aranjare: Grilă.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Doar 120ms pe hover și selecție; grafice care se actualizează instant, fără animații lungi.
Interacțiuni caracteristice: Filtre reale, sortare pe coloane, selecție de rânduri care actualizează graficul și panoul de detalii; temă luminoasă/întunecată.
Tokeni de mișcare: durată implicită 120ms, easing ease-out.
Stări: hover: rând evidențiat; selectat: bordură stânga accent; focus: contur de 2px
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: rail + 12 coloane. Tabletă: panou de detalii sub tabel. Telefon: KPI-uri în carusel, tabel cu coloane fixate, filtre în foaie jos.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Carduri mari cu mult spațiu gol, animații decorative, culori fără semnificație, cifre proporționale, grafice 3D.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Filtre reale, sortare pe coloane, selecție de rânduri care actualizează graficul și panoul de detalii; temă luminoasă/întunecată. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
