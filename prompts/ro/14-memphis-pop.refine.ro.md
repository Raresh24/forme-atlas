# Memphis Pop — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Memphis Pop”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, Educație, Magazin, Portofoliu. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Forme geometrice, pattern-uri jucăușe și culori în coliziune. Nimic nu e aliniat prea serios.
Trăsături definitorii: forme geometrice, zigzag, confetti, culori pop, asimetrie jucăușă.
Atmosferă cromatică: Vii. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Forme geometrice vectoriale și pattern-uri; fotografii doar în decupaje de cerc sau triunghi.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — Bowlby One (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Work Sans (500), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 17px, raport 1.414 → h1 68px (fluid, cu clamp()), h2 48.1px, h3 34px, h4 24px, text 17px, small 12px. Bowlby One pentru titluri la 48–96px, Work Sans 500 pentru text; cuvinte colorate individual.
Paletă (HEX): Fundal #FFD9E7 · Suprafață #FFFFFF · Text #1B1B3A · Accent #E8294B · Accent 2 #00B8A9 · Text secundar #52527A.
Contrast: text pe fundal 12.9:1; text pe suprafață 16.6:1; accent pe fundal 3.4:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Roz pal ca fundal, indigo închis, corai, turcoaz, galben și violet; fiecare bloc primește maximum două culori vii.
Spațiere: unitate 8px (multipli); densitate: medie.
Forme și borduri: rază 0; bordură 3px solid #1B1B3A; umbră 8px 8px 0 #FFD23F.
Textură: Pattern-uri: zigzag, puncte, linii ondulate; forme plutitoare de fundal.
Componente de bază: Shape sticker, Pattern block, Pill button, Zigzag divider, Confetti burst.
Tokeni CSS: --bg: #FFD9E7; --surface: #FFFFFF; --text: #1B1B3A; --accent: #E8294B; --accent-2: #00B8A9; --muted: #52527A.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: Un titlu uriaș încadrat de un cerc, un triunghi și un zigzag; secțiunile sunt blocuri cu pattern diferit, rotite ușor.
Navigare: Linkuri-pastilă colorate într-un rând; hover rotește pastila; pe telefon, o stivă de pastile mari.
Grilă: Compoziție liberă cu un schelet de 6 coloane; forme care ies din cadru.
Aranjare: Împrăștiat.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Rotiri și bounce de 220ms; formele de fundal plutesc lent; confetti la acțiuni reușite.
Interacțiuni caracteristice: Generator de forme: adaugi cercuri/triunghiuri/zigzaguri și le tragi pe pagină; pastile care se rotesc; confetti.
Tokeni de mișcare: durată implicită 220ms, easing cubic-bezier(.3,1.5,.5,1).
Stări: hover: forma se rotește 8°; active: confetti; focus: contur dublu
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: forme libere în jurul titlului. Tabletă: forme reduse la jumătate. Telefon: blocuri stivuite cu pattern, formele devin decor la margine.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Aliniere perfectă a tuturor elementelor, culori pastel plictisitoare, pattern-uri sub text lung, mai mult de trei pattern-uri într-un bloc.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Generator de forme: adaugi cercuri/triunghiuri/zigzaguri și le tragi pe pagină; pastile care se rotesc; confetti. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
