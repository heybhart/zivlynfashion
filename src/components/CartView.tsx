import React, { useState, useMemo } from 'react';
import { ShoppingBag, ArrowRight, Trash2, Tag, Gift, Percent, Plus, Minus, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CartViewProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number, size?: string) => void;
  onRemoveItem: (productId: string, size?: string) => void;
  onNavigate: (view: string) => void;
  promoCode: string;
  onApplyPromoCode: (code: string, multiplier: number, flatDiscount: number, isFreeWrap: boolean) => void;
  currentDiscount: { code: string; multiplier: number; flatAmount: number; isFreeWrap: boolean };
}

export default function CartView({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onNavigate,
  promoCode,
  onApplyPromoCode,
  currentDiscount,
}: CartViewProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccessMsg, setPromoSuccessMsg] = useState('');

  // Calculate Subtotal
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cart]);

  // Apply discounts
  const discountAmount = useMemo(() => {
    if (currentDiscount.multiplier > 0) {
      return Math.round(subtotal * currentDiscount.multiplier);
    }
    if (currentDiscount.flatAmount > 0) {
      return Math.min(currentDiscount.flatAmount, subtotal);
    }
    return 0;
  }, [subtotal, currentDiscount]);

  const wrapCost = useMemo(() => {
    if (cart.length === 0) return 0;
    return currentDiscount.isFreeWrap ? 0 : 150;
  }, [cart, currentDiscount]);

  const deliveryCost = useMemo(() => {
    if (cart.length === 0) return 0;
    return subtotal > 3000 ? 0 : 250; // free delivery above 3000 rupees
  }, [cart, subtotal]);

  const finalTotal = useMemo(() => {
    return Math.max(0, subtotal - discountAmount + wrapCost + deliveryCost);
  }, [subtotal, discountAmount, wrapCost, deliveryCost]);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccessMsg('');

    const code = promoInput.trim().toUpperCase();
    if (!code) return;

    if (code === 'ZIV10') {
      onApplyPromoCode('ZIV10', 0.1, 0, false);
      setPromoSuccessMsg('10% off discount code applied successfully!');
    } else if (code === 'FESTIVE500') {
      onApplyPromoCode('FESTIVE500', 0, 500, false);
      setPromoSuccessMsg('Flat ₹500 discount code applied successfully!');
    } else if (code === 'GOLDENWRAP') {
      onApplyPromoCode('GOLDENWRAP', 0, 0, true);
      setPromoSuccessMsg('Luxury premium velvet casing added free of charge!');
    } else {
      setPromoError('Verification failed: This customized boutique code is invalid.');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="py-24 text-center max-w-md mx-auto space-y-6 animate-fade-in text-left">
        <div className="bg-blush-rose/25 h-20 w-20 rounded-full flex items-center justify-center mx-auto text-deep-plum animate-bounce">
          <ShoppingBag className="w-10 h-10 text-champagne-gold" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-black text-deep-plum">Your Jewel Chamber is Unoccupied</h2>
          <p className="text-sm text-charcoal-ink/75 font-sans leading-relaxed">
            Every queen deserves her crown. Expand your private treasury with hand-crafted chokers, necklaces, and delicate solitaire rings.
          </p>
        </div>
        <button
          onClick={() => onNavigate('shop')}
          className="bg-deep-plum text-ivory-silk hover:bg-opacity-95 text-xs font-bold font-sans uppercase tracking-widest py-4 px-10 rounded-full transition-transform active:scale-95 shadow-md flex items-center justify-center gap-2 mx-auto"
        >
          <span>Begin Gathering Pieces</span>
          <ArrowRight className="w-4 h-4 animate-pulse" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-24 animate-fade-in text-left">
      {/* Header */}
      <div className="border-b border-blush-rose/25 pb-4">
        <span className="text-xs font-mono text-charcoal-ink/40 uppercase">Your Treasury Cabinet</span>
        <h1 className="text-3xl md:text-4xl font-serif font-black text-deep-plum mt-1">Review Your Selection</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Cart Items list */}
        <div className="lg:col-span-8 space-y-4">
          <div className="space-y-4">
            {cart.map((item, index) => (
              <div
                key={`${item.product.id}-${item.selectedSize}`}
                className="bg-white rounded-[24px] p-4 border border-blush-rose/20 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 transition-all hover:border-blush-rose/50"
              >
                {/* Product thumbnail */}
                <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left flex-1">
                  <div className="h-24 w-24 rounded-[16px] overflow-hidden border border-blush-rose/10 bg-white shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-champagne-gold">
                      {item.product.category}
                    </span>
                    <h3 className="font-serif text-base font-bold text-charcoal-ink line-clamp-1">
                      {item.product.name}
                    </h3>
                    {item.selectedSize && (
                      <span className="text-[11px] bg-[#FAF6F1] py-1 px-3 rounded-full text-charcoal-ink/60 border border-blush-rose/15 font-sans mt-1 inline-block font-semibold">
                        Sized: {item.selectedSize}
                      </span>
                    )}
                    <span className="block font-serif text-sm font-semibold text-deep-plum mt-1">
                      ₹{item.product.price.toLocaleString('en-IN')} each
                    </span>
                  </div>
                </div>

                {/* Adjuster controls & subtotal price column */}
                <div className="flex sm:flex-row items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 border-blush-rose/10 pt-3 sm:pt-0">
                  {/* Quantity counters */}
                  <div className="flex items-center bg-[#FAF6F1] border border-blush-rose/30 rounded-full p-1">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1, item.selectedSize)}
                      className="bg-white hover:bg-blush-rose/30 text-charcoal-ink h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm focus:outline-none"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="font-mono text-xs font-bold text-charcoal-ink w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1, item.selectedSize)}
                      className="bg-white hover:bg-blush-rose/30 text-charcoal-ink h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm focus:outline-none"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  {/* Subtotal of item */}
                  <div className="text-right sm:w-28 font-serif font-black text-deep-plum text-base">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </div>

                  {/* Remove action button */}
                  <button
                    onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                    className="p-2 text-charcoal-ink/40 hover:text-red-700 transition-colors focus:outline-none"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sizing Help alert */}
          <div className="bg-white border border-blush-rose/20 rounded-[20px] p-5 flex items-start gap-3">
            <Gift className="w-5 h-5 text-champagne-gold shrink-0 mt-0.5" />
            <div className="text-xs text-charcoal-ink/75 leading-relaxed font-sans">
              <p className="font-semibold text-deep-plum uppercase tracking-wider text-[10px]">Your Order Includes Exquisite Wrapping</p>
              <p className="mt-1">Every individual piece reaches your possession within a premium hardbound deep-plum slider box, safely nested inside velvet foam cushioning, accompanied by an authentic product custody guide.</p>
            </div>
          </div>
        </div>

        {/* Right Side: Price checkout summary form */}
        <div className="lg:col-span-4 space-y-6">
          {/* Promo code card */}
          <div className="bg-white rounded-[24px] p-6 border border-blush-rose/25 shadow-sm space-y-4">
            <h3 className="font-serif text-base font-bold text-deep-plum flex items-center gap-2">
              <Tag className="w-4 h-4 text-champagne-gold" />
              Promotional Codes
            </h3>

            {currentDiscount.code ? (
              <div className="bg-[#FAF6F1] border border-champagne-gold/30 rounded-2xl p-3 flex items-center justify-between text-xs font-semibold text-deep-plum animate-fade-in">
                <div className="flex items-center gap-2">
                  <span className="bg-champagne-gold text-charcoal-ink px-2 py-0.5 rounded uppercase font-bold text-[9px] tracking-widest">{currentDiscount.code}</span>
                  <span className="text-charcoal-ink/60">Applied!</span>
                </div>
                <button
                  onClick={() => onApplyPromoCode('', 0, 0, false)}
                  className="text-red-600 hover:underline hover:text-red-800 text-[10px] uppercase font-bold tracking-wider"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter Coupon Code (e.g. ZIV10)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-2.5 px-4 text-xs font-sans focus:outline-none focus:border-champagne-gold uppercase"
                  />
                  <button
                    type="submit"
                    className="bg-deep-plum hover:bg-opacity-95 text-ivory-silk py-2.5 px-4 rounded-full text-xs font-bold tracking-wide uppercase transition-all"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-[10px] text-red-600 font-bold tracking-wide pl-2 animate-fade-in">{promoError}</p>}
                {promoSuccessMsg && <p className="text-[10px] text-green-700 font-bold tracking-wide pl-2 animate-fade-in">{promoSuccessMsg}</p>}

                {/* VIP codes hinting */}
                <div className="bg-champagne-gold/5 border border-champagne-gold/20 rounded-2xl p-3 text-[10px] text-charcoal-ink/60 space-y-1 mt-3">
                  <p className="font-bold text-deep-plum">Available Patron codes to try:</p>
                  <ul className="list-disc leading-relaxed pl-3 uppercase">
                    <li><strong className="text-champagne-gold font-bold">ZIV10</strong>: Flat 10% Off Solitaires</li>
                    <li><strong className="text-champagne-gold font-bold">FESTIVE500</strong>: Flat ₹500 Discount off standard rates</li>
                    <li><strong className="text-champagne-gold font-bold">GOLDENWRAP</strong>: Free VIP Custom Velvet Box wrap (saves ₹150)</li>
                  </ul>
                </div>
              </form>
            )}
          </div>

          {/* Pricing Ledger summary card */}
          <div className="bg-[#FAF6F1]/75 rounded-[24px] p-6 border border-blush-rose/25 shadow-sm space-y-5">
            <h3 className="font-serif text-base font-bold text-deep-plum">Billing Ledger Summary</h3>

            <div className="space-y-3.5 text-sm font-sans text-charcoal-ink/85 border-b border-blush-rose/20 pb-4">
              <div className="flex justify-between">
                <span className="text-charcoal-ink/70">Raw Items Subtotal</span>
                <span className="font-mono font-bold">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-green-700 font-semibold">
                  <span className="flex items-center gap-1">
                    <Percent className="w-3.5 h-3.5" /> Promotion ({currentDiscount.code})
                  </span>
                  <span className="font-mono">- ₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-charcoal-ink/70 flex items-center gap-1">
                  Custom Velvet Casing wrap
                </span>
                <span className="font-mono font-bold">
                  {wrapCost === 0 ? <span className="text-green-700">Complements</span> : `₹${wrapCost}`}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-charcoal-ink/70">Insured Indian Delivery charges</span>
                <span className="font-mono font-bold">
                  {deliveryCost === 0 ? <span className="text-green-700">Free Offset</span> : `₹${deliveryCost}`}
                </span>
              </div>

              {subtotal <= 3000 && (
                <p className="text-[10px] text-champagne-gold font-bold italic tracking-wide leading-relaxed text-right mt-1">
                  Add designs for ₹{(3000 - subtotal).toLocaleString('en-IN')} more to unlock Complimentary Delivery!
                </p>
              )}
            </div>

            {/* Total */}
            <div className="flex justify-between items-end border-b border-blush-rose/20 pb-4">
              <span className="font-serif text-base font-bold text-deep-plum">Simulated Total</span>
              <div className="text-right">
                <span className="text-[9px] text-charcoal-ink/40 font-mono block uppercase">Inclusive of all local taxes</span>
                <span className="font-serif font-black text-2xl text-deep-plum tracking-wide">
                  ₹{finalTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Proceed to checkout trigger */}
            <button
              onClick={() => onNavigate('checkout')}
              className="w-full bg-deep-plum text-ivory-silk hover:bg-opacity-95 font-bold text-xs uppercase tracking-widest py-4 px-6 rounded-full shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4 text-champagne-gold" />
            </button>

            <button
              onClick={() => onNavigate('shop')}
              className="w-full text-center text-xs font-bold text-deep-plum hover:text-champagne-gold transition-colors font-sans py-2"
            >
              Continue Jewelry Gathering
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
