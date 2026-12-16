import React, { useMemo, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, RichMenuItem } from '../data/menuData';
import { CartItem, MenuCategoryId, MenuItem, VisitMode } from '../types/sole';
import { CocktailParadiseArtwork } from './SoleVisuals';

interface MenuSectionProps {
  mode: VisitMode;
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

export function MenuSection({
  mode,
  cart,
  onAddToCart,
  onUpdateQuantity,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | MenuCategoryId>('all');

  const orderedCategories = useMemo(() => {
    if (mode === 'famille') {
      return MENU_CATEGORIES;
    }
    const soloOrder: MenuCategoryId[] = [
      'burgers',
      'pizzas',
      'grillades',
      'cocktails',
      'cafes',
      'planches',
    ];
    return [...MENU_CATEGORIES].sort(
      (a, b) => soloOrder.indexOf(a.id) - soloOrder.indexOf(b.id)
    );
  }, [mode]);

  const sortedAndFilteredItems: RichMenuItem[] = useMemo(() => {
    const items =
      activeCategory === 'all'
        ? [...MENU_ITEMS]
        : MENU_ITEMS.filter((item) => item.category === activeCategory);

    return items.sort((a, b) =>
      mode === 'famille'
        ? a.familyPriority - b.familyPriority
        : a.soloPriority - b.soloPriority
    );
  }, [activeCategory, mode]);

  const getCartQty = (id: string) =>
    cart.find((c) => c.item.id === id)?.quantity ?? 0;

  const getCategoryLabel = (catId: MenuCategoryId) => {
    const found = MENU_CATEGORIES.find((c) => c.id === catId);
    if (!found) return '';
    return mode === 'famille' ? found.familyLabel : found.soloLabel;
  };

  return (
    <section
      id="menu"
      className="relative bg-[#14493A] text-[#FDFBF5] py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-bold text-[#E9D48B] mb-1.5">
              {mode === 'famille'
                ? 'Mode Famille · Planches & Pizzas Familiales en vedette'
                : 'Mode Solo · Plats rapides & bar en vedette'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FDFBF5]">
              La Carte du Solé
            </h2>
          </div>

          <p className="text-sm text-[#FDFBF5]/85 max-w-md">
            Clique sur <strong className="text-[#E9D48B]">+ Ajouter</strong> pour remplir ton panier et commander en 1 clic sur WhatsApp.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Catégories du menu"
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer active:scale-95 ${
              activeCategory === 'all'
                ? 'bg-[#E9D48B] text-[#0F3D2E]'
                : 'bg-[#0F3D2E] text-[#FDFBF5] border border-[#E9D48B]/30 hover:border-[#E9D48B]'
            }`}
          >
            Tout voir
          </button>

          {orderedCategories.map((cat) => {
            const label = mode === 'famille' ? cat.familyLabel : cat.soloLabel;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer active:scale-95 ${
                  isSelected
                    ? 'bg-[#E9D48B] text-[#0F3D2E]'
                    : 'bg-[#0F3D2E] text-[#FDFBF5] border border-[#E9D48B]/30 hover:border-[#E9D48B]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedAndFilteredItems.map((item) => {
            const qty = getCartQty(item.id);
            const displayName =
              mode === 'famille' && item.familyName
                ? item.familyName
                : mode === 'solo' && item.soloName
                  ? item.soloName
                  : item.name;
            const displayDesc =
              mode === 'famille' && item.familyDescription
                ? item.familyDescription
                : mode === 'solo' && item.soloDescription
                  ? item.soloDescription
                  : item.description;
            const portionNote =
              mode === 'famille' ? item.portionNoteFamily : item.portionNoteSolo;

            return (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl overflow-hidden bg-[#FDFBF5] text-[#1A2E28] border border-[#E9D48B]/70 shadow-md transition-transform duration-150 hover:-translate-y-1"
              >
                {/* 4:3 Clean Cropped Real Photo / Vector Artwork */}
                <div className="aspect-[4/3] w-full bg-[#0F3D2E] overflow-hidden relative">
                  {item.visualType === 'cappuccino' ? (
                    <CocktailParadiseArtwork />
                  ) : item.image ? (
                    <img
                      src={item.image}
                      alt={displayName}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${item.imagePosition ?? 'object-center'}`}
                    />
                  ) : null}
                </div>

                {/* Card Body — Zero truncation */}
                <div className="flex flex-col flex-1 p-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-[#0F3D2E]/80 mb-1.5 leading-snug">
                    <span>{getCategoryLabel(item.category)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{portionNote}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0F3D2E] leading-snug mb-2">
                    {displayName}
                  </h3>

                  <p className="text-sm text-[#1A2E28] leading-relaxed mb-5 flex-1">
                    {displayDesc}
                  </p>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E9D48B]/60">
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#1A2E28]/65">
                        Prix
                      </span>
                      <span className="text-base sm:text-lg font-bold tabular-nums text-[#0F3D2E]">
                        {item.priceDisplay}
                      </span>
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        aria-label={`Ajouter ${displayName} au panier`}
                        className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-[#0F3D2E] hover:bg-[#14493A] text-[#E9D48B] font-bold text-[13px] leading-none text-center transition-transform hover:scale-[1.03] active:scale-[0.95] cursor-pointer shrink-0"
                      >
                        <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Ajouter</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-1 bg-[#0F3D2E] text-[#FDFBF5] rounded-xl p-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`Retirer un ${displayName}`}
                          className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-[#14493A] text-[#E9D48B] transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <span className="min-w-[28px] text-center font-bold tabular-nums text-[#FDFBF5]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={`Ajouter encore ${displayName}`}
                          className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-[#14493A] text-[#E9D48B] transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
