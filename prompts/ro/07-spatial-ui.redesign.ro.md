# Spatial UI — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Spatial UI”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: SaaS, Landing page, Dashboard, Portofoliu. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Ferestre translucide pe planuri de adâncime diferite, cu umbre și paralaxă. Spațiul devine logica de navigare.
Trăsături definitorii: planuri de adâncime, ferestre plutitoare, paralaxă, ornament, hover luminos.
Atmosferă cromatică: Pastel. Formă: Rotunjit. Temă: luminoasă.
Direcția imaginilor: Scene de gradient ca „mediu”, pictograme rotunde pe ferestre; fără fotografii pline pe tot ecranul.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Lexend (500), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Inter (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.25 → h1 39.1px (fluid, cu clamp()), h2 31.3px, h3 25px, h4 20px, text 16px, small 12.8px. Lexend 500 pentru titluri la 28–44px, Inter 15–16px pentru corp; text închis pe material alb translucid.
Paletă (HEX): Fundal #B7B9EE · Suprafață #F5F7FA · Text #12151C · Accent #0A6FE0 · Accent 2 #30B455 · Text secundar #3F4660.
Contrast: text pe fundal 9.7:1; text pe suprafață 17:1; accent pe fundal 2.6:1 (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic).
Fundal de apus în degrade albastru–liliac–roz, ferestre din sticlă albă, albastru sistem și verde pentru acțiuni; umbre reci.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 32px; bordură 1px solid rgba(255,255,255,.7); umbră 0 30px 60px rgba(30,40,70,.22), 0 2px 6px rgba(30,40,70,.12).
Textură: Material translucid alb 70% cu blur; lumină de margine sus.
Componente de bază: Window, Ornament, Tab rail, Depth stack, Pointer glow.
Tokeni CSS: --bg: #B7B9EE; --surface: #F5F7FA; --text: #12151C; --accent: #0A6FE0; --accent-2: #30B455; --muted: #3F4660.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Trei ferestre suprapuse pe planuri diferite într-o scenă luminoasă; cea activă e în față, cele din spate se estompează și se deplasează la mișcarea cursorului.
Navigare: Un rail vertical de taburi lipit pe marginea ferestrei active (ornament); pe telefon, taburile trec jos sub fereastră.
Grilă: Trei planuri (z: 0, 60, 120px); ferestre de 360–560px, ornament lateral.
Aranjare: Straturi.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Mișcare pe z și opacitate, 420ms, fără bounce; paralaxă de 6–10px la cursor.
Interacțiuni caracteristice: Ferestrele pot fi aduse în față/trimise în spate; cursorul creează strălucire; ornamentul lateral schimbă conținutul.
Tokeni de mișcare: durată implicită 420ms, easing cubic-bezier(.2,.8,.2,1).
Stări: hover: fereastra se ridică în z și apare strălucire sub cursor; active: se micșorează 2%
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: trei planuri. Tabletă: două planuri. Telefon: ferestrele devin carduri stivuite cu adâncime simulată prin scalare și umbră.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Umbre identice pe toate planurile, rotații 3D agresive, text pe fundal translucid fără contrast, ferestre fără margini.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Ferestrele pot fi aduse în față/trimise în spate; cursorul creează strălucire; ornamentul lateral schimbă conținutul. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
