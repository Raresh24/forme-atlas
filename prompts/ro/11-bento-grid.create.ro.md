# Bento Grid — create

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Construiește de la zero un site complet funcțional în stilul „Bento Grid”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, SaaS, Portofoliu, Dashboard. Dacă lipsesc cerințe esențiale (tipul proiectului, publicul, conținutul, acțiunea principală a utilizatorului), deduce-le și declară explicit presupunerile înainte de a scrie cod. Marchează clar conținutul demonstrativ și nu inventa statistici, testimoniale sau alte afirmații factuale.

## B. Direcție vizuală
Conținutul stă în casete de dimensiuni diferite, ca într-o cutie bento. Fiecare casetă spune o poveste mică și are propria micro-interacțiune.
Trăsături definitorii: casete modulare, carduri rotunjite, micro-interacțiuni, densitate medie, hierarhie prin mărime.
Atmosferă cromatică: Pastel. Formă: Rotunjit. Temă: luminoasă / întunecată.
Direcția imaginilor: Mockup-uri decupate în casete, pictograme mari, grafice mici; imaginile respectă rotunjirea casetei.
Direcția trebuie să se vadă din primul ecran, fără explicații.

## C. Sistem de design
Tipografie: titluri — Plus Jakarta Sans (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Plus Jakarta Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.25 → h1 39.1px (fluid, cu clamp()), h2 31.3px, h3 25px, h4 20px, text 16px, small 12.8px. Jakarta Sans 700 pentru cifre și titluri (28–56px), 400 pentru corp 15px; cifrele sunt mari, etichetele mici și gri.
Paletă (HEX): Fundal #F2F1ED · Suprafață #FFFFFF · Text #16161A · Accent #6C47FF · Accent 2 #FF8A3D · Text secundar #6A6A72.
Mod întunecat: Fundal #0E0E11 · Suprafață #19191E · Text #F2F1ED · Accent #8F73FF · Accent 2 #FF9F5E · Text secundar #A0A0AA.
Contrast: text pe fundal 16:1; text pe suprafață 18:1; accent pe fundal 4.7:1.
Fundal gri-cald, casete albe, un violet și un portocaliu folosite pe una–două casete pline fiecare.
Spațiere: unitate 8px (multipli); densitate: densă.
Forme și borduri: rază 24px; bordură 1px solid rgba(22,22,26,.08); umbră 0 1px 2px rgba(22,22,26,.06), 0 12px 24px rgba(22,22,26,.06).
Textură: Suprafețe plate, un gradient discret doar pe caseta-erou.
Componente de bază: Hero tile, Stat tile, Toggle tile, Mini chart tile, Quote tile.
Tokeni CSS: --bg: #F2F1ED; --surface: #FFFFFF; --text: #16161A; --accent: #6C47FF; --accent-2: #FF8A3D; --muted: #6A6A72.
Definește tokenii de mai jos ca variabile CSS la începutul proiectului și folosește-i în toate componentele.

## D. Layout și arhitectură vizuală
Compoziție: O grilă asimetrică de casete: una 3×2 pentru mesajul principal, două 1×1 pentru cifre, una 2×1 pentru grafic și una pentru un comutator.
Navigare: Bară subțire sus; o casetă „meniu” în grilă poate funcționa ca navigare secundară; pe telefon, casetele se stivuiesc.
Grilă: Grilă de 6 coloane × rânduri de 140px, goluri de 14px, casete 1×1, 2×1, 2×2, 3×2.
Aranjare: Grilă.
Stabilește arhitectura informațională, paginile și fluxurile. Pagini sugerate: Paginile esențiale deduse din cerințe. Fiecare pagină are propria compoziție în limbajul stilului, nu un șablon repetat.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Ridicare de 3px și umbre care cresc la hover (260ms); numere care numără până la valoare la intrare.
Interacțiuni caracteristice: Fiecare casetă are acțiunea ei: comutator, contor, mini-grafic cu hover, rotator de citate; un buton rearanjează dimensiunile.
Tokeni de mișcare: durată implicită 260ms, easing cubic-bezier(.3,.7,.2,1).
Stări: hover: caseta se ridică 3px; active: se micșorează 1%; focus: contur de 3px
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Implementează fiecare interacțiune completă, cu toate stările (repaus, hover, focus, active, dezactivat, eroare, încărcare).

## F. Responsive
Comportament pe dispozitive: Desktop: 6 coloane. Tabletă: 4 coloane, casetele 3×2 devin 4×2. Telefon: 2 coloane, caseta-erou pe toată lățimea, restul 1×1 sau 2×1.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.

## G. Reguli negative
Specific stilului: Casete de aceeași mărime, mai mult de 9 casete pe ecran, text lung într-o casetă mică, accente pe fiecare casetă.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.

## H. Implementare și verificare
Alege cel mai simplu stack care acoperă cerințele și creează fișierele reale ale proiectului; nu livra doar un plan sau un mockup. Implementează fluxurile complete (inclusiv stări goale, de eroare și de încărcare), folosește integrări reale acolo unde sunt cerute și etichetează conținutul demonstrativ. Accesibilitate: HTML semantic, nume accesibile, focus vizibil, contrast de cel puțin 4.5:1 pentru text, ținte tactile de minimum 44px, suport complet pentru tastatură și prefers-reduced-motion. Performanță: imagini dimensionate și cu lazy loading, animații pe transform și opacity, fără JavaScript inutil. Verificare: rulează proiectul în browser și testează la 360, 375, 768, 1280 și 1920 px, apoi raportează ce ai testat efectiv și ce a rămas netestat.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Fiecare casetă are acțiunea ei: comutator, contor, mini-grafic cu hover, rotator de citate; un buton rearanjează dimensiunile. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
