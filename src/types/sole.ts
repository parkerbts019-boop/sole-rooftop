export type VisitMode = 'famille' | 'solo';

export type MenuCategoryId =
  | 'planches'
  | 'pizzas'
  | 'burgers'
  | 'grillades'
  | 'cocktails'
  | 'cafes';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  familyLabel: string;
  soloLabel: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  familyName?: string;
  soloName?: string;
  description: string;
  familyDescription?: string;
  soloDescription?: string;
  priceFcfa: number | null;
  priceDisplay: string;
  image?: string;
  visualType: 'photo' | 'cappuccino';
  portionNoteFamily: string;
  portionNoteSolo: string;
  soloPriority: number;
  familyPriority: number;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface ReservationFormState {
  name: string;
  guests: number;
  date: string;
  time: string;
  mode: VisitMode;
  notes: string;
}
