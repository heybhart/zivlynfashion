import React, { useState } from 'react';
import { Mail, Phone, MapPin, Sparkles, Send, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-ink text-ivory-silk pt-20 pb-8 mt-auto rounded-t-[24px] overflow-hidden border-t border-champagne-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-black tracking-wider text-ivory-silk">
                ZIVLYN
              </span>
              <span className="text-[9px] uppercase tracking-[0.4em] text-champagne-gold font-bold">
                Affordable Luxury Jewelry
              </span>
            </div>
            <p className="text-sm font-sans text-ivory-silk/70 leading-relaxed max-w-xs">
              Every curated metal loop, polished kundan setting, and hand-selected baroque freshwater pearl represents an accessible masterpiece of royal heritage designed for daily splendor.
            </p>
            <div className="flex items-center space-x-3 text-champagne-gold">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span className="text-xs uppercase tracking-widest font-sans font-bold">Designed in India</span>
            </div>
          </div>

          {/* Quick links columns */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-champagne-gold mb-6 tracking-wide">
              Boutique Collections
            </h3>
            <ul className="space-y-4 text-sm font-sans text-ivory-silk/75 font-medium">
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-champagne-gold hover:translate-x-1 transition-all">
                  All Masterpieces
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-champagne-gold hover:translate-x-1 transition-all">
                  Royal Necklaces
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-champagne-gold hover:translate-x-1 transition-all">
                  Celestial Earrings
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-champagne-gold hover:translate-x-1 transition-all">
                  Solitaire Rings
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-champagne-gold hover:translate-x-1 transition-all">
                  Festive Jewelry Sets
                </button>
              </li>
            </ul>
          </div>

          {/* Help / Services Columns */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-champagne-gold mb-6 tracking-wide">
              Customer Services
            </h3>
            <ul className="space-y-4 text-sm font-sans text-ivory-silk/75 font-medium">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-champagne-gold hover:translate-x-1 transition-all">
                  Our Brand Story
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-champagne-gold hover:translate-x-1 transition-all">
                  Contact Us
                </button>
              </li>
              <li>
                <span className="text-slate-400">Lifetime Jewelry Polishing Guidance</span>
              </li>
              <li>
                <span className="text-slate-400">Easy Return & Shipping Policies</span>
              </li>
              <li>
                <span className="text-slate-400">FAQs & Sizing Vault</span>
              </li>
            </ul>
          </div>

          {/* Luxury Newsletter */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-lg font-semibold text-champagne-gold mb-3 tracking-wide text-left">
                The Inner Circle
              </h3>
              <p className="text-sm font-sans text-ivory-silk/70 leading-relaxed text-left">
                Subscribe to receive private preview launches, custom style booklets, and private VIP promotional offerings.
              </p>
            </div>

            {subscribed ? (
              <div className="bg-deep-plum/40 border border-champagne-gold/30 rounded-[14px] p-3 flex items-center gap-2.5 text-xs text-champagne-gold font-semibold animate-fade-in">
                <CheckCircle2 className="w-5 h-5 text-champagne-gold" />
                <span>Thank you! Welcome to the Zivlyn VIP circle.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#1F1916] text-sm text-ivory-silk border border-blush-rose/15 rounded-full py-3.5 pl-4 pr-12 focus:outline-none focus:border-champagne-gold transition-colors font-sans"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-champagne-gold hover:bg-opacity-90 text-charcoal-ink p-2 rounded-full transition-all active:scale-95 flex items-center justify-center-full"
                    title="Subscribe"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Brand Contact and Social Pill row */}
        <div className="border-t border-blush-rose/10 pt-8 pb-4 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-ivory-silk/60 font-sans">
          <div className="flex flex-wrap justify-center gap-6">
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-champagne-gold" /> +91 98765 43210</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-champagne-gold" /> boutique@zivlyn.com</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-champagne-gold" /> Bandra West, Mumbai, India</span>
          </div>

          <div className="flex gap-4">
            <span className="hover:text-champagne-gold transition-colors cursor-pointer font-bold">Instagram</span>
            <span className="hover:text-champagne-gold transition-colors cursor-pointer font-bold">Pinterest</span>
            <span className="hover:text-champagne-gold transition-colors cursor-pointer font-bold">Facebook</span>
          </div>
        </div>

        {/* Payments, credits layer */}
        <div className="border-t border-blush-rose/10 pt-6 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-silk/45 font-sans">
          <span>&copy; {currentYear} Zivlyn Jewellers Private Limited. All luxury designs reserved.</span>
          <div className="flex items-center gap-2">
            <span className="text-[10px] tracking-wider uppercase mr-1">Guaranteed Secure UPI / Card Checkout</span>
            <div className="bg-[#FAF6F1]/5 px-2 py-0.5 rounded font-mono text-[9px] uppercase tracking-widest border border-white/5">UPI</div>
            <div className="bg-[#FAF6F1]/5 px-2 py-0.5 rounded font-mono text-[9px] uppercase tracking-widest border border-white/5">RuPay</div>
            <div className="bg-[#FAF6F1]/5 px-2 py-0.5 rounded font-mono text-[9px] uppercase tracking-widest border border-white/5">Visa</div>
            <div className="bg-[#FAF6F1]/5 px-2 py-0.5 rounded font-mono text-[9px] uppercase tracking-widest border border-white/5">MasterCard</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
