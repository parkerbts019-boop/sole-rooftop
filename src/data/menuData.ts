import { CartItem, MenuCategory, MenuItem, ReservationFormState, VisitMode } from '../types/sole';

export const WHATSAPP_RAW = '242055555355';
export const PHONE_DISPLAY = '+242 05 555 53 55';
export const PHONE_TEL = 'tel:+242055555355';

export const INSTAGRAM_URL = 'https://instagram.com/solerooftop';
export const TIKTOK_URL = 'https://www.tiktok.com/@solerooftop';
export const WHATSAPP_DIRECT_URL = 'https://wa.me/242055555355';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Sol%C3%A9+Rooftop+Pointe-Noire+Congo';

export const HERO_SAUCE_VIDEO = '/assets/sole_hero_sauce.mp4';
export const HERO_SAUCE_POSTER = '/assets/sole_hero_sauce_poster.jpg';
export const SOLE_LOGO_IMAGE = '/assets/sole_logo_transparent.png';

// Vraies photos jointes (local /assets/aistudio/)
export const PHOTO_ROOFTOP_TABLE = '/assets/aistudio/Screenshot_20261215-152525_1_27e5b14a.png';
export const PHOTO_PLANCHE_GOURMANDE = '/assets/aistudio/Screenshot_20261215-151847_1_e252cbdd.png';
export const PHOTO_PLANCHE_PETITE = '/assets/aistudio/Screenshot_20261215-151844_1_95156965.png';
export const PHOTO_PIZZA_LEGUMES = '/assets/aistudio/Screenshot_20261215-152512_1_7db4d4b2.png';
export const PHOTO_PIZZA_PEPPERONI = '/assets/aistudio/Screenshot_20261215-152616_1_3dc48c71.png';
export const PHOTO_BURGER_CHEDDAR = '/assets/aistudio/Screenshot_20261215-152545_1_cd7955f4.png';
export const PHOTO_TEX_BURGER = '/assets/aistudio/Screenshot_20261215-152028_1_10ba4b6c.png';
export const PHOTO_CAPPUCCINO = '/assets/aistudio/Screenshot_20261215-152600_1_7ef9de4d.png';
export const PHOTO_PLAT_SPECIAL = '/assets/aistudio/Screenshot_20261215-152433_1_16c5a32d.png';
export const PHOTO_PATES_SOLE = '/assets/aistudio/Screenshot_20261215-151926_1_bcf0d284.png';
export const PHOTO_SALADE_SOLE = '/assets/aistudio/Screenshot_20261215-152045_1_ad2d9ed5.png';
export const PHOTO_SANTORINI_AFFICHE = '/assets/aistudio/Screenshot_20261215-151837_1_e0e4e866.png';

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'planches',
    label: 'Planches à Partager',
    familyLabel: 'Planches à Partager',
    soloLabel: 'Planches',
  },
  {
    id: 'pizzas',
    label: 'Pizzas',
    familyLabel: 'Pizzas Familiales',
    soloLabel: 'Pizzas Solo',
  },
  {
    id: 'burgers',
    label: 'Burgers',
    familyLabel: 'Burgers',
    soloLabel: 'Burgers Solo',
  },
  {
    id: 'grillades',
    label: 'Grillades & Spécialités',
    familyLabel: 'Grillades à Partager',
    soloLabel: 'Grillades Solo',
  },
  {
    id: 'cocktails',
    label: 'Cocktails & Boissons',
    familyLabel: 'Cocktails & Boissons',
    soloLabel: 'Cocktails Solo',
  },
  {
    id: 'cafes',
    label: 'Cafés',
    familyLabel: 'Cafés',
    soloLabel: 'Cafés',
  },
];

export interface RichMenuItem extends MenuItem {
  imagePosition?: string;
}

export const MENU_ITEMS: RichMenuItem[] = [
  {
    id: 'planche-gourmande',
    category: 'planches',
    name: 'Planche Gourmande',
    description:
      'La star de Solé, à partager ! Riz parfumé, poulet croustillant, brochettes, plantain doré, frites et club sandwich.',
    priceFcfa: 18000,
    priceDisplay: '18.000 FCFA',
    image: PHOTO_PLANCHE_GOURMANDE,
    imagePosition: 'object-center',
    visualType: 'photo',
    portionNoteFamily: 'La star à partager · 4 à 6 pers.',
    portionNoteSolo: 'Format XXL pour les gros appétits',
    familyPriority: 1,
    soloPriority: 8,
  },
  {
    id: 'planche-classique',
    category: 'planches',
    name: 'Planche Solé',
    description:
      'Assortiment gourmand pour lancer la soirée : brochettes, frites dorées, toasts gratinés et croustillants.',
    priceFcfa: 13000,
    priceDisplay: '13.000 FCFA',
    image: PHOTO_PLANCHE_PETITE,
    imagePosition: 'object-top scale-[1.12]',
    visualType: 'photo',
    portionNoteFamily: 'Idéale à 2 ou 4 personnes',
    portionNoteSolo: 'Format convivial',
    familyPriority: 2,
    soloPriority: 9,
  },
  {
    id: 'pizza-pepperoni',
    category: 'pizzas',
    name: 'Pizza Pepperoni',
    familyName: 'Pizza Pepperoni Familiale',
    soloName: 'Pizza Pepperoni Solo',
    description:
      'Fromage qui tire à l’infini et pepperoni grillé. Attention, la première part disparaît vite.',
    familyDescription:
      'Grande pizza généreuse à partager : fromage qui tire et pepperoni croustillant.',
    soloDescription:
      'Pizza Solo minute : pâte fine, mozzarella fondante qui tire et pepperoni.',
    priceFcfa: null,
    priceDisplay: 'À confirmer',
    image: PHOTO_PIZZA_PEPPERONI,
    imagePosition: 'object-center',
    visualType: 'photo',
    portionNoteFamily: 'Format familial à partager',
    portionNoteSolo: 'Prête rapidement · 1 personne',
    familyPriority: 3,
    soloPriority: 2,
  },
  {
    id: 'pizza-legumes',
    category: 'pizzas',
    name: 'Pizza aux légumes',
    familyName: 'Pizza aux légumes Familiale',
    soloName: 'Pizza aux légumes Solo',
    description:
      'Poivrons croquants, olives, champignons, maïs et mozzarella fondante. Fraîche et pleine de soleil.',
    priceFcfa: null,
    priceDisplay: 'À confirmer',
    image: PHOTO_PIZZA_LEGUMES,
    imagePosition: 'object-[50%_70%]',
    visualType: 'photo',
    portionNoteFamily: 'Format familial à partager',
    portionNoteSolo: 'Option fraîcheur · 1 personne',
    familyPriority: 4,
    soloPriority: 6,
  },
  {
    id: 'double-burger-cheddar',
    category: 'burgers',
    name: 'Double Burger Cheddar',
    soloName: 'Burger Solo — Double Cheddar',
    description:
      'Attention, ça fond de plaisir. Double steak juteux et cheddar fondant dans un pain brioché moelleux.',
    priceFcfa: null,
    priceDisplay: 'À confirmer',
    image: PHOTO_BURGER_CHEDDAR,
    imagePosition: 'object-[50%_62%]',
    visualType: 'photo',
    portionNoteFamily: 'À croquer bien chaud',
    portionNoteSolo: 'Rapide au bar ou en livraison',
    familyPriority: 7,
    soloPriority: 1,
  },
  {
    id: 'poulet-grille',
    category: 'grillades',
    name: 'Poulet Grillé',
    soloName: 'Poulet Grillé Solo',
    description:
      'Filets de poulet grillés, sauce crémeuse maison, légumes sautés et montagne de frites dorées.',
    priceFcfa: null,
    priceDisplay: 'À confirmer',
    image: PHOTO_ROOFTOP_TABLE,
    imagePosition: 'object-[38%_78%] scale-[1.12]',
    visualType: 'photo',
    portionNoteFamily: 'À partager sur le rooftop',
    portionNoteSolo: 'Assiette complète · 1 personne',
    familyPriority: 5,
    soloPriority: 3,
  },
  {
    id: 'viande-grillee',
    category: 'grillades',
    name: 'Viande Grillée',
    description:
      'Pièce de viande grillée saisie à point, accompagnée de frites croustillantes et légumes croquants.',
    priceFcfa: null,
    priceDisplay: 'À confirmer',
    image: PHOTO_ROOFTOP_TABLE,
    imagePosition: 'object-[78%_38%] scale-[1.18]',
    visualType: 'photo',
    portionNoteFamily: 'Grand classique du grill',
    portionNoteSolo: 'Assiette individuelle',
    familyPriority: 6,
    soloPriority: 10,
  },
  {
    id: 'plat-special-sole',
    category: 'grillades',
    name: 'Plat Spécial Solé',
    description:
      'Panier croustillant signature Solé Rooftop à tremper dans notre sauce onctueuse qui coule à volonté.',
    priceFcfa: null,
    priceDisplay: 'À confirmer',
    image: PHOTO_PLAT_SPECIAL,
    imagePosition: 'object-[50%_58%]',
    visualType: 'photo',
    portionNoteFamily: 'Parfait pour picorer ensemble',
    portionNoteSolo: 'Plaisir croustillant au bar',
    familyPriority: 8,
    soloPriority: 7,
  },
  {
    id: 'cocktails-paradise',
    category: 'cocktails',
    name: 'Cocktails Paradise',
    soloName: 'Cocktail Paradise Solo',
    description:
      'Coloré, fruité et glacé : le coucher de soleil de Pointe-Noire directement dans ton verre.',
    priceFcfa: null,
    priceDisplay: 'À confirmer',
    visualType: 'cappuccino', // Renders bespoke tropical sunset cocktail vector artwork (zero AI image)
    portionNoteFamily: 'Verres ou pichets pour la table',
    portionNoteSolo: 'Le compagnon parfait au bar',
    familyPriority: 9,
    soloPriority: 5,
  },
  {
    id: 'cappuccino',
    category: 'cafes',
    name: 'Cappuccino',
    description:
      'Mousse de lait généreuse, espresso intense et touche épicée. La pause douceur dès 9h00.',
    priceFcfa: null,
    priceDisplay: 'À confirmer',
    image: PHOTO_CAPPUCCINO,
    imagePosition: 'object-center',
    visualType: 'photo',
    portionNoteFamily: 'Toute la journée dès 9h',
    portionNoteSolo: 'Pause café calme & rapide',
    familyPriority: 10,
    soloPriority: 4,
  },
  {
    id: 'pates-sauce-sole',
    category: 'grillades',
    name: 'Pâtes Sauce Solé',
    description:
      'Spaghettis nappés d’une sauce tomate mijotée, poivrons doux et fromage râpé. Simple et réconfortant.',
    priceFcfa: null,
    priceDisplay: 'À confirmer',
    image: PHOTO_PATES_SOLE,
    imagePosition: 'object-center',
    visualType: 'photo',
    portionNoteFamily: 'Adoré des petits et grands',
    portionNoteSolo: 'Assiette généreuse',
    familyPriority: 11,
    soloPriority: 11,
  },
  {
    id: 'salade-fraicheur-sole',
    category: 'grillades',
    name: 'Salade Fraîcheur Solé',
    description:
      'Laitue croquante, dés de fromage frais, olives, maïs doux et tomates juteuses.',
    priceFcfa: null,
    priceDisplay: 'À confirmer',
    image: PHOTO_SALADE_SOLE,
    imagePosition: 'object-center',
    visualType: 'photo',
    portionNoteFamily: 'Fraîcheur à poser au centre',
    portionNoteSolo: 'Option légère & fraîche',
    familyPriority: 12,
    soloPriority: 12,
  },
];

export function formatFcfa(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')} FCFA`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(message)}`;
}

export function buildFamilyReserveMessage(guests: number): string {
  return `Bonjour Solé, je veux réserver une table pour ${guests} personnes en famille.`;
}

export function buildSoloDeliveryMessage(): string {
  return 'Bonjour Solé, je veux commander en livraison pour 1 personne.';
}

export function buildGeneralDeliveryMessage(mode: VisitMode): string {
  return mode === 'famille'
    ? 'Bonjour Solé, je veux commander une livraison pour ma famille / mon groupe. We move. You relax.'
    : 'Bonjour Solé, je veux commander une livraison pour 1 personne. We move. You relax.';
}

export function buildSantoriniReserveMessage(): string {
  return 'Bonjour Solé, je veux réserver ma place pour Santorini au Solé (18 Décembre dès 21h — Dress code tout en blanc).';
}

export function buildChristmasReserveMessage(): string {
  return 'Bonjour Solé, je veux réserver pour Noël';
}

export function buildCartWhatsAppMessage(
  cart: CartItem[],
  mode: VisitMode,
  serviceType: 'livraison' | 'sur-place',
  customerAddress: string
): string {
  const modeLabel = mode === 'famille' ? 'Commande Famille / Groupe' : 'Commande Solo';
  const serviceLabel =
    serviceType === 'livraison' ? 'En livraison' : 'Sur place au Rooftop';

  const lines = cart.map(({ item, quantity }) => {
    const label =
      mode === 'famille' && item.familyName
        ? item.familyName
        : mode === 'solo' && item.soloName
          ? item.soloName
          : item.name;
    const linePrice =
      item.priceFcfa !== null
        ? formatFcfa(item.priceFcfa * quantity)
        : 'À confirmer';
    return `- ${quantity}x ${label} (${linePrice})`;
  });

  const knownTotal = cart.reduce(
    (sum, entry) =>
      sum + (entry.item.priceFcfa !== null ? entry.item.priceFcfa * entry.quantity : 0),
    0
  );
  const hasUnpricedItems = cart.some((entry) => entry.item.priceFcfa === null);

  const totalLine =
    knownTotal > 0 && hasUnpricedItems
      ? `Sous-total connu : ${formatFcfa(knownTotal)} (+ plats à confirmer)`
      : knownTotal > 0
        ? `Total : ${formatFcfa(knownTotal)}`
        : 'Total : À confirmer ensemble';

  const addressLine =
    serviceType === 'livraison' && customerAddress.trim()
      ? `\nQuartier / Adresse : ${customerAddress.trim()}`
      : '';

  return [
    `Bonjour Solé Rooftop !`,
    `Mode : ${modeLabel}`,
    `Service : ${serviceLabel}${addressLine}`,
    ``,
    `Ma commande :`,
    ...lines,
    ``,
    totalLine,
  ].join('\n');
}

export function buildReservationWhatsAppMessage(form: ReservationFormState): string {
  const modeText = form.mode === 'famille' ? 'En Famille / Groupe' : 'En Solo';
  const nameText = form.name.trim() || 'Client Solé';
  const dateText = form.date || "Aujourd'hui";
  const timeText = form.time || '20:00';
  const notesLine = form.notes.trim() ? `\nPrécisions : ${form.notes.trim()}` : '';

  return [
    `Bonjour Solé Rooftop, je veux réserver une table :`,
    `- Nom : ${nameText}`,
    `- Nombre de personnes : ${form.guests}`,
    `- Mode : ${modeText}`,
    `- Date : ${dateText}`,
    `- Heure : ${timeText}${notesLine}`,
  ].join('\n');
}

export function getDaysUntilSantorini(): number {
  const now = new Date();
  const target = new Date(now.getFullYear(), 11, 18); // Dec 18
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.ceil((target.getTime() - startOfToday.getTime()) / (1000 * 60 * 60 * 24));
  return diff >= 0 ? diff : 0;
}
