# Botanic & Teracotă — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Botanic & Teracotă”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Magazin, Blog, Landing page, Educație, Portofoliu. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Pământuri calde, ilustrații de plante și texturi naturale. Aspectul unui herbar frumos aranjat.
Trăsături definitorii: terracotă, măsliniu, ilustrații botanice, hârtie naturală, serif cald, etichete herbar.
Atmosferă cromatică: Pământ. Formă: Organic. Temă: luminoasă.
Direcția imaginilor: Ilustrații botanice cu linie fină (SVG), fotografii cu lumină naturală, texturi de hârtie și sol.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Young Serif (400), fallback Georgia, "Times New Roman", serif; text — Work Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 17px, raport 1.25 → h1 41.5px (fluid, cu clamp()), h2 33.2px, h3 26.6px, h4 21.3px, text 17px, small 13.6px. Young Serif la 40–72px, Work Sans 17px; etichete mici în majuscule spațiate, ca pe un herbar.
Paletă (HEX): Fundal #DDE5CF · Suprafață #F4F5E8 · Text #26291C · Accent #3F5E2C · Accent 2 #B5532E · Text secundar #59614A.
Contrast: text pe fundal 11.4:1; text pe suprafață 13.5:1; accent pe fundal 5.7:1.
Fundal verde-salvie pal, verde-măslin, teracotă și maro-pământ; fără verzi neon.
Spațiere: unitate 8px (multipli); densitate: medie.
Forme și borduri: rază 14px; bordură 1px solid rgba(43,42,30,.2); umbră 0 6px 18px rgba(79,111,58,.15).
Textură: Hârtie cu fibre, margini ușor neregulate; ilustrații botanice cu linie fină.
Componente de bază: Specimen card, Leaf divider, Label tag, Care chip, Growth slider.
Tokeni CSS: --bg: #DDE5CF; --surface: #F4F5E8; --text: #26291C; --accent: #3F5E2C; --accent-2: #B5532E; --muted: #59614A.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Titlu serif lângă o ilustrație mare de plantă, un rând de carduri-specimen cu etichete și un ghid de îngrijire cu filtre.
Navigare: Bară caldă cu linkuri serif și un coș mic; secțiunile se anunță prin frunze-separator; pe telefon, meniu în foaie.
Grilă: 8 coloane cu carduri de produs/specimen; etichete tip herbar.
Aranjare: Asimetric calm.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Frunze care se legănă lent (4–6s), reveal de 320ms; fără mișcări bruște.
Interacțiuni caracteristice: Ghid de îngrijire: alegi lumina și apa și apar plantele potrivite; slider de creștere a plantei; carduri-specimen care se întorc.
Tokeni de mișcare: durată implicită 320ms, easing cubic-bezier(.3,.7,.2,1).
Stări: hover: frunzele se mișcă ușor; active: culoare mai profundă; focus: contur măsliniu
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: ilustrație + text pe 8 coloane. Tabletă: ilustrația sub titlu. Telefon: carduri-specimen într-o coloană, filtre în foaie.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Verzi neon, gradiente tehnologice, ilustrații stock repetitive, fonturi geometrice, culori reci.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Ghid de îngrijire: alegi lumina și apa și apar plantele potrivite; slider de creștere a plantei; carduri-specimen care se întorc. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
