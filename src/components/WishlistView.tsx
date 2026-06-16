import React from 'react';
import { Heart, ShoppingBag, Eye, Trash2, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface WishlistViewProps {
  products: Product[];
  wishlist: string[];
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onNavigate: (view: string, productId?: any) => void;
}

export default function WishlistView({
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onNavigate,
}: WishlistViewProps) {
  // Find products that are wishlisted
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  if (savedProducts.length === 0) {
    return (
      <div className="py-24 text-center max-w-md mx-auto space-y-6 animate-fade-in text-left">
        <div className="bg-blush-rose/25 h-20 w-20 rounded-full flex items-center justify-center mx-auto text-deep-plum animate-pulse">
          <Heart className="w-10 h-10 text-champagne-gold" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-black text-deep-plum">Your Wishlist Chamber is Silent</h2>
          <p className="text-sm text-charcoal-ink/75 font-sans leading-relaxed">
            Spot something that sparks visual confidence? Star it during your catalog browsing to store it here for your premium festive matches.
          </p>
        </div>
        <button
          onClick={() => onNavigate('shop')}
          className="bg-deep-plum text-ivory-silk hover:bg-opacity-95 text-xs font-bold font-sans uppercase tracking-widest py-4 px-10 rounded-full transition-transform active:scale-95 shadow-md flex items-center justify-center gap-2 mx-auto"
        >
          <span>Gather Your Desires</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-24 animate-fade-in text-left">
      {/* Header */}
      <div className="border-b border-blush-rose/25 pb-4">
        <span className="text-xs font-mono text-charcoal-ink/40 uppercase">Your private treasury cabinet</span>
        <h1 className="text-3xl md:text-4xl font-serif font-black text-deep-plum mt-1">Starred Luxury Saved Designs</h1>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {savedProducts.map((prod) => (
          <div
            key={prod.id}
            className="group relative bg-[#FAF6F1] rounded-[20px] p-4 border border-blush-rose/20 shadow-sm flex flex-col justify-between cursor-pointer"
            onClick={() => onNavigate('product', prod.id)}
          >
            {/* Thumbnail */}
            <div>
              <div className="relative rounded-[16px] aspect-square overflow-hidden bg-white mb-4">
                <img
                  src={prod.images[0]}
                  alt={prod.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Remove from wishlist */}
                <button
                  type="button"
                  onClick={(e) => onToggleWishlist(prod.id, e)}
                  className="absolute top-3 right-3 p-2 bg-[#FAF6F1]/85 rounded-full shadow hover:bg-red-50 hover:text-red-600 transition-colors z-20"
                  aria-label="Remove from Starred Wishlist"
                  title="Remove from Starred"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Text metadata */}
              <div className="px-1 text-left">
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-champagne-gold block mb-1">
                  {prod.category}
                </span>
                <h3 className="font-serif text-sm font-bold text-charcoal-ink group-hover:text-deep-plum transition-colors line-clamp-1">
                  {prod.name}
                </h3>
                <span className="price-tag text-[9px] block mt-1 tracking-wide uppercase">SKU: {prod.sku}</span>
              </div>
            </div>

            {/* Bottom Actions banner */}
            <div className="mt-4 pt-3 border-t border-blush-rose/20 flex items-center justify-between">
              <span className="font-serif font-black text-sm text-deep-plum">
                ₹{prod.price.toLocaleString('en-IN')}
              </span>

              {/* Move to Chamber cart action */}
              <button
                onClick={(e) => {
                  onAddToCart(prod, e);
                  // Optionally clean from wishlist when migrating to cart or keep it! Keeping it matches standard deluxe experiences or we can provide clear buttons. Let's do instant Cart inclusion.
                }}
                className="bg-deep-plum text-ivory-silk py-1.5 px-3.5 rounded-full text-[10px] font-sans font-bold tracking-widest uppercase hover:bg-opacity-95 active:scale-95 transition-all flex items-center gap-1.5 shadow"
              >
                <ShoppingBag className="w-3 h-3 text-champagne-gold" />
                <span>Move to Cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
