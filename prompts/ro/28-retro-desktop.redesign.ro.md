# Desktop Retro — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Desktop Retro”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Portofoliu, Joc în browser, Educație, Blog. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Un desktop miniatură în browser: ferestre trase cu mouse-ul, pictograme, bară de sarcini. Navigarea e o joacă de organizare.
Trăsături definitorii: ferestre trase, pictograme desktop, bară de sarcini, borduri bevel, nostalgie.
Atmosferă cromatică: Monocrom / neutru. Formă: Unghiular. Temă: luminoasă.
Direcția imaginilor: Pictograme pixelate 32×32 originale, ilustrații mici în ferestre; fără fotografii mari.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Silkscreen (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace; text — Courier Prime (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scară: bază 15px, raport 1.2 → h1 31.1px (fluid, cu clamp()), h2 25.9px, h3 21.6px, h4 18px, text 15px, small 12.5px. Silkscreen pentru bare de titlu și meniuri la 12–14px, Courier Prime 15px pentru conținut; majuscule scurte.
Paletă (HEX): Fundal #C9C9C9 · Suprafață #FFFFFF · Text #111111 · Accent #000080 · Accent 2 #B22222 · Text secundar #4A4A4A.
Contrast: text pe fundal 11.4:1; text pe suprafață 18.9:1; accent pe fundal 9.7:1.
Turcoaz de desktop (culoare extra #2F6F73), gri de fereastră, bară de titlu bleumarin, roșu pentru închidere; negru pe gri.
Spațiere: unitate 4px (multipli); densitate: densă.
Forme și borduri: rază 0; bordură 2px outset #FFFFFF; umbră 2px 2px 0 #000000.
Textură: Borduri bevel (alb sus-stânga, gri închis jos-dreapta), fundal desktop plat cu un model discret.
Componente de bază: Window, Title bar, Taskbar, Desktop icon, Dialog.
Tokeni CSS: --bg: #C9C9C9; --surface: #FFFFFF; --text: #111111; --accent: #000080; --accent-2: #B22222; --muted: #4A4A4A.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Un desktop turcoaz cu patru pictograme în stânga, două ferestre deschise suprapuse și o bară de sarcini jos cu ceas.
Navigare: Dublu-click (sau Enter) pe pictograme deschide ferestre; bara de sarcini comută între ele; pe telefon, o listă de aplicații cu o fereastră pe ecran.
Grilă: Desktop liber: pictograme pe o grilă de 80px, ferestre 320–520px.
Aranjare: Straturi.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Fără animații; fereastra apare instant, minimizarea e instantanee; contur punctat la mutare.
Interacțiuni caracteristice: Ferestre trase cu mouse-ul, aduse în față, minimizate și închise; pictograme deschise cu dublu-click sau Enter; ceas live.
Tokeni de mișcare: durată implicită 0ms, easing steps(1, end).
Stări: active: bordura trece în inset; focus: fereastră activă cu bară de titlu albastră; fereastră inactivă gri
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: ferestre libere. Tabletă: ferestre maxim 70% lățime. Telefon: o fereastră maximizată pe ecran, bara de sarcini jos ca selector.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Gradiente, rotunjiri, umbre blur, ferestre mai mici de 240px, copierea unui sistem de operare real sau a siglelor lui.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Ferestre trase cu mouse-ul, aduse în față, minimizate și închise; pictograme deschise cu dublu-click sau Enter; ceas live. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
