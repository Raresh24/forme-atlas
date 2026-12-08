# Lume Izometrică — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Lume Izometrică”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, Educație, Joc în browser, SaaS. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Blocuri și scene la 30°, ca într-un oraș-machetă. Informația devine o lume care poate fi construită.
Trăsături definitorii: proiecție izometrică, blocuri, culori plate, umbre lungi, scene miniatură.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Scene construite din CSS/SVG; fără fotografii; ilustrații cu proiecție consecventă.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — Rubik (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Rubik (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.25 → h1 39.1px (fluid, cu clamp()), h2 31.3px, h3 25px, h4 20px, text 16px, small 12.8px. Rubik 700 la 32–56px, Rubik 400 la 16px; etichete mici atașate de clădiri cu un pin.
Paletă (HEX): Fundal #ECE6FF · Suprafață #FFFFFF · Text #14213D · Accent #FF6B6B · Accent 2 #4D96FF · Text secundar #5E5A85.
Contrast: text pe fundal 13.2:1; text pe suprafață 16:1; accent pe fundal 2.3:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Fundal lavandă foarte deschis, clădiri în coral, albastru, galben și verde; trei nuanțe pe fiecare culoare.
Spațiere: unitate 8px (multipli); densitate: medie.
Forme și borduri: rază 4px; bordură none; umbră 12px 14px 0 rgba(20,33,61,.12).
Textură: Fețe cu trei nuanțe (sus, stânga, dreapta) pe culoare; umbre lungi la 30°.
Componente de bază: Iso tile, Building block, Tool palette, Label pin, Stat tower.
Tokeni CSS: --bg: #ECE6FF; --surface: #FFFFFF; --text: #14213D; --accent: #FF6B6B; --accent-2: #4D96FF; --muted: #5E5A85.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: O scenă izometrică de oraș 6×6 în centru, o paletă de construcții în stânga și statistici (turnuri) în dreapta.
Navigare: Navigare prin „clădiri” din scenă și un meniu clasic redundant pentru accesibilitate; pe telefon, scena e mai mică.
Grilă: Scenă izometrică (rotateX 60°, rotateZ 45°) cu celule de 64px; text în afara scenei.
Aranjare: Straturi.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Blocuri care se ridică (280ms, bounce), oraș care „respiră” 5s; fără rotații bruște.
Interacțiuni caracteristice: Construiești orașul: alegi o clădire din paletă și o plasezi pe grilă; statisticile se actualizează; ștergere și resetare.
Tokeni de mișcare: durată implicită 280ms, easing cubic-bezier(.3,1.4,.5,1).
Stări: hover: blocul se ridică 8px; active: se așază cu bounce; focus: contur galben
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: scenă 6×6 + panouri laterale. Tabletă: panouri sub scenă. Telefon: scenă 5×5 la 100% lățime, paletă ca bară orizontală.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Proiecție mixtă (perspectivă + izometric), text în scenă rotit, umbre blur, mai mult de patru culori de bază.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Construiești orașul: alegi o clădire din paletă și o plasezi pe grilă; statisticile se actualizează; ștergere și resetare. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
