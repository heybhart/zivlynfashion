import React from 'react';
import { Sparkles, Star, ShieldCheck, Heart, RotateCcw } from 'lucide-react';

export default function AboutView() {
  const coreValues = [
    {
      icon: ShieldCheck,
      title: 'Heavy Electro-Fused 18k Plating',
      desc: 'Instead of flashing items with commercial quick washes, we coat raw brass bases with durable silver buffers and thick electroplated coats. It prevents green sweating marks and allergy risks.'
    },
    {
      icon: Sparkles,
      title: 'Highest-Grade AAA+ Cubic Zirconia',
      desc: 'Every sparkling facet is hand-cut by diamond cut-engineers to mirror the interior fire of raw natural brilliants, delivering flawless shine at a fraction of solitaire diamond costs.'
    },
    {
      icon: RotateCcw,
      title: 'Easy 10-Day Exchange',
      desc: 'We are confident that Zivlyn is the finest imitation jewelry you will lay eyes on. If a design size feels too tight or fails to fit, request a complimentary size exchange with ease.'
    }
  ];

  return (
    <div className="space-y-20 pb-24 animate-fade-in text-left">
      {/* Hero Banner header */}
      <section className="relative rounded-[24px] overflow-hidden bg-deep-plum text-ivory-silk py-16 px-8 md:px-16 text-center border border-champagne-gold/20 shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-deep-plum via-[#4D4036] to-charcoal-ink opacity-95 z-0" />
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-gold block">The Zivlyn Chronicle</span>
          <h1 className="text-3xl md:text-5xl font-serif font-black tracking-tight leading-tight">
            Crafting Splendor, <span className="font-serif italic text-champagne-gold">Preserving Dignity</span>
          </h1>
          <p className="text-sm md:text-base text-ivory-silk/80 leading-relaxed font-sans max-w-xl mx-auto pt-2">
            An e-commerce jewelry atelier built on a single, clean belief: that looking like high royalty shouldn't demand parting with a family bank.
          </p>
        </div>
      </section>

      {/* Brand Origin Story split */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-champagne-gold block">Since 2018</span>
          <h2 className="text-3xl font-serif font-black text-deep-plum leading-tight">How It Began: <br />The Boutique Quest</h2>
          <p className="text-sm text-charcoal-ink/80 leading-relaxed font-sans">
            Founder and prime designer Meera Sen spent decades attending upscale festive functions across Mumbai and Delhi. She observed a disturbing trend: women carrying heavy weight locked diamond necklaces in vault lockers, while assembling for events in poorly finished, cheap imitation jewelry that turned black by midnight and irritated sensitive skin.
          </p>
          <p className="text-sm text-charcoal-ink/80 leading-relaxed font-sans">
            Sen established Zivlyn to solve this dichotomy. In partnering with high-grade metal alloy specialists, we engineered a signature triple-sealed 18k and 22k gold alloy electroplating process. The jewelry is resilient against sweating, contains skin-friendly compounds, and catches candlelight like actual solitaires.
          </p>
          <div className="bg-champagne-gold/10 border border-champagne-gold/25 p-4 rounded-xl flex items-center gap-3.5 text-xs text-deep-plum font-semibold max-w-md pt-3.5 pb-3.5">
            <Sparkles className="w-5 h-5 text-champagne-gold shrink-0 animate-pulse" />
            <span>Co-certified skin-friendly and heavy plated across HDFC/BIS labs in Maharashtra.</span>
          </div>
        </div>

        {/* Visual photo placeholder */}
        <div className="relative aspect-[4/3] md:aspect-square rounded-[24px] overflow-hidden border-2 border-champagne-gold/30 shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800"
            alt="Zivlyn jewelry hand polishing workbench"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-ink/80 via-transparent to-transparent" />
          <p className="absolute bottom-4 left-6 right-6 text-xs text-ivory-silk/90 font-serif italic text-left">
            "We polish every sun-linked strand 32 times until the metal flows on your neck like honey." — Meera Sen, Prime Designer
          </p>
        </div>
      </section>

      {/* Core values block */}
      <section className="space-y-10">
        <div className="text-center max-w-md mx-auto space-y-1">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-gold">Brand Pillars</span>
          <h2 className="text-3xl font-serif font-black text-deep-plum">Our Craft Pledges</h2>
          <div className="w-12 h-[2px] bg-champagne-gold mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {coreValues.map((val, i) => {
            const IconComp = val.icon;
            return (
              <div
                key={i}
                className="bg-[#FAF6F1]/55 border border-blush-rose/30 p-6 rounded-[24px] space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="bg-blush-rose/30 h-11 w-11 rounded-full flex items-center justify-center text-deep-plum select-none">
                  <IconComp className="w-5 h-5 text-champagne-gold font-bold" />
                </div>
                <h3 className="font-serif text-[17px] font-bold text-deep-plum leading-tight">{val.title}</h3>
                <p className="text-xs text-charcoal-ink/75 leading-relaxed font-sans">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Lifestyle banner quote */}
      <section className="bg-charcoal-ink text-ivory-silk py-16 px-8 rounded-[24px] text-center border border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-charcoal-ink via-black to-charcoal-ink opacity-90" />
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <div className="text-champagne-gold flex justify-center text-xl">★★★★★</div>
          <h3 className="font-serif text-2xl md:text-3xl font-bold leading-relaxed italic pr-4 pl-4 text-ivory-silk/95">
            "Zivlyn is changing the jewelry status quo. It is rare to find designs that preserve delicate heritage detailing while making them accessible to working professional women."
          </h3>
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-champagne-gold font-bold block pt-2">Vogue Fashion Chronicle, June 2026</span>
        </div>
      </section>
    </div>
  );
}
