# SaaS cu Paletă de Comenzi — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „SaaS cu Paletă de Comenzi”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: SaaS, Dashboard, Landing page. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Totul se face cu tastatura: o paletă de comenzi ⌘K, linii subțiri și o interfață care se retrage din calea utilizatorului.
Trăsături definitorii: paletă de comenzi, scurtături, linii subțiri, densitate medie, focus clar, temă dublă.
Atmosferă cromatică: Monocrom / neutru. Formă: Rotunjit. Temă: luminoasă / întunecată.
Direcția imaginilor: Fără ilustrații mari; capturi de produs în cadre fine; pictograme liniare de 16px.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — Inter Tight (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Inter (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 14px, raport 1.2 → h1 29px (fluid, cu clamp()), h2 24.2px, h3 20.2px, h4 16.8px, text 14px, small 11.7px. Inter Tight 600 pentru titluri la 20–40px, Inter 14px pentru UI, JetBrains Mono pentru chip-uri kbd.
Paletă (HEX): Fundal #FAFAFB · Suprafață #FFFFFF · Text #14151A · Accent #5B5BD6 · Accent 2 #12A594 · Text secundar #60646C.
Mod întunecat: Fundal #0C0C0F · Suprafață #16161B · Text #EDEDEF · Accent #8E8EF0 · Accent 2 #3DD6C3 · Text secundar #9B9BA5.
Contrast: text pe fundal 17.5:1; text pe suprafață 18.2:1; accent pe fundal 5.1:1.
Alb-rece sau negru-moale, un indigo pentru focus și acțiuni, un turcoaz pentru succes; gri pentru restul.
Spațiere: unitate 4px (multipli); densitate: medie.
Forme și borduri: rază 10px; bordură 1px solid rgba(20,21,26,.10); umbră 0 8px 30px rgba(20,21,26,.12).
Textură: Fără texturi; lumină discretă de margine sus pe suprafețe ridicate.
Componente de bază: Command palette, Kbd chip, List row, Detail panel, Toast.
Tokeni CSS: --bg: #FAFAFB; --surface: #FFFFFF; --text: #14151A; --accent: #5B5BD6; --accent-2: #12A594; --muted: #60646C.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: Un tablou de sarcini în trei coloane (rail, listă, detalii) și, deasupra, paleta de comenzi centrată cu rezultate grupate.
Navigare: Navigare principală prin ⌘K și rail; scurtături G apoi I (inbox) ș.a.; pe telefon, buton de căutare care deschide paleta.
Grilă: Rail 220px + listă 360px + panou de detalii; paleta centrată de 560px.
Aranjare: Centrat.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Doar 140ms pentru deschiderea paletei și evidențiere; fără mișcări decorative.
Interacțiuni caracteristice: Paletă reală: filtrează comenzile, navighează cu săgeți, Enter execută (schimbă tema, creează sarcină, mută sarcină); chip-uri de scurtături.
Tokeni de mișcare: durată implicită 140ms, easing cubic-bezier(.2,0,0,1).
Stări: focus: inel indigo de 2px; rând activ evidențiat; scurtături afișate în chip-uri kbd
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: trei coloane + paletă. Tabletă: rail ascuns, două coloane. Telefon: o coloană, paleta pe tot ecranul, scurtături ascunse.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Funcții doar cu mouse, scurtături fără indicii vizibile, mai mult de un accent, ilustrații de stoc, modale suprapuse.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Paletă reală: filtrează comenzile, navighează cu săgeți, Enter execută (schimbă tema, creează sarcină, mută sarcină); chip-uri de scurtături. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
