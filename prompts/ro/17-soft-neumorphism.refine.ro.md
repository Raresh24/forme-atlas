# Neumorfism Soft — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Neumorfism Soft”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Dashboard, SaaS, Landing page. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Elemente ca modelate în aceeași suprafață: ieșite sau apăsate în ea. Dispozitive inteligente și controale rotunde sunt terenul lui natural.
Trăsături definitorii: relief, umbre duble, monocrom, butoane apăsate, control rotativ.
Atmosferă cromatică: Monocrom / neutru. Formă: Rotunjit. Temă: luminoasă.
Direcția imaginilor: Pictograme geometrice simple; fără fotografii; indicatoare circulare și inele de progres.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — Urbanist (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Urbanist (500), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.25 → h1 39.1px (fluid, cu clamp()), h2 31.3px, h3 25px, h4 20px, text 16px, small 12.8px. Urbanist 700 pentru valori mari (40–72px), 500 pentru etichete; text închis pentru a compensa contrastul scăzut al suprafețelor.
Paletă (HEX): Fundal #E4E9F1 · Suprafață #E4E9F1 · Text #2D3748 · Accent #3B5BDB · Accent 2 #C2410C · Text secundar #4C5B70.
Contrast: text pe fundal 9.8:1; text pe suprafață 9.8:1; accent pe fundal 4.6:1.
Gri-albastru deschis monocrom, un albastru pentru starea activă; umbre: una închisă, una albă.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 20px; bordură 1px solid transparent; umbră 8px 8px 16px #C2C9D6, -8px -8px 16px #FFFFFF.
Textură: Aceeași culoare pe fundal și elemente; relief doar prin umbră dublă; etichete cu text închis.
Componente de bază: Raised button, Pressed toggle, Dial, Soft slider, Status ring.
Tokeni CSS: --bg: #E4E9F1; --surface: #E4E9F1; --text: #2D3748; --accent: #3B5BDB; --accent-2: #C2410C; --muted: #4C5B70.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: Un panou de casă inteligentă: un cadran mare central, comutatoare apăsate dedesubt și două indicatoare circulare în lateral.
Navigare: Taburi-pastilă apăsate/ridicate; navigare sub formă de panou; pe telefon, tab-bar jos cu butoane rotunde.
Grilă: Panou de control pe 2–3 coloane; cadran central de 220px.
Aranjare: Grilă.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Tranziții de 200ms ale umbrelor (de la ridicat la apăsat); cadran cu inerție mică.
Interacțiuni caracteristice: Cadran rotativ tras cu mouse-ul sau degetul; comutatoare care se apasă; indicator de temperatură live; verificare de contrast.
Tokeni de mișcare: durată implicită 200ms, easing ease-in-out.
Stări: active: umbra devine interioară (apăsat); focus: contur albastru de 2px, obligatoriu pentru accesibilitate
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: panou 3 coloane. Tabletă: 2 coloane. Telefon: cadranul trece sus pe toată lățimea, comutatoare în grilă 2×2 cu ținte de 56px.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Elemente care nu se disting de fundal fără etichetă, accent doar prin umbră, text gri deschis, mai mult de un accent.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Cadran rotativ tras cu mouse-ul sau degetul; comutatoare care se apasă; indicator de temperatură live; verificare de contrast. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
