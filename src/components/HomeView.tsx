import React from 'react';
import { ArrowRight, Sparkles, Star, Quote, Eye } from 'lucide-react';
import { Product } from '../types';

interface HomeViewProps {
  onNavigate: (view: string, productId?: string | null) => void;
  products: Product[];
  onSelectCategory: (category: string) => void;
}

export default function HomeView({ onNavigate, products, onSelectCategory }: HomeViewProps) {
  // Get some bestsellers and new arrivals for display
  const featuredProducts = products.filter(p => p.bestSeller || p.popular).slice(0, 4);

  const curatedCategories = [
    {
      name: 'Necklaces',
      tagline: 'Timeless Collarbones',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600',
      categoryKey: 'necklaces',
    },
    {
      name: 'Earrings',
      tagline: 'Celestial Chandelier Sparkles',
      image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=600',
      categoryKey: 'earrings',
    },
    {
      name: 'Festive Sets',
      tagline: 'Heavy Bridal Kundan Settings',
      image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=600',
      categoryKey: 'sets',
    },
  ];

  const testimonials = [
    {
      quote: "The Aurelia Solis choker is an absolute masterpiece. I wore it for high school reunions and family diwali dinners alike; people genuinely believed it was a lightweight heirloom from a family banker.",
      author: "Pooja Hegde",
      location: "Delhi",
      stars: 5,
    },
    {
      quote: "I am usually allergic to cheap metals, but Zivlyn\'s 18k champagne gold heavy sealing layer is absolutely non-reactive. It looks glamorous, is lightweight, and the baroque pearl droplet is gorgeous.",
      author: "Aishwarya Rai",
      location: "Bangalore",
      stars: 5,
    }
  ];

  const instagramGallery = [
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=400',
  ];

  return (
    <div className="space-y-24 pb-16 animate-fade-in text-left">
      {/* 1. Hero Banner */}
      <section className="relative rounded-[24px] overflow-hidden bg-deep-plum text-ivory-silk py-24 px-8 md:px-16 lg:px-24 flex flex-col md:flex-row items-center justify-between gap-12 shadow-xl border border-champagne-gold/25">
        {/* Soft background ambient gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-deep-plum via-[#4D4036] to-charcoal-ink opacity-90 z-0" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-champagne-gold/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blush-rose/10 rounded-full blur-3xl" />

        <div className="z-10 flex-1 space-y-6 md:max-w-xl">
          <div className="flex items-center gap-2 bg-champagne-gold/10 border border-champagne-gold/30 rounded-full py-1 px-4 w-fit text-champagne-gold text-xs font-bold uppercase tracking-widest leading-none">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Introducing The Solitaire Empress Line</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-tight">
            Affordable Luxury <br className="hidden sm:inline" />
            <span className="text-champagne-gold font-serif italic text-3xl sm:text-4xl lg:text-5xl">For The Modern Empress</span>
          </h1>

          <p className="text-sm sm:text-base text-ivory-silk/80 leading-relaxed font-sans max-w-lg">
            Experience hand-polished, fluid structures coated with 18-karat champagne protective gold and deep-pave crystals. Jewelry styled to reflect sunlight, candle sparks, and pure confidence.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onNavigate('shop')}
              className="bg-champagne-gold hover:bg-opacity-90 text-charcoal-ink font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-full shadow-lg transition-all transform hover:scale-103 active:scale-97 flex items-center justify-center gap-2"
            >
              <span>Explore Masterpieces</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                onSelectCategory('sets');
                onNavigate('shop');
              }}
              className="bg-transparent border border-blush-rose/40 hover:bg-white/5 text-ivory-silk font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-full transition-all"
            >
              View Festive Sets
            </button>
          </div>
        </div>

        {/* Hero visual mock banner frame */}
        <div className="z-10 flex-1 relative w-full max-w-sm md:max-w-md aspect-square rounded-[24px] overflow-hidden border-2 border-champagne-gold/40 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800"
            alt="Zivlyn Aurelia Solis Flagship Necklace"
            className="w-full h-full object-cover transition-transform duration-10000 ease-out hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-ink/85 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-left">
            <span className="price-tag text-[10px]">Flagship Design</span>
            <h3 className="font-serif text-lg font-bold text-ivory-silk mb-1">Aurelia Solis Choker Line</h3>
            <p className="text-xs text-ivory-silk/75 font-sans leading-none flex items-center justify-between">
              <span>Authentic 18k Champagne Polish</span>
              <span className="text-champagne-gold font-bold">₹3,499</span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. Curated Categories Grid */}
      <section className="space-y-8">
        <div className="text-center max-w-md mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-gold">Curated Vault</span>
          <h2 className="text-3xl font-serif font-black text-deep-plum">Shop by Category</h2>
          <div className="w-12 h-[2px] bg-champagne-gold mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {curatedCategories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => {
                onSelectCategory(cat.categoryKey);
                onNavigate('shop');
              }}
              className="group relative h-96 rounded-[24px] p-6 overflow-hidden flex flex-col justify-end cursor-pointer border border-blush-rose/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_12px_30px_rgba(74,25,66,0.1)]"
            >
              {/* Background cover image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                referrerPolicy="no-referrer"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-ink/90 via-charcoal-ink/30 to-transparent transition-opacity duration-500 group-hover:opacity-95" />

              {/* Text content overlay */}
              <div className="relative z-10 space-y-1.5 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-550 ease-out text-left">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-champagne-gold">
                  {cat.tagline}
                </span>
                <h3 className="text-2xl font-serif font-bold text-white leading-tight">
                  {cat.name}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-blush-rose font-bold uppercase tracking-widest pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span>Browse Category</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Products Grid (Curated Carousel Alternative for pristine loading) */}
      <section className="space-y-8 bg-white/45 rounded-[24px] p-8 border border-blush-rose/20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-gold">Patron Favorites</span>
            <h2 className="text-3xl font-serif font-black text-deep-plum">Our Featured Masterpieces</h2>
          </div>
          <button
            onClick={() => {
              onSelectCategory('');
              onNavigate('shop');
            }}
            className="text-xs font-bold uppercase tracking-widest text-deep-plum hover:text-champagne-gold pl-2.5 transition-all flex items-center gap-1.5 self-start sm:self-auto border-b border-deep-plum/20 hover:border-champagne-gold pb-1"
          >
            <span>See Full Boutique</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((prod) => (
            <div
              key={prod.id}
              onClick={() => onNavigate('product', prod.id)}
              className="bg-[#FAF6F1] rounded-[20px] p-3 border border-blush-rose/15 hover:shadow-lg transition-all hover:-translate-y-1 relative group cursor-pointer flex flex-col justify-between h-[360px]"
            >
              <div>
                <div className="relative aspect-square rounded-[16px] overflow-hidden bg-white mb-3">
                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {prod.bestSeller && (
                    <span className="absolute top-2 left-2 bg-deep-plum text-ivory-silk text-[7px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full">
                      Bestseller
                    </span>
                  )}
                </div>
                <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-champagne-gold block">
                  {prod.category}
                </span>
                <h3 className="font-serif text-sm font-bold text-charcoal-ink line-clamp-1 group-hover:text-deep-plum transition-colors">
                  {prod.name}
                </h3>
                <div className="flex text-champagne-gold my-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-2.5 h-2.5 ${
                        i < Math.floor(prod.rating) ? 'fill-champagne-gold' : 'opacity-30'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-blush-rose/10 pt-2 shrink-0">
                <span className="font-serif font-black text-sm text-deep-plum">
                  ₹{prod.price.toLocaleString('en-IN')}
                </span>
                <button
                  type="button"
                  className="bg-deep-plum text-ivory-silk p-1.5 rounded-full hover:bg-opacity-90 transition-transform active:scale-95"
                >
                  <Eye className="w-3.5 h-3.5 text-champagne-gold" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Brand Story Strip (Confined elegance) */}
      <section className="bg-deep-plum/95 text-ivory-silk py-16 px-8 rounded-[24px] border border-champagne-gold/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-deep-plum to-[#1F061B] opacity-90 z-0" />
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center justify-center p-2.5 bg-champagne-gold/10 border border-champagne-gold/30 rounded-full mb-2">
            <Sparkles className="w-5 h-5 text-champagne-gold animate-pulse" />
          </div>
          <h3 className="font-serif text-3xl md:text-4xl font-extrabold leading-tight">
            Our Jewelry Pledge: <br className="hidden sm:inline" />
            <span className="italic font-serif text-champagne-gold">Heavy Gold Polishing, Zero Green Residue</span>
          </h3>
          <p className="font-sans text-sm md:text-base leading-relaxed text-ivory-silk/85 max-w-2xl mx-auto">
            Traditional jewelers frequently use thin commercial washes that degrade within weeks, resulting in oxidized green marks on your skin. Zivlyn applies premium silver-brass core metals electro-fused under deep layers of authentic 18-karat gold plating. Protected against oxidation or sweating.
          </p>
          <div className="pt-4">
            <button
              onClick={() => onNavigate('about')}
              className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-champagne-gold hover:text-white transition-colors border-b border-champagne-gold pb-1 inline-flex items-center gap-1"
            >
              <span>Discover Our Craftsmen Methods</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Patron Testimonials */}
      <section className="space-y-8">
        <div className="text-center max-w-md mx-auto space-y-1">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-gold">Empress Whispers</span>
          <h2 className="text-3xl font-serif font-black text-deep-plum">What Our Patrons Say</h2>
          <div className="w-12 h-[2px] bg-champagne-gold mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[24px] p-8 border border-blush-rose/25 relative shadow-[0_6px_25px_rgba(74,25,66,0.03)] text-left flex flex-col justify-between"
            >
              <div className="absolute top-6 right-8 text-blush-rose/50">
                <Quote className="w-10 h-10 fill-current opacity-30" />
              </div>
              <div className="space-y-4">
                <div className="flex text-champagne-gold">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="font-serif italic text-[15px] leading-relaxed text-charcoal-ink/85">
                  "{t.quote}"
                </p>
              </div>
              <div className="flex items-center gap-2.5 mt-6 border-t border-blush-rose/10 pt-4 shrink-0">
                <div className="h-9 w-9 bg-blush-rose/30 rounded-full flex items-center justify-center font-serif text-sm font-black text-deep-plum">
                  {t.author[0]}
                </div>
                <div>
                  <span className="font-sans text-sm font-bold block text-deep-plum">{t.author}</span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-charcoal-ink/40">{t.location}, Verified Patron</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Instagram-Style Curated Grid */}
      <section className="space-y-8">
        <div className="text-center max-w-md mx-auto space-y-1">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-gold">#ZivlynEmpress</span>
          <h2 className="text-3xl font-serif font-black text-deep-plum">Styling Moments</h2>
          <p className="text-xs text-charcoal-ink/65 font-sans mt-1">Get featured by tagging our social handle on your events</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramGallery.map((imgUrl, i) => (
            <div
              key={i}
              className="relative group aspect-square rounded-[16px] overflow-hidden bg-slate-100 border border-blush-rose/10 shadow-sm"
            >
              <img
                src={imgUrl}
                alt={`Instagram lifestyle jewel frame ${i}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-deep-plum/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <span className="text-xs text-ivory-silk font-mono font-bold tracking-widest uppercase">@Zivlyn</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
