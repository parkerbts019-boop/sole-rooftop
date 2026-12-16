import React, { useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  formatFcfa,
} from '../data/menuData';
import { CartItem, VisitMode } from '../types/sole';

interface CartBottomDrawerProps {
  cart: CartItem[];
  mode: VisitMode;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onClearCart: () => void;
}

export function CartBottomDrawer({
  cart,
  mode,
  isOpen,
  onOpenChange,
  onUpdateQuantity,
  onClearCart,
}: CartBottomDrawerProps) {
  const [serviceType, setServiceType] = useState<'livraison' | 'sur-place'>('livraison');
  const [address, setAddress] = useState('');

  const totalCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const knownTotal = cart.reduce(
    (sum, entry) =>
      sum + (entry.item.priceFcfa !== null ? entry.item.priceFcfa * entry.quantity : 0),
    0
  );
  const hasUnpricedItems = cart.some((entry) => entry.item.priceFcfa === null);

  const summaryTotalText =
    knownTotal > 0 && hasUnpricedItems
      ? `${formatFcfa(knownTotal)} + à confirmer`
      : knownTotal > 0
        ? formatFcfa(knownTotal)
        : 'À confirmer';

  const whatsappOrderUrl = buildWhatsAppUrl(
    buildCartWhatsAppMessage(cart, mode, serviceType, address)
  );

  const quickWhatsAppUrl = buildWhatsAppUrl(
    mode === 'famille'
      ? 'Bonjour Solé Rooftop, je vous écris pour une table ou une commande en famille.'
      : 'Bonjour Solé Rooftop, je vous écris pour une commande solo.'
  );

  return (
    <>
      {/* 50px Circular Floating WhatsApp Button with 20px bottom margin */}
      {totalCount === 0 && !isOpen && (
        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacter Solé Rooftop sur WhatsApp"
          className="fixed bottom-5 right-5 z-40 w-[50px] h-[50px] rounded-full inline-flex items-center justify-center bg-[#0F3D2E] hover:bg-[#14493A] text-[#E9D48B] border-2 border-[#E9D48B] shadow-lg transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E9D48B]"
        >
          <MessageCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
        </a>
      )}

      {/* Compact Sticky Bottom Cart Bar */}
      {totalCount > 0 && !isOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0F3D2E]/95 backdrop-blur-md border-t border-[#E9D48B]/40 px-3 py-2 sm:px-6">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onOpenChange(true)}
              className="flex items-center gap-3 min-h-[44px] flex-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D48B] rounded-xl px-2"
            >
              <span className="w-10 h-10 rounded-xl bg-[#E9D48B] text-[#0F3D2E] font-bold flex items-center justify-center shrink-0 tabular-nums">
                {totalCount}
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-[#FDFBF5]/85">
                  Panier · {mode === 'famille' ? 'Mode Famille' : 'Mode Solo'}
                </span>
                <span className="block text-sm sm:text-base font-bold text-[#FDFBF5] tabular-nums">
                  {summaryTotalText}
                </span>
              </span>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenChange(true)}
                className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-[#E9D48B] hover:bg-[#f0df9f] text-[#0F3D2E] font-bold text-[13px] leading-none text-center cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Panier</span>
              </button>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discuter sur WhatsApp"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#14493A] hover:bg-[#0F3D2E] border border-[#E9D48B]/50 text-[#E9D48B] shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Up Cart Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F3D2E]/75 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Votre panier Solé Rooftop"
        >
          <div className="w-full sm:max-w-xl max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#FDFBF5] text-[#1A2E28] border border-[#E9D48B] shadow-2xl overflow-hidden">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E9D48B]/60 bg-[#FDFBF5]">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0F3D2E]">
                  Votre Panier
                </h3>
                <p className="text-xs font-semibold text-[#1A2E28]/80">
                  {mode === 'famille' ? 'Commande Famille / Groupe' : 'Commande Solo'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    aria-label="Vider le panier"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#0F3D2E]/80 hover:text-[#0F3D2E] hover:bg-[#0F3D2E]/10 cursor-pointer"
                  >
                    <Trash2 className="w-5 h-5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Fermer le panier"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-[#0F3D2E]/10 hover:bg-[#0F3D2E]/20 text-[#0F3D2E] cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {cart.length === 0 ? (
                <div className="py-10 text-center space-y-3">
                  <p className="font-display text-xl font-bold text-[#0F3D2E]">
                    Votre panier est vide
                  </p>
                  <p className="text-sm text-[#1A2E28]/80">
                    Ajoutez des planches, pizzas, burgers ou cocktails depuis la carte.
                  </p>
                </div>
              ) : (
                <>
                  <ul className="divide-y divide-[#E9D48B]/45">
                    {cart.map(({ item, quantity }) => {
                      const label =
                        mode === 'famille' && item.familyName
                          ? item.familyName
                          : mode === 'solo' && item.soloName
                            ? item.soloName
                            : item.name;
                      return (
                        <li
                          key={item.id}
                          className="py-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-base text-[#0F3D2E] leading-snug">
                              {label}
                            </p>
                            <p className="text-sm text-[#1A2E28]/80 tabular-nums">
                              {item.priceFcfa !== null
                                ? formatFcfa(item.priceFcfa * quantity)
                                : 'Prix à confirmer'}
                            </p>
                          </div>

                          <div className="inline-flex items-center gap-1 bg-[#0F3D2E] text-[#FDFBF5] rounded-xl p-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              aria-label={`Diminuer ${label}`}
                              className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-[#14493A] text-[#E9D48B] cursor-pointer"
                            >
                              <Minus className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <span className="min-w-[26px] text-center font-bold tabular-nums text-[#FDFBF5]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              aria-label={`Augmenter ${label}`}
                              className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-[#14493A] text-[#E9D48B] cursor-pointer"
                            >
                              <Plus className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="space-y-3 pt-2">
                    <span className="block text-sm font-bold text-[#0F3D2E]">
                      Comment souhaitez-vous recevoir votre commande ?
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setServiceType('livraison')}
                        className={`min-h-[46px] px-3 py-2.5 rounded-xl font-bold text-[13px] border transition-colors cursor-pointer ${
                          serviceType === 'livraison'
                            ? 'bg-[#0F3D2E] text-[#E9D48B] border-[#0F3D2E]'
                            : 'bg-[#FDFBF5] text-[#0F3D2E] border-[#E9D48B]'
                        }`}
                      >
                        Livraison
                      </button>
                      <button
                        type="button"
                        onClick={() => setServiceType('sur-place')}
                        className={`min-h-[46px] px-3 py-2.5 rounded-xl font-bold text-[13px] border transition-colors cursor-pointer ${
                          serviceType === 'sur-place'
                            ? 'bg-[#0F3D2E] text-[#E9D48B] border-[#0F3D2E]'
                            : 'bg-[#FDFBF5] text-[#0F3D2E] border-[#E9D48B]'
                        }`}
                      >
                        Sur place au Rooftop
                      </button>
                    </div>

                    {serviceType === 'livraison' && (
                      <div>
                        <label
                          htmlFor="cart-delivery-address"
                          className="block text-xs font-semibold text-[#1A2E28]/80 mb-1"
                        >
                          Quartier / Repère à Pointe-Noire (optionnel)
                        </label>
                        <input
                          id="cart-delivery-address"
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Ex : Centre-ville, Mpita, Côte Sauvage..."
                          className="w-full min-h-[46px] px-3.5 py-2 rounded-xl bg-[#FDFBF5] border border-[#0F3D2E]/25 text-[#1A2E28] placeholder:text-[#1A2E28]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]"
                        />
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Footer Action */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-[#E9D48B]/60 bg-[#FDFBF5] space-y-3">
                <div className="flex items-center justify-between text-base">
                  <span className="font-semibold text-[#0F3D2E]">Total estimé</span>
                  <span className="font-bold text-lg text-[#0F3D2E] tabular-nums">
                    {summaryTotalText}
                  </span>
                </div>

                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0F3D2E] hover:bg-[#14493A] text-[#E9D48B] font-bold text-[13px] leading-none text-center shadow-lg transition-transform active:scale-[0.98]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Commander</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
