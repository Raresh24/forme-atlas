# Risograph Duotone — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Risograph Duotone”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Blog, Educație, Magazin, Landing page. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Două cerneluri care se suprapun pe hârtie, cu decalaje de tipar și grăunte. Aspectul unui zine tipărit cu mâna.
Trăsături definitorii: duotone, suprapunere multiply, decalaj de tipar, grăunte, hârtie.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Fotografii convertite în duotone cu tramă și grăunte; ilustrații în două cerneluri.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — Archivo Black (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Courier Prime (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scară: bază 17px, raport 1.414 → h1 68px (fluid, cu clamp()), h2 48.1px, h3 34px, h4 24px, text 17px, small 12px. Archivo Black pentru titluri la 56–120px, Courier Prime 16px pentru text; titluri uneori suprapuse în ambele cerneluri.
Paletă (HEX): Fundal #F4EEE2 · Suprafață #FBF7EE · Text #1F2A7A · Accent #FF48B0 · Accent 2 #0078BF · Text secundar #5B5F8F.
Contrast: text pe fundal 10.9:1; text pe suprafață 11.8:1; accent pe fundal 2.7:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Hârtie crem, albastru-cerneală și roz fluorescent; suprapunerea lor creează o a treia nuanță violet.
Spațiere: unitate 8px (multipli); densitate: medie.
Forme și borduri: rază 0; bordură 2px solid #1F2A7A; umbră 3px 3px 0 #FF48B0.
Textură: mix-blend-mode: multiply pe cerneluri, grăunte SVG (feTurbulence) pe hârtie, decalaj de 2–3px între straturi.
Componente de bază: Ink block, Overprint photo, Stamp, Label tag, Registration marks.
Tokeni CSS: --bg: #F4EEE2; --surface: #FBF7EE; --text: #1F2A7A; --accent: #FF48B0; --accent-2: #0078BF; --muted: #5B5F8F.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: Un afiș cu două blocuri de culoare suprapuse, o fotografie duotone, titlu uriaș și semne de registru în colțuri.
Navigare: Etichete de hârtie rotunde sau dreptunghiulare ca linkuri; pe telefon, listă de etichete într-o coloană.
Grilă: Afiș pe 6 coloane cu blocuri de culoare care se suprapun.
Aranjare: Editorial.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Straturi care alunecă 260ms până la înregistrare; fără animații continue.
Interacțiuni caracteristice: Selector de perechi de cerneluri (albastru/roz, verde/portocaliu); slider de decalaj; fotografie care se retipărește la hover.
Tokeni de mișcare: durată implicită 260ms, easing cubic-bezier(.3,.7,.2,1).
Stări: hover: straturile se suprapun mai exact (decalaj → 0); active: culoarea se inversează în cealaltă cerneală
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: afiș pe două jumătăți. Tabletă: blocuri stivuite. Telefon: o coloană, decalajul scade la 1px pentru lizibilitate.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Mai mult de două cerneluri, gradiente netede, umbre blur, fotografii color, text lung la decalaj mare.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Selector de perechi de cerneluri (albastru/roz, verde/portocaliu); slider de decalaj; fotografie care se retipărește la hover. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
