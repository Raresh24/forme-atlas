# Gradient Aurora — refine

## A. Rol și obiectiv
Acționează ca designer UX/UI senior, director artistic și dezvoltator frontend. Proiectul folosește deja stilul „Gradient Aurora”. Context: tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: Landing page, SaaS, Portofoliu, Educație. Auditează-l și rafinează-l: tipografie, coerență, spacing, ierarhie, stări, mișcare, responsive și performanță. Păstrează identitatea și structura de bază și reutilizează componentele potrivite; nu rescrie ce funcționează.

## B. Direcție vizuală
Câmpuri de culoare difuze care se mișcă lent în spatele unui conținut aerisit. Atmosfera e calmă, optimistă și clară.
Trăsături definitorii: gradient mesh, blur larg, fundal luminos, mișcare lentă, centrat.
Atmosferă cromatică: Pastel. Formă: Rotunjit. Temă: luminoasă.
Direcția imaginilor: Gradienți generați, fără fotografii; opțional mockup-uri de produs pe suprafețe albe cu umbră violet.
Direcția există deja: întărește-o prin consecvență și finețe, nu prin elemente decorative noi.

## C. Sistem de design
Tipografie: titluri — Outfit (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; text — Manrope (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scară: bază 16px, raport 1.333 → h1 50.5px (fluid, cu clamp()), h2 37.9px, h3 28.4px, h4 21.3px, text 16px, small 12px. Outfit semi-bold la 56–80px cu spațiere strânsă; Manrope 17px pentru corp; text închis pe fundal luminos.
Paletă (HEX): Fundal #FBF9FF · Suprafață #FFFFFF · Text #1B1537 · Accent #6D4AFF · Accent 2 #FF4FA8 · Text secundar #5E5A7A.
Contrast: text pe fundal 16.6:1; text pe suprafață 17.4:1; accent pe fundal 4.9:1.
Alb cu nuanță de lavandă, text indigo închis, câmpuri violet–roz–mentă la 55–70% opacitate, blur de 80–120px.
Spațiere: unitate 8px (multipli); densitate: aerisită.
Forme și borduri: rază 20px; bordură 1px solid rgba(27,21,55,.10); umbră 0 10px 40px rgba(109,74,255,.14).
Textură: Zgomot fin (opacitate 4%) peste gradient pentru a evita benzile.
Componente de bază: Aurora hero, Mood chips, Soft card, Gradient button, Pill badge.
Tokeni CSS: --bg: #FBF9FF; --surface: #FFFFFF; --text: #1B1537; --accent: #6D4AFF; --accent-2: #FF4FA8; --muted: #5E5A7A.
Compară valorile actuale cu tokenii de mai jos, raportează abaterile și corectează-le; unifică valorile aproape identice într-un singur token.

## D. Layout și arhitectură vizuală
Compoziție: Un titlu centrat deasupra a trei câmpuri de aurora (violet, roz, mentă); sub el, un rând de chipuri-stare care schimbă paleta fundalului.
Navigare: Bară mică în formă de pastilă, centrată sus, cu fundal alb 70% și blur; pe telefon se restrânge la logo și buton meniu.
Grilă: Coloană centrală de 720px, secțiuni late de 1120px pentru carduri.
Aranjare: Centrat.
Nu muta structura de bază (Paginile esențiale deduse din cerințe). Ajustează ordinea vizuală, alinierile, ritmul vertical și densitatea; elimină secțiunile care repetă aceeași soluție.
Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.

## E. Interactivitate
Intensitate a mișcării: ECHILIBRATĂ. Folosește mișcarea pentru feedback, ierarhie și tranziții între stări; maximum un efect continuu pe ecran, cu buton de oprire.
Nivel de interactivitate: MEDIU. Include interacțiunile caracteristice ale stilului în zonele principale și micro-feedback pe controale.
Limbaj de mișcare: Câmpuri care derivă 18–30s pe transform; tranziție de paletă 500ms; reacție lentă la cursor.
Interacțiuni caracteristice: Chipuri „dispoziție” (calm, energie, noapte) care recolorează aurora; cursorul atrage un câmp de culoare; buton cu gradient care curge.
Tokeni de mișcare: durată implicită 500ms, easing cubic-bezier(.4,0,.2,1).
Stări: hover: gradientul butonului se deplasează; focus: inel violet de 3px
Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.
Cu prefers-reduced-motion sau cu animațiile oprite, înlocuiește mișcarea cu un echivalent static (schimbare de culoare, contur, poziție finală) și păstrează funcția fiecărui control. Orice interacțiune bazată pe hover are echivalent la atingere și tastatură; orice gest (swipe, drag) are un control explicit.
Inventariază interacțiunile existente, completează stările lipsă (focus, active, dezactivat, eroare) și uniformizează duratele și easing-urile; elimină mișcarea care nu are rol.

## F. Responsive
Comportament pe dispozitive: Desktop: hero centrat + trei carduri. Tabletă: carduri în două coloane. Telefon: o coloană, câmpurile scad la două pentru performanță.
Puncte de control: 360 / 375 px (telefon), 768 px (tabletă), 1280 px (desktop), 1920 px (ecran mare). Ținte tactile de minimum 44px, fără derulare orizontală accidentală, text de minimum 16px pe telefon.
Corectează punctele de rupere problematice fără a schimba structura generală.

## G. Reguli negative
Specific stilului: Gradienți saturați sub text, mai mult de patru culori, animații rapide, benzi vizibile fără zgomot.
Nu adăuga componente care diluează stilul sau afectează lizibilitatea; nu folosi imagini stoc generice, lorem ipsum vizibil sau date inventate prezentate ca reale; nu lăsa text trunchiat, elemente care par interactive dar nu fac nimic sau derulare orizontală accidentală.
Nu schimba identitatea vizuală, rutele sau structura de date.

## H. Implementare și verificare
Începe cu o listă de probleme ordonate după severitate, apoi aplică modificări mici și verificabile; nu schimba arhitectura, rutele sau logica. Accesibilitate: contrast de cel puțin 4.5:1, focus vizibil, ținte de 44px, prefers-reduced-motion. Performanță: măsoară înainte și după (dimensiune imagini, layout shift, JavaScript). Verificare: repetă testele în browser la 360, 375, 768, 1280 și 1920 px și raportează ce s-a îmbunătățit, ce a rămas și ce ai ales să nu modifici.
Tehnologie: alege cea mai simplă soluție potrivită proiectului.
Criteriu de acceptare specific stilului: Chipuri „dispoziție” (calm, energie, noapte) care recolorează aurora; cursorul atrage un câmp de culoare; buton cu gradient care curge. Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.
