import React, { useState, useRef } from 'react';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: any;
  product: Product;
  isWishlisted: boolean;
  onNavigate: (view: string, productId?: any) => void;
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
}

export default function ProductCard({
  product,
  isWishlisted,
  onNavigate,
  onToggleWishlist,
  onAddToCart,
}: ProductCardProps) {
  // Light catch state
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onNavigate('product', product.id)}
      className="group relative bg-[#FAF6F1] rounded-[20px] p-4 transition-all duration-500 ease-out cursor-pointer hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(74,25,66,0.12)] border border-blush-rose/20 overflow-hidden flex flex-col justify-between"
      style={{
        boxShadow: '0 8px 30px rgba(74,25,66,0.04)',
      }}
    >
      {/* Dynamic Light-Catch Gemstone Layer */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(circle 90px at ${coords.x}px ${coords.y}px, rgba(201, 162, 39, 0.12), transparent 75%)`,
          }}
        />
      )}

      <div>
        {/* Image Frame */}
        <div className="relative rounded-[16px] aspect-square overflow-hidden bg-white mb-4 border border-blush-rose/10">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
            referrerPolicy="no-referrer"
          />

          {/* Badge overlays */}
          <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5 pointer-events-none">
            {product.bestSeller && (
              <span className="bg-deep-plum text-ivory-silk text-[8px] font-bold uppercase tracking-[0.18em] py-1 px-2.5 rounded-full shadow-sm">
                Best Seller
              </span>
            )}
            {product.newArrival && (
              <span className="bg-champagne-gold text-charcoal-ink text-[8px] font-bold uppercase tracking-[0.18em] py-1 px-2.5 rounded-full shadow-sm">
                New
              </span>
            )}
          </div>

          {/* Quick interactive wishlist action button */}
          <button
            type="button"
            onClick={(e) => onToggleWishlist(product.id, e)}
            className="absolute top-3 right-3 z-20 p-2.5 bg-[#FAF6F1]/85 backdrop-blur-md rounded-full shadow-md text-charcoal-ink hover:text-deep-plum hover:bg-[#FAF6F1] transition-all transform hover:scale-110 active:scale-95"
            aria-label={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <Heart
              className={`w-4 h-4 transition-transform duration-350 ${
                isWishlisted
                  ? 'fill-deep-plum text-deep-plum scale-110'
                  : 'text-charcoal-ink'
              }`}
            />
          </button>

          {/* Interactive slide-up Quick Add and Quick View triggers on desktop */}
          <div className="hidden md:flex absolute inset-x-3 bottom-3 z-20 gap-2 transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-350 ease-out">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('product', product.id);
              }}
              className="flex-1 bg-white/90 backdrop-blur-sm text-charcoal-ink hover:bg-white p-2.5 rounded-full text-xs font-semibold tracking-wide flex items-center justify-center gap-1 shadow-md transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Details</span>
            </button>
            <button
              onClick={(e) => onAddToCart(product, e)}
              className="flex-1 bg-deep-plum text-ivory-silk hover:bg-opacity-95 p-2.5 rounded-full text-xs font-semibold tracking-wide flex items-center justify-center gap-1 shadow-md transition-all active:scale-95"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-champagne-gold" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>

        {/* Product Details info */}
        <div className="px-1 text-left">
          {/* Category */}
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-champagne-gold block mb-1">
            {product.category}
          </span>

          {/* Title */}
          <h3 className="font-serif text-[15px] leading-tight text-charcoal-ink group-hover:text-deep-plum transition-colors line-clamp-1 mb-1 font-semibold">
            {product.name}
          </h3>

          {/* Stars */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex text-champagne-gold">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(product.rating) ? 'fill-champagne-gold font-bold' : 'opacity-30'
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] text-charcoal-ink/50 font-medium">({product.reviewsCount})</span>
          </div>
        </div>
      </div>

      {/* Pricing Footnote & Simple Mobile quick buy toggles */}
      <div className="mt-2 pt-2 px-1 border-t border-blush-rose/20 flex items-center justify-between">
        <span className="font-serif font-black text-[16px] text-deep-plum tracking-wide">
          ₹{product.price.toLocaleString('en-IN')}
        </span>

        {/* Handy mobile-only explicit CTA to cart (since no hover state is possible) */}
        <button
          onClick={(e) => onAddToCart(product, e)}
          className="md:hidden bg-deep-plum text-ivory-silk p-2 rounded-full hover:bg-opacity-90 active:scale-95 shadow-sm flex items-center justify-center"
          title="Add to Cart"
          aria-label="Add to Cart"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-champagne-gold" />
        </button>
      </div>
    </div>
  );
}
