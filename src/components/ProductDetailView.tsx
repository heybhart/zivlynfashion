import React, { useState, useMemo } from 'react';
import { Heart, ShoppingBag, ArrowLeft, Star, Sparkles, Shield, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import { Product, Review } from '../types';
import ReviewList from './ReviewList';

interface ProductDetailViewProps {
  productId: string;
  products: Product[];
  onNavigate: (view: string, productId?: string | null) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  onAddToCartWithQuantity: (product: Product, quantity: number, selectedSize?: string) => void;
  onAddReviewToProduct: (productId: string, review: Omit<Review, 'id' | 'date'>) => void;
}

export default function ProductDetailView({
  productId,
  products,
  onNavigate,
  isWishlisted,
  onToggleWishlist,
  onAddToCartWithQuantity,
  onAddReviewToProduct,
}: ProductDetailViewProps) {
  // Find current product
  const product = useMemo(() => {
    return products.find((p) => p.id === productId);
  }, [products, productId]);

  if (!product) {
    return (
      <div className="py-24 text-center max-w-md mx-auto space-y-6">
        <h3 className="font-serif text-2xl font-bold text-deep-plum">Design Not Found</h3>
        <p className="text-sm text-charcoal-ink/75 font-sans">
          This exclusive jewelry model has been securely archived or is currently out of seasonal circulation.
        </p>
        <button
          onClick={() => onNavigate('shop')}
          className="bg-deep-plum text-ivory-silk py-3 px-6 rounded-full text-xs font-bold font-sans uppercase tracking-widest"
        >
          Return to Boutique
        </button>
      </div>
    );
  }

  // Gallery state
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Variant Select: Ring / Bangle / Standard size lists
  const sizesList = useMemo(() => {
    if (product.category === 'rings') return ['US 6', 'US 7', 'US 8'];
    if (product.category === 'bangles') return ['2.4 Indian', '2.6 Indian', '2.8 Indian'];
    return ['Standard (Adjustable Collar)'];
  }, [product]);

  const [selectedSize, setSelectedSize] = useState(() => sizesList[0]);

  // Accordion lists
  const [accordionsOpen, setAccordionsOpen] = useState({
    details: true,
    materials: false,
    care: false,
    shipping: false,
  });

  const toggleAccordion = (hook: keyof typeof accordionsOpen) => {
    setAccordionsOpen((prev) => ({ ...prev, [hook]: !prev[hook] }));
  };

  // Toast indicator state
  const [showAddedToast, setShowAddedToast] = useState(false);

  // Filter related products
  const relatedProducts = useMemo(() => {
    return products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  }, [products, product]);

  const handleAddToCartSubmit = () => {
    onAddToCartWithQuantity(product, quantity, selectedSize);
    setShowAddedToast(true);
    setTimeout(() => {
      setShowAddedToast(false);
    }, 4000);
  };

  const handleCreateNewReview = (newReview: Omit<Review, 'id' | 'date'>) => {
    onAddReviewToProduct(product.id, newReview);
  };

  return (
    <div className="space-y-16 pb-24 animate-fade-in text-left">
      {/* Return button row */}
      <div className="flex items-center justify-between border-b border-blush-rose/25 pb-4">
        <button
          onClick={() => onNavigate('shop')}
          className="flex items-center gap-1.5 text-xs text-deep-plum font-sans font-bold uppercase tracking-widest hover:text-champagne-gold transition-colors focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection</span>
        </button>
        <span className="text-[10px] font-mono text-charcoal-ink/50 uppercase">SKU: {product.sku}</span>
      </div>

      {/* Main product card detail row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
        {/* Left Side: Images Viewframe */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square rounded-[24px] overflow-hidden bg-white border border-blush-rose/20 shadow-md">
            <img
              src={product.images[activeImageIndex]}
              alt={`${product.name} High Res Gallery Angle`}
              className="w-full h-full object-cover transition-all duration-500 ease-out hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {product.bestSeller && (
              <span className="absolute top-4 left-4 bg-deep-plum text-ivory-silk text-[9px] font-bold uppercase tracking-widest py-1.5 px-3.5 rounded-full shadow-md pointer-events-none">
                Boutique Best Seller
              </span>
            )}
          </div>

          {/* Multiple Angle thumbnails row */}
          {product.images.length > 1 && (
            <div className="flex gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative aspect-square w-20 rounded-[12px] overflow-hidden bg-white border focus:outline-none transition-all ${
                    activeImageIndex === idx
                      ? 'border-champagne-gold ring-2 ring-champagne-gold/30 scale-102 shadow-sm'
                      : 'border-blush-rose/30 hover:border-deep-plum/50'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} Thumb angle ${idx}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Product Customizations form */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-gold block">
              ZIVLYN {product.category} Line
            </span>
            <h1 className="text-3xl md:text-4xl font-serif font-black text-deep-plum tracking-tight leading-tight">
              {product.name}
            </h1>

            {/* Stars row */}
            <div className="flex items-center gap-2">
              <div className="flex text-champagne-gold">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) ? 'fill-champagne-gold text-champagne-gold font-bold' : 'text-charcoal-ink/15'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-sans font-semibold text-charcoal-ink/75">
                {product.rating} ★ <span className="text-charcoal-ink/40 font-normal">({product.reviews.length} reviews)</span>
              </span>
            </div>
          </div>

          {/* Price highlight */}
          <div className="bg-[#FAF6F1]/70 border border-blush-rose/30 p-5 rounded-[20px] flex items-center justify-between">
            <div>
              <span className="text-[10px] text-charcoal-ink/40 font-mono block uppercase tracking-widest">Inclusive of all GST taxes</span>
              <span className="font-serif font-black text-3xl text-deep-plum">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="bg-white px-3 py-1.5 rounded-full border border-champagne-gold/25 text-xs font-bold text-champagne-gold uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>18K Champagne Luster</span>
            </div>
          </div>

          <p className="text-sm text-charcoal-ink/75 font-sans leading-relaxed">
            {product.description}
          </p>

          {/* Sizing & Customization lists */}
          <div className="space-y-6 border-t border-blush-rose/20 pt-6">
            <div className="space-y-2">
              <label htmlFor="size-dropdown" className="text-xs font-bold text-charcoal-ink/80 uppercase tracking-widest flex items-center justify-between">
                <span>Select Your Fit Size</span>
                <span className="text-[10px] text-champagne-gold normal-case font-semibold cursor-pointer border-b border-champagne-gold/30">View Sizing Chart</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {sizesList.map((size) => (
                  <button
                    id="size-dropdown"
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`text-xs font-sans font-bold py-3 px-5 rounded-full border transition-all focus:outline-none ${
                      selectedSize === size
                        ? 'bg-deep-plum text-ivory-silk border-deep-plum shadow-md scale-102'
                        : 'bg-[#FAF6F1] text-charcoal-ink/75 border-blush-rose/30 hover:border-deep-plum/40'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity select & Buy controls */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              {/* Quantity */}
              <div className="sm:col-span-4 flex items-center justify-between bg-white border border-blush-rose/30 rounded-full p-1.5">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-ivory-silk hover:bg-blush-rose/30 text-charcoal-ink h-9 w-9 rounded-full flex items-center justify-center font-bold text-lg"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="font-mono text-sm font-bold text-charcoal-ink w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="bg-ivory-silk hover:bg-blush-rose/30 text-charcoal-ink h-9 w-9 rounded-full flex items-center justify-center font-bold text-lg"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              {/* Add trigger */}
              <div className="sm:col-span-8 flex gap-3">
                <button
                  onClick={handleAddToCartSubmit}
                  className="flex-1 bg-deep-plum text-ivory-silk hover:bg-opacity-95 font-bold text-xs uppercase tracking-widest py-4 px-6 rounded-full shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-champagne-gold" />
                  <span>Secure Add to Cart</span>
                </button>

                <button
                  onClick={(e) => onToggleWishlist(product.id, e)}
                  className={`p-3.5 border rounded-full transition-transform active:scale-95 ${
                    isWishlisted
                      ? 'bg-red-50 text-red-500 border-red-200 fill-red-500'
                      : 'bg-white text-charcoal-ink border-blush-rose/40 hover:text-deep-plum hover:border-deep-plum'
                  }`}
                  title="Wishlist toggle"
                >
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Secure Badge trust */}
          <div className="grid grid-cols-3 gap-3 border-t border-blush-rose/15 pt-6 text-[10px] font-sans font-bold uppercase tracking-wider text-charcoal-ink/60">
            <div className="flex flex-col items-center text-center gap-1 bg-white/40 p-2.5 rounded-xl border border-blush-rose/10">
              <Shield className="w-4 h-4 text-champagne-gold" />
              <span>Skin-Safe Metals</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1 bg-white/40 p-2.5 rounded-xl border border-blush-rose/10">
              <RefreshCw className="w-4 h-4 text-champagne-gold" />
              <span>10-Day Exchanges</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1 bg-white/40 p-2.5 rounded-xl border border-blush-rose/10">
              <Sparkles className="w-4 h-4 text-champagne-gold" />
              <span>Luxurious Boxes</span>
            </div>
          </div>

          {/* Accordion List sections */}
          <div className="border-t border-blush-rose/25 pt-6 space-y-3 font-sans">
            {/* Description Drop */}
            <div className="border border-blush-rose/20 rounded-2xl overflow-hidden bg-white/45">
              <button
                onClick={() => toggleAccordion('details')}
                className="w-full flex items-center justify-between p-4 focus:outline-none text-xs font-bold uppercase tracking-wider text-deep-plum"
              >
                <span>Product Design Details</span>
                {accordionsOpen.details ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {accordionsOpen.details && (
                <div className="px-4 pb-4 text-xs text-charcoal-ink/75 leading-relaxed border-t border-blush-rose/10 pt-3 text-left">
                  Featuring customized fluid geometric lines engineered to rest symmetrically on the collarbone or sit safely on fine fingers, utilizing heavy brass bases. Inspired by direct modern luxury formats.
                </div>
              )}
            </div>

            {/* Materials foldout */}
            <div className="border border-blush-rose/20 rounded-2xl overflow-hidden bg-white/45">
              <button
                onClick={() => toggleAccordion('materials')}
                className="w-full flex items-center justify-between p-4 focus:outline-none text-xs font-bold uppercase tracking-wider text-deep-plum"
              >
                <span>Exquisite Materials Config</span>
                {accordionsOpen.materials ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {accordionsOpen.materials && (
                <div className="px-4 pb-4 text-xs text-charcoal-ink/75 leading-relaxed border-t border-blush-rose/10 pt-3 text-left">
                  {product.materials}
                </div>
              )}
            </div>

            {/* Care guidelines foldout */}
            <div className="border border-blush-rose/20 rounded-2xl overflow-hidden bg-white/45">
              <button
                onClick={() => toggleAccordion('care')}
                className="w-full flex items-center justify-between p-4 focus:outline-none text-xs font-bold uppercase tracking-wider text-deep-plum"
              >
                <span>Care & Lustre Custody</span>
                {accordionsOpen.care ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {accordionsOpen.care && (
                <div className="px-4 pb-4 text-xs text-charcoal-ink/75 leading-relaxed border-t border-blush-rose/10 pt-3 text-left">
                  {product.care}
                </div>
              )}
            </div>

            {/* Shipping foldout */}
            <div className="border border-blush-rose/20 rounded-2xl overflow-hidden bg-white/45">
              <button
                onClick={() => toggleAccordion('shipping')}
                className="w-full flex items-center justify-between p-4 focus:outline-none text-xs font-bold uppercase tracking-wider text-deep-plum"
              >
                <span>Insured Dispatch Terms</span>
                {accordionsOpen.shipping ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {accordionsOpen.shipping && (
                <div className="px-4 pb-4 text-xs text-charcoal-ink/75 leading-relaxed border-t border-blush-rose/10 pt-3 text-left">
                  {product.shipping}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Added Toast panel */}
      {showAddedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-charcoal-ink text-ivory-silk rounded-[16px] py-4 px-6 shadow-2xl border border-champagne-gold/35 flex items-center gap-3 animate-fade-in max-w-sm">
          <div className="bg-champagne-gold text-charcoal-ink p-1.5 rounded-full">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <div className="text-left font-sans text-xs">
            <p className="font-bold text-champagne-gold">Item Added to Chamber!</p>
            <p className="text-ivory-silk/80 mt-0.5">{quantity}x {product.name} ({selectedSize}) is in your cart.</p>
          </div>
        </div>
      )}

      {/* Curated Reviews Section */}
      <section className="bg-white border border-blush-rose/20 rounded-[24px] p-8 md:p-12 shadow-sm space-y-8">
        <h3 className="font-serif text-2xl font-black text-deep-plum text-left">Patron Appreciations & Audits</h3>
        <ReviewList reviews={product.reviews} onAddReview={handleCreateNewReview} />
      </section>

      {/* Related jewelry designs carousel */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-gold">Cohesive Sets</span>
            <h3 className="font-serif text-2xl font-bold text-deep-plum">Complimentary Styling Matches</h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                onClick={() => {
                  onNavigate('product', rel.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-[#FAF6F1] rounded-[20px] p-3 border border-blush-rose/15 hover:shadow-md transition-all hover:-translate-y-1 group cursor-pointer flex flex-col justify-between h-[300px]"
              >
                <div>
                  <div className="relative aspect-square rounded-[14px] overflow-hidden bg-white mb-2">
                    <img
                      src={rel.images[0]}
                      alt={rel.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h4 className="font-serif text-xs font-bold text-charcoal-ink line-clamp-1 group-hover:text-deep-plum transition-colors text-left pl-1">
                    {rel.name}
                  </h4>
                </div>
                <div className="flex items-center justify-between border-t border-blush-rose/10 pt-2 shrink-0 px-1 mt-1">
                  <span className="font-serif text-xs font-black text-deep-plum">
                    ₹{rel.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-champagne-gold">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
