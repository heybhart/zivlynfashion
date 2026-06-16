import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, User, Menu, X, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, productId?: string | null) => void;
  cart: CartItem[];
  wishlist: string[];
  currentUser: { email: string } | null;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Navbar({
  currentView,
  onNavigate,
  cart,
  wishlist,
  currentUser,
  onLogout,
  searchQuery,
  setSearchQuery,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const navLinks = [
    { name: 'Home', view: 'home' },
    { name: 'Shop', view: 'shop' },
    { name: 'About', view: 'about' },
    { name: 'Contact', view: 'contact' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('shop');
    setSearchOpen(false);
  };

  return (
    <>
      {/* Top Banner Accent */}
      <div className="bg-deep-plum text-ivory-silk py-1.5 px-4 text-center text-xs tracking-wider uppercase font-medium flex items-center justify-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-champagne-gold animate-pulse" />
        <span>Complimentary Premium Insured Shipping across India on all pieces</span>
      </div>

      <header className="sticky top-0 z-50 bg-ivory-silk/90 backdrop-blur-md border-b border-blush-rose/30 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Mobile Menu Toggle */}
            <div className="flex items-center md:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-charcoal-ink hover:text-deep-plum p-2"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = currentView === link.view;
                return (
                  <button
                    key={link.name}
                    onClick={() => onNavigate(link.view)}
                    className={`relative text-sm font-semibold tracking-wide py-2 transition-colors duration-300 font-sans ${
                      isActive
                        ? 'text-deep-plum'
                        : 'text-charcoal-ink/75 hover:text-deep-plum'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-champagne-gold rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Premium Center Brand Logo */}
            <div className="flex-1 flex justify-center md:justify-center">
              <button
                onClick={() => onNavigate('home')}
                className="flex flex-col items-center group focus:outline-none"
              >
                <span className="text-3xl md:text-4xl font-serif font-black tracking-[0.15em] text-deep-plum transition-transform duration-300 group-hover:scale-102">
                  ZIVLYN
                </span>
                <span className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-champagne-gold font-bold -mt-0.5">
                  Jewelry Artisans
                </span>
              </button>
            </div>

            {/* Right Action Icons */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              {/* Search Toggle */}
              <div className="relative">
                {searchOpen ? (
                  <form onSubmit={handleSearchSubmit} className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center bg-ivory-silk border border-champagne-gold/60 rounded-full py-1 px-3 w-48 sm:w-64 shadow-md animate-fade-in">
                    <input
                      type="text"
                      placeholder="Search jewelry..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent text-xs text-charcoal-ink focus:outline-none w-full"
                      autoFocus
                    />
                    <button type="submit" className="text-deep-plum hover:text-champagne-gold">
                      <Search className="w-4 h-4 ml-1" />
                    </button>
                    <button type="button" onClick={() => setSearchOpen(false)} className="text-charcoal-ink/50 hover:text-black ml-1.5 text-xs font-bold font-sans">
                      <X className="w-3 h-3" />
                    </button>
                  </form>
                ) : (
                  <button
                    onClick={() => setSearchOpen(true)}
                    className="p-2 text-charcoal-ink hover:text-deep-plum transition-colors relative"
                    aria-label="Search"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* User Account / Sim Login */}
              <button
                onClick={() => onNavigate('login')}
                className={`p-2 transition-colors relative flex items-center gap-1 text-xs font-sans ${
                  currentUser ? 'text-deep-plum font-semibold' : 'text-charcoal-ink hover:text-deep-plum'
                }`}
                title={currentUser ? `Logged in as ${currentUser.email}` : 'Log In'}
              >
                <User className="w-5 h-5" />
                {currentUser && <span className="hidden lg:inline text-[11px] max-w-[90px] truncate">{currentUser.email.split('@')[0]}</span>}
              </button>

              {/* Wishlist Icon */}
              <button
                onClick={() => onNavigate('wishlist')}
                className="p-2 text-charcoal-ink hover:text-deep-plum transition-colors relative"
                aria-label={`Wishlist, ${wishlistCount} items`}
              >
                <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-deep-plum text-deep-plum' : ''}`} />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 bg-champagne-gold text-charcoal-ink text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center shadow-sm font-mono">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Icon */}
              <button
                onClick={() => onNavigate('cart')}
                className="p-2 text-charcoal-ink hover:text-deep-plum transition-colors relative"
                aria-label={`Cart, ${cartCount} items`}
              >
                <ShoppingBag className="w-5 h-5 text-charcoal-ink hover:text-deep-plum" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-deep-plum text-ivory-silk text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center shadow-sm font-mono">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-ivory-silk border-t border-blush-rose/40 py-4 px-6 space-y-4 shadow-xl animate-fade-in">
            <div className="flex flex-col space-y-3 font-sans">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => {
                    onNavigate(link.view);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left text-base font-bold tracking-wide py-1.5 block transition-colors ${
                    currentView === link.view
                      ? 'text-deep-plum border-l-2 border-champagne-gold pl-2'
                      : 'text-charcoal-ink/80 hover:text-deep-plum'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <hr className="border-blush-rose/40 my-2" />
              {currentUser ? (
                <div className="pt-2">
                  <div className="text-xs text-charcoal-ink/60 mb-2 truncate font-sans">Signed in: {currentUser.email}</div>
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                      onNavigate('home');
                    }}
                    className="text-xs text-red-700 bg-red-50 hover:bg-red-100 py-1.5 px-3 rounded-md font-sans font-semibold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    onNavigate('login');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center bg-deep-plum text-ivory-silk py-2.5 rounded-full text-sm font-sans font-medium hover:bg-opacity-95 transition-all"
                >
                  Log In / Sign Up
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
