# Liquid Glass — redesign

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Redesenează complet proiectul existent în stilul „Liquid Glass”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, SaaS, Portofoliu, Magazin. Începe cu un audit: framework, structură de directoare, rute, pagini, fluxuri, public și surse de conținut. Apoi transformă major layoutul, navigarea și aspectul, păstrând conținutul, datele, rutele, API-urile și logica de business. Adaptează stilul la produs, nu produsul la stil.

## B. Direcție vizuală
Panouri translucide, refracție și lumină care curge peste un fundal colorat. Interfața pare un obiect de sticlă care se mișcă.
Trăsături definitorii: sticlă mată, refracție, blur, margini luminoase, fundal colorat, adâncime.
Atmosferă cromatică: Vii. Formă: Rotunjit. Temă: întunecată.
Direcția imaginilor: Sfere și forme moi generate din gradient, fără fotografii detaliate care ar crea zgomot sub blur.
Direcția înlocuiește aspectul vechi: nu lăsa urme ale stilului anterior în componentele migrate.

## C. Sistem de design
Tipografie: titluri — Sora (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — DM Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.25 → h1 39.1px (fluid, cu clamp()), h2 31.3px, h3 25px, h4 20px, text 16px, small 12.8px. Sora semi-bold pentru titluri la 40–64px, DM Sans pentru corp; litere albe cu umbră fină pentru contrast pe sticlă.
Paletă (HEX): Fundal #12142B · Suprafață #262B55 · Text #F7F8FF · Accent #FF8A5B · Accent 2 #5BC8FF · Text secundar #B6BBDD.
Contrast: text pe fundal 17.1:1; text pe suprafață 12.7:1; accent pe fundal 7.8:1.
Fundal indigo profund cu sfere portocalii, roz și cyan; sticla e albă la 10–18% opacitate, cu margine albă la 28%.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 28px; bordură 1px solid rgba(255,255,255,.28); umbră 0 18px 50px rgba(5,8,30,.45), inset 0 1px 0 rgba(255,255,255,.35).
Textură: Sticlă: fundal rgba(255,255,255,.10) + backdrop-filter blur(24px) saturate(160%).
Componente de bază: Glass card, Glass dock, Lens, Segmented control, Toast.
Tokeni CSS: --bg: #12142B; --surface: #262B55; --text: #F7F8FF; --accent: #FF8A5B; --accent-2: #5BC8FF; --muted: #B6BBDD.
Mapează tokenii de mai jos peste cei existenți, migrează componentele pe rând și elimină valorile hardcodate din ele.

## D. Layout și arhitectură vizuală
Compoziție: Un panou mare de sticlă central peste trei sfere colorate; un dock plutitor jos și un panou-lentilă care poate fi tras deasupra fundalului.
Navigare: Dock de sticlă plutitor jos, cu pictograme care se mărește la hover; pe telefon rămâne jos, la 56px înălțime.
Grilă: Panouri plutitoare pe 2–3 straturi, fără grilă rigidă.
Aranjare: Straturi.
Păstrează rutele și maparea conținutului existent: Paginile esențiale deduse din cerințe. Recompune layoutul fiecărei pagini în limbajul stilului; navigarea se poate schimba radical, dar fiecare destinație veche rămâne accesibilă.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Mișcare lentă, fluidă (360ms), sferele plutesc pe 20–30s; sticla reacționează la poziția cursorului.
Interacțiuni caracteristice: Lentilă de sticlă trasă peste fundal; slider de refracție/blur; dock cu magnificare; panou care se întoarce la atingere.
Tokeni de mișcare: durată implicită 360ms, easing cubic-bezier(.22,1,.36,1).
Stări: hover: marginea luminoasă crește și panoul se ridică 4px; active: blur crește
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Păstrează comportamentele existente (formulare, filtre, autentificare, plăți) și portează-le în noul limbaj de interacțiune; adaugă mișcarea stilului fără să rupi fluxurile.

## F. Responsive
Comportament pe dispozitive: Desktop: panou central + lentilă. Tabletă: panouri stivuite cu suprapunere. Telefon: o singură coloană, blur redus la 14px pentru performanță, dock jos.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.

## G. Reguli negative
Specific stilului: Sticlă pe fundal alb, text sub 14px peste sticlă, mai mult de trei straturi de blur, borduri solide.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.

## H. Implementare și verificare
Lucrează pe o ramură separată. Inventariază fișierele și componentele atinse, migrează incremental și rulează proiectul după fiecare etapă. Nu modifica API-urile, schema de date sau logica de business. Accesibilitate: HTML semantic, focus vizibil, contrast de cel puțin 4.5:1, tastatură și prefers-reduced-motion. Performanță: nu regresa timpii de încărcare; imagini optimizate. Verificare: compară capturi înainte/după pentru fiecare pagină la 360, 375, 768, 1280 și 1920 px, parcurge fluxurile critice și listează regresiile găsite și corectate.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Lentilă de sticlă trasă peste fundal; slider de refracție/blur; dock cu magnificare; panou care se întoarce la atingere. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
