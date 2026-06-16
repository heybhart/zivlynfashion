import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, ArrowUpDown, Sparkles, X, HeartCrack } from 'lucide-react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ShopViewProps {
  products: Product[];
  currentCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onClearSearch: () => void;
  onNavigate: (view: string, productId?: any) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
}

export default function ShopView({
  products,
  currentCategory,
  onSelectCategory,
  searchQuery,
  onClearSearch,
  onNavigate,
  wishlist,
  onToggleWishlist,
  onAddToCart,
}: ShopViewProps) {
  // Local filters
  const [maxPrice, setMaxPrice] = useState(8000);
  const [selectedGemType, setSelectedGemType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('default');
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { key: '', label: 'All Jewelry' },
    { key: 'necklaces', label: 'Necklaces' },
    { key: 'earrings', label: 'Earrings' },
    { key: 'rings', label: 'Rings' },
    { key: 'bangles', label: 'Bangles' },
    { key: 'sets', label: 'Jewelry Sets' },
  ];

  const gemstoneTypes = [
    { key: 'all', label: 'All Gemstones' },
    { key: 'zirconia', label: 'AAA+ Zirconia' },
    { key: 'pearl', label: 'Freshwater Pearls' },
    { key: 'kundan', label: 'Festive Kundan' },
    { key: 'emerald', label: 'Simulated Emerald' },
  ];

  const handleClearAllFilters = () => {
    onSelectCategory('');
    setMaxPrice(8000);
    setSelectedGemType('all');
    setSortBy('default');
    onClearSearch();
  };

  // Filtered products list
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Search Query filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.materials.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // 2. Category filter
    if (currentCategory) {
      result = result.filter((p) => p.category === currentCategory);
    }

    // 3. Max Price filter
    result = result.filter((p) => p.price <= maxPrice);

    // 4. Gemstone/Material filter
    if (selectedGemType !== 'all') {
      result = result.filter((p) => {
        const mat = p.materials.toLowerCase();
        if (selectedGemType === 'zirconia') return mat.includes('zirconia') || mat.includes('crystal') || mat.includes('cz');
        if (selectedGemType === 'pearl') return mat.includes('pearl');
        if (selectedGemType === 'kundan') return mat.includes('kundan');
        if (selectedGemType === 'emerald') return mat.includes('emerald') || mat.includes('quartz') || mat.includes('green');
        return true;
      });
    }

    // 5. Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'popular') {
      result.sort((a, b) => {
        const aVal = a.bestSeller || a.popular ? 2 : 1;
        const bVal = b.bestSeller || b.popular ? 2 : 1;
        return bVal - aVal;
      });
    }

    return result;
  }, [products, searchQuery, currentCategory, maxPrice, selectedGemType, sortBy]);

  return (
    <div className="space-y-10 pb-20 animate-fade-in text-left">
      {/* Search and Category Headers */}
      <section className="bg-white/40 border border-blush-rose/25 rounded-[24px] p-8 md:p-12 shadow-[0_8px_30px_rgba(74,25,66,0.03)]">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-gold">Private Vault</span>
          <h1 className="text-3xl md:text-4xl font-serif font-black text-deep-plum mt-1">
            {currentCategory
              ? `Curated ${categories.find((c) => c.key === currentCategory)?.label}`
              : 'The Full Boutique Collection'}
          </h1>
          <p className="text-sm text-charcoal-ink/70 leading-relaxed font-sans mt-3">
            Hand-polished fluid lines encrusted with precision AAA diamond-facets and genuine grade-A organic pearls, finished in proprietary micro-engineered 18k and 22k champagne gold alloy.
          </p>
        </div>

        {/* Categories Fast Pills Row */}
        <div className="flex flex-wrap gap-2.5 mt-8 border-t border-blush-rose/10 pt-6">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => onSelectCategory(cat.key)}
              className={`text-xs uppercase font-sans font-bold tracking-widest py-3 px-5 rounded-full transition-all focus:outline-none ${
                currentCategory === cat.key
                  ? 'bg-deep-plum text-ivory-silk shadow-md'
                  : 'bg-white hover:bg-blush-rose/20 text-charcoal-ink border border-blush-rose/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* active Search badge, if any */}
      {searchQuery && (
        <div className="flex items-center gap-3 bg-champagne-gold/10 border border-champagne-gold/30 rounded-2xl py-2 px-4 w-fit text-xs text-deep-plum font-sans font-medium">
          <span>Active Search for: <strong>"{searchQuery}"</strong></span>
          <button onClick={onClearSearch} className="bg-deep-plum text-ivory-silk p-0.5 rounded-full hover:scale-105 transition-transform" title="Dismiss search">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main product catalog display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Filter and Sort controller bar */}
        <aside className="lg:col-span-3 space-y-6">
          {/* Mobile filter toggle trigger bar */}
          <div className="flex lg:hidden items-center justify-between bg-white border border-blush-rose/30 p-4 rounded-2xl">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-deep-plum focus:outline-none"
            >
              <SlidersHorizontal className="w-4 h-4 text-champagne-gold" />
              <span>{showFilters ? 'Hide Filters' : 'Toggle Filters'}</span>
            </button>

            <div className="flex items-center gap-1.5 text-xs text-charcoal-ink font-semibold">
              <span className="font-mono text-[10px] text-charcoal-ink/40">Showing {filteredProducts.length}</span>
            </div>
          </div>

          {/* Core filter body (always visible on desktop, toggle on mobile) */}
          <div className={`bg-[#FAF6F1]/75 lg:block border border-blush-rose/25 rounded-[24px] p-6 space-y-8 ${showFilters ? 'block' : 'hidden'}`}>
            <div className="flex items-center justify-between border-b border-blush-rose/25 pb-4">
              <h3 className="font-serif text-lg font-bold text-deep-plum flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-champagne-gold" />
                Refine Vault
              </h3>
              <button
                onClick={handleClearAllFilters}
                className="text-[10px] font-sans font-bold uppercase tracking-wider text-charcoal-ink/45 hover:text-red-700 transition-colors"
              >
                Reset All
              </button>
            </div>

            {/* Price slider */}
            <div className="space-y-3 text-left">
              <label htmlFor="price-range" className="block text-xs font-bold text-charcoal-ink/80 uppercase tracking-widest">
                Max Price limit: <span className="font-serif text-deep-plum font-extrabold text-sm">₹{maxPrice.toLocaleString('en-IN')}</span>
              </label>
              <input
                id="price-range"
                type="range"
                min={1499}
                max={8000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-full accent-deep-plum custom-range bg-blush-rose/30 h-1.5 rounded-full appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-charcoal-ink/40 font-mono font-bold">
                <span>₹1,499</span>
                <span>₹8,000</span>
              </div>
            </div>

            {/* Gemstone/Material selections */}
            <div className="space-y-3 text-left">
              <h4 className="text-xs font-bold text-charcoal-ink/80 uppercase tracking-widest block">
                Gemstone Settings
              </h4>
              <div className="flex flex-col gap-2.5">
                {gemstoneTypes.map((gem) => (
                  <button
                    key={gem.key}
                    onClick={() => setSelectedGemType(gem.key)}
                    className={`text-left text-xs font-sans py-2 px-3 rounded-full transition-colors flex items-center justify-between ${
                      selectedGemType === gem.key
                        ? 'bg-deep-plum text-ivory-silk font-bold'
                        : 'bg-white hover:bg-blush-rose/15 text-charcoal-ink border border-blush-rose/15'
                    }`}
                  >
                    <span>{gem.label}</span>
                    {selectedGemType === gem.key && <Sparkles className="w-3.5 h-3.5 text-champagne-gold" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort direction selector */}
            <div className="space-y-3 text-left">
              <label htmlFor="sort-dropdown" className="text-xs font-bold text-charcoal-ink/80 uppercase tracking-widest block">
                Order Placement
              </label>
              <div className="relative">
                <select
                  id="sort-dropdown"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-white text-xs text-charcoal-ink border border-blush-rose/30 rounded-full py-3.5 px-4 focus:outline-none focus:border-champagne-gold font-medium appearance-none"
                >
                  <option value="default">Default Catalog</option>
                  <option value="popular">Bestseller Priority</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated Patron Reviews</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-deep-plum">
                  <ArrowUpDown className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Side: Products Grid */}
        <div className="lg:col-span-9 space-y-6">
          {/* Header count indicators */}
          <div className="hidden lg:flex items-center justify-between bg-white border border-blush-rose/25 py-3 px-6 rounded-2xl text-sm font-sans font-medium text-charcoal-ink/65 shadow-sm">
            <span>Displaying <strong>{filteredProducts.length}</strong> luxurious designs available</span>
            <span>All items includes lifetime certificates</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white/40 border border-blush-rose/20 rounded-[24px] p-16 text-center shadow-inner space-y-6 flex flex-col items-center">
              <div className="bg-blush-rose/20 p-4 rounded-full text-deep-plum animate-pulse">
                <HeartCrack className="w-12 h-12 text-champagne-gold" />
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <h3 className="font-serif text-2xl font-bold text-deep-plum">No Jewelry Matches Your Selection</h3>
                <p className="text-sm text-charcoal-ink/70 font-sans leading-relaxed">
                  Every stone is rare, but your criteria is even rarer! Try widening your price ranges or choosing "All Jewelry" to explore other master ornaments.
                </p>
              </div>
              <button
                onClick={handleClearAllFilters}
                className="bg-deep-plum text-ivory-silk font-sans font-bold text-xs uppercase tracking-widest h-11 px-6 rounded-full hover:bg-opacity-95 transition-all"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  isWishlisted={wishlist.includes(prod.id)}
                  onNavigate={onNavigate}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
