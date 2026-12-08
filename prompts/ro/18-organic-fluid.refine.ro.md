# Organic Fluid — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Organic Fluid”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, Educație, Portofoliu, Blog. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Forme care curg: blob-uri, margini ondulate și tranziții care se topesc una în alta. Nimic nu are colț drept.
Trăsături definitorii: blob-uri, margini ondulate, morphing SVG, culori acvatice, secțiuni curbe.
Atmosferă cromatică: Pastel. Formă: Organic. Temă: luminoasă.
Direcția imaginilor: Fotografii decupate în forme de blob; ilustrații cu linii curbe; fără colțuri drepte.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — Fraunces (600), fallback Georgia, "Times New Roman", serif; text — DM Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 17px, raport 1.333 → h1 53.7px (fluid, cu clamp()), h2 40.3px, h3 30.2px, h4 22.7px, text 17px, small 12.8px. Fraunces 600 cu aspect moale la 44–72px, DM Sans 17px pentru text; linii de text scurte (60 de caractere).
Paletă (HEX): Fundal #E8F6FA · Suprafață #FFFFFF · Text #0D2B3A · Accent #0891B2 · Accent 2 #FF7A59 · Text secundar #4A6575.
Contrast: text pe fundal 13.3:1; text pe suprafață 14.7:1; accent pe fundal 3.3:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Albastru-apă foarte deschis, turcoaz profund pentru accent, corai pentru acțiuni; text bleumarin închis.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 60% 40% 55% 45% / 50% 60% 40% 50%; bordură none; umbră 0 20px 40px rgba(8,145,178,.18).
Textură: Blob-uri cu gradient acvatic, separatoare-val SVG între secțiuni.
Componente de bază: Morph blob, Wave divider, Ripple button, Fluid card, Orbit chip.
Tokeni CSS: --bg: #E8F6FA; --surface: #FFFFFF; --text: #0D2B3A; --accent: #0891B2; --accent-2: #FF7A59; --muted: #4A6575.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: Un blob mare animat în spatele titlului, secțiuni separate de valuri SVG și carduri cu contur organic care se suprapun.
Navigare: Meniu-pastilă ondulat; elementul activ e o „picătură” care alunecă; pe telefon, meniu care se extinde dintr-un blob.
Grilă: Compoziție fluidă pe 8 coloane; imaginile ies din cadru prin forme.
Aranjare: Stivă verticală.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Morphing lent de 700ms, unde care se propagă, blob-uri care plutesc 12–20s.
Interacțiuni caracteristice: Slider care schimbă forma blob-ului; ripple la click; picătură de navigare; pagini care se topesc una în alta.
Tokeni de mișcare: durată implicită 700ms, easing cubic-bezier(.5,0,.2,1).
Stări: hover: forma se transformă (morph) și apare un ondulat; active: ripple din punctul atingerii
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: blob mare + text pe 6 coloane. Tabletă: blob mai mic. Telefon: o coloană, valuri mai joase și blob de 60vw.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Colțuri drepte, tabele dense, blob-uri sub text lung, animații rapide, mai mult de două forme mari pe ecran.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Slider care schimbă forma blob-ului; ripple la click; picătură de navigare; pagini care se topesc una în alta. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
