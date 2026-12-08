# Liquid Glass — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Liquid Glass”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, SaaS, Portofoliu, Magazin. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Panouri translucide, refracție și lumină care curge peste un fundal colorat. Interfața pare un obiect de sticlă care se mișcă.
Trăsături definitorii: sticlă mată, refracție, blur, margini luminoase, fundal colorat, adâncime.
Atmosferă cromatică: Vii. Formă: Rotunjit. Temă: întunecată.
Direcția imaginilor: Sfere și forme moi generate din gradient, fără fotografii detaliate care ar crea zgomot sub blur.
Direcția trebuie să se vadă din primul ecran, fără explicații.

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
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: Un panou mare de sticlă central peste trei sfere colorate; un dock plutitor jos și un panou-lentilă care poate fi tras deasupra fundalului.
Navigare: Dock de sticlă plutitor jos, cu pictograme care se mărește la hover; pe telefon rămâne jos, la 56px înălțime.
Grilă: Panouri plutitoare pe 2–3 straturi, fără grilă rigidă.
Aranjare: Straturi.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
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
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: panou central + lentilă. Tabletă: panouri stivuite cu suprapunere. Telefon: o singură coloană, blur redus la 14px pentru performanță, dock jos.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Sticlă pe fundal alb, text sub 14px peste sticlă, mai mult de trei straturi de blur, borduri solide.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Lentilă de sticlă trasă peste fundal; slider de refracție/blur; dock cu magnificare; panou care se întoarce la atingere. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
