// Shared vocabularies. Every label is [ro, en].
const P = o => Object.fromEntries(Object.entries(o).map(([k, [ro, en]]) => [k, { ro, en }]));
export const CATS = P({ bold: ['Îndrăzneț', 'Bold'], minimal: ['Minimalist', 'Minimal'], futuristic: ['Futurist', 'Futuristic'], playful: ['Jucăuș', 'Playful'], editorial: ['Editorial', 'Editorial'], retro: ['Retro', 'Retro'], immersive: ['Imersiv', 'Immersive'], soft: ['Moale / tactil', 'Soft / tactile'], organic: ['Organic', 'Organic'], technical: ['Tehnic / date', 'Technical / data'], narrative: ['Narativ', 'Narrative'], game: ['Joc / gamificat', 'Game / gamified'], craft: ['Artizanal / print', 'Craft / print'], luxury: ['Elegant / lux', 'Elegant / luxe'] });
export const MOODS = P({ vivid: ['Vii', 'Vivid'], pastel: ['Pastel', 'Pastel'], dark: ['Întunecat', 'Dark'], neon: ['Neon', 'Neon'], earth: ['Pământ', 'Earthy'], mono: ['Monocrom / neutru', 'Mono / neutral'], luxe: ['Metalic / lux', 'Metallic / luxe'] });
export const PROJECTS = {
  portfolio: { ro: 'Portofoliu', en: 'Portfolio', pages: { ro: 'Acasă, Proiecte, Studiu de caz, Despre, Contact', en: 'Home, Projects, Case study, About, Contact' } },
  saas: { ro: 'SaaS', en: 'SaaS', pages: { ro: 'Acasă, Funcții, Prețuri, Autentificare, Aplicație/panou, Documentație', en: 'Home, Features, Pricing, Sign-in, App/dashboard, Docs' } },
  dashboard: { ro: 'Dashboard', en: 'Dashboard', pages: { ro: 'Panou principal, Listă cu filtre, Detaliu, Rapoarte, Setări', en: 'Main panel, Filtered list, Detail, Reports, Settings' } },
  shop: { ro: 'Magazin', en: 'Shop', pages: { ro: 'Catalog, Pagină de produs, Coș, Checkout, Cont', en: 'Catalogue, Product page, Cart, Checkout, Account' } },
  game: { ro: 'Joc în browser', en: 'Browser game', pages: { ro: 'Meniu, Joc, Pauză, Scoruri, Setări', en: 'Menu, Game, Pause, Scores, Settings' } },
  education: { ro: 'Educație', en: 'Education', pages: { ro: 'Cursuri, Lecție, Exercițiu, Progres, Profil', en: 'Courses, Lesson, Exercise, Progress, Profile' } },
  blog: { ro: 'Blog', en: 'Blog', pages: { ro: 'Acasă, Articol, Arhivă/categorii, Despre, Abonare', en: 'Home, Article, Archive/categories, About, Subscribe' } },
  landing: { ro: 'Landing page', en: 'Landing page', pages: { ro: 'Hero, Beneficii, Dovezi reale, Preț/ofertă, Întrebări frecvente, CTA final', en: 'Hero, Benefits, Real proof, Pricing/offer, FAQ, Final CTA' } },
  custom: { ro: 'Personalizat', en: 'Custom', pages: { ro: 'Paginile esențiale deduse din cerințe', en: 'The essential pages inferred from the requirements' } },
};
export const GOALS = ['create', 'redesign', 'refine'];
export const GOAL_LABEL = { create: 'Create Website', redesign: 'Complete Redesign', refine: 'Design Refinement' };
export const GOAL_HINT = { create: { ro: 'Site nou, de la zero', en: 'A new site from scratch' }, redesign: { ro: 'Transformare majoră a unui proiect existent', en: 'Major transformation of an existing project' }, refine: { ro: 'Îmbunătățirea unui site care folosește deja stilul', en: 'Polishing a site already using the style' } };
export const SECTIONS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
export const SECTION_TITLE = { ro: { A: 'Rol și obiectiv', B: 'Direcție vizuală', C: 'Sistem de design', D: 'Layout și arhitectură vizuală', E: 'Interactivitate', F: 'Responsive', G: 'Reguli negative', H: 'Implementare și verificare' }, en: { A: 'Role and objective', B: 'Visual direction', C: 'Design system', D: 'Layout and visual architecture', E: 'Interactivity', F: 'Responsive behaviour', G: 'Negative rules', H: 'Implementation and verification' } };
export const LEVELS = { cx: [['', ''], ['Foarte simplu', 'Very simple'], ['Simplu', 'Simple'], ['Mediu', 'Medium'], ['Avansat', 'Advanced'], ['Expert', 'Expert']], mo: [['Static', 'Static'], ['Aproape static', 'Near static'], ['Subtilă', 'Subtle'], ['Moderată', 'Moderate'], ['Bogată', 'Rich'], ['Intensă', 'Intense']], ix: [['Pasiv', 'Passive'], ['Minimă', 'Minimal'], ['Ușoară', 'Light'], ['Medie', 'Medium'], ['Bogată', 'Rich'], ['Foarte bogată', 'Very rich']], dens: [['', ''], ['Foarte aerisită', 'Very airy'], ['Aerisită', 'Airy'], ['Medie', 'Medium'], ['Densă', 'Dense'], ['Foarte densă', 'Very dense']] };
export const LAYOUTS = P({ split: ['Împărțit', 'Split'], centered: ['Centrat', 'Centred'], grid: ['Grilă', 'Grid'], layered: ['Straturi', 'Layered'], editorial: ['Editorial', 'Editorial'], stack: ['Stivă verticală', 'Vertical stack'], scatter: ['Împrăștiat', 'Scattered'], asym: ['Asimetric calm', 'Quiet asymmetry'], chaos: ['Haotic controlat', 'Controlled chaos'] });
export const SHAPES = P({ sharp: ['Unghiular', 'Sharp'], round: ['Rotunjit', 'Rounded'], organic: ['Organic', 'Organic'] });
export const PALETTE_ROLES = { ro: ['Fundal', 'Suprafață', 'Text', 'Accent', 'Accent 2', 'Text secundar'], en: ['Background', 'Surface', 'Text', 'Accent', 'Accent 2', 'Muted text'] };
export const PRESET_PALETTES = [
  { id: 'ink', name: { ro: 'Cerneală & hârtie', en: 'Ink & paper' }, c: ['#F8F6F1', '#FFFFFF', '#1A1A1A', '#D6402B', '#2B59C3', '#5F5B53'] },
  { id: 'ocean', name: { ro: 'Ocean', en: 'Ocean' }, c: ['#EAF4F8', '#FFFFFF', '#0B2A3B', '#0A7EA4', '#F28F3B', '#476071'] },
  { id: 'forest', name: { ro: 'Pădure', en: 'Forest' }, c: ['#EEF2EA', '#FFFFFF', '#1D2A1E', '#2F7D4F', '#C5792E', '#556557'] },
  { id: 'night', name: { ro: 'Noapte', en: 'Night' }, c: ['#0E1116', '#171C24', '#ECEFF4', '#7AA2F7', '#F7768E', '#9AA5B5'] },
  { id: 'sunset', name: { ro: 'Apus', en: 'Sunset' }, c: ['#FFF3E8', '#FFFFFF', '#2D1B16', '#E4572E', '#6A4C93', '#7A5C50'] },
];
// search synonyms: normalised word -> related words (both languages)
export const SYNONYMS = {
  neon: ['glow', 'luminos', 'cyber'], intunecat: ['dark', 'noapte', 'negru'], dark: ['intunecat', 'noapte', 'negru'], luminos: ['light', 'deschis'], light: ['luminos', 'deschis'],
  minimal: ['minimalist', 'simplu', 'curat', 'clean'], simplu: ['minimal', 'clean'], retro: ['vintage', 'nostalgie', '90s', '80s', 'y2k'], vintage: ['retro'],
  joc: ['game', 'gaming', 'gamified', 'pixel'], game: ['joc', 'gaming', 'pixel'], jucaus: ['playful', 'fun', 'colorat'], playful: ['jucaus', 'fun', 'colorful'], colorat: ['vivid', 'colorful', 'vii'],
  sticla: ['glass', 'blur', 'translucid'], glass: ['sticla', 'blur', 'translucid'], '3d': ['perspectiva', 'imersiv', 'adancime', 'depth'], adancime: ['depth', '3d', 'layers'],
  lux: ['luxury', 'premium', 'elegant', 'aur'], luxury: ['lux', 'premium', 'elegant', 'gold'], elegant: ['lux', 'editorial', 'serif'], revista: ['magazine', 'editorial'], magazine: ['revista', 'editorial'],
  tehnic: ['technical', 'date', 'dashboard', 'data'], date: ['data', 'dashboard', 'tabel'], dashboard: ['panou', 'date', 'analytics'], terminal: ['cli', 'consola', 'tui'],
  natura: ['organic', 'botanic', 'eco', 'plante'], organic: ['natura', 'fluid', 'blob'], mix: ['hibrid'], poveste: ['narativ', 'scrollytelling', 'story'], story: ['poveste', 'narativ'],
  mobil: ['mobile', 'telefon', 'touch'], rapid: ['fast', 'usor', 'light'], accesibil: ['accessible', 'a11y', 'calm', 'contrast'], accessible: ['accesibil', 'a11y', 'calm'],
  gradient: ['aurora', 'mesh', 'degrade'], degrade: ['gradient', 'aurora'], haos: ['chaos', 'anti', 'experimental'], chaos: ['haos', 'anti', 'experimental'], print: ['hartie', 'zine', 'risograph', 'colaj'],
};
