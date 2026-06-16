import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from './data';
import { Product, CartItem, Review } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ShopView from './components/ShopView';
import ProductDetailView from './components/ProductDetailView';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import WishlistView from './components/WishlistView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import LoginView from './components/LoginView';

// Safe Local Storage helpers
const safeLoad = (key: string, fallback: any) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (e) {
    return fallback;
  }
};

const safeSave = (key: string, value: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Ignore security error in sandboxed iFrames
  }
};

export default function App() {
  // 1. Dynamic Product catalog with editable reviews
  const [products, setProducts] = useState<Product[]>(() => {
    return safeLoad('ziv_products', PRODUCTS);
  });

  // 2. Core E-commerce State
  const [cart, setCart] = useState<CartItem[]>(() => safeLoad('ziv_cart', []));
  const [wishlist, setWishlist] = useState<string[]>(() => safeLoad('ziv_wishlist', []));
  const [currentUser, setCurrentUser] = useState<{ email: string } | null>(() => {
    const email = safeLoad('ziv_user_email', '');
    return email ? { email } : null;
  });

  // 3. Routing & Navigation
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // 4. Searching & Catalog filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentCategory, setCurrentCategory] = useState<string>('');

  // 5. Promo code discounts
  const [currentDiscount, setCurrentDiscount] = useState<{ code: string; multiplier: number; flatAmount: number; isFreeWrap: boolean }>(() => {
    return safeLoad('ziv_discount', { code: '', multiplier: 0, flatAmount: 0, isFreeWrap: false });
  });

  // Save states upon modifications
  useEffect(() => {
    safeSave('ziv_products', products);
  }, [products]);

  useEffect(() => {
    safeSave('ziv_cart', cart);
  }, [cart]);

  useEffect(() => {
    safeSave('ziv_wishlist', wishlist);
  }, [wishlist]);

  useEffect(() => {
    safeSave('ziv_user_email', currentUser ? currentUser.email : '');
  }, [currentUser]);

  useEffect(() => {
    safeSave('ziv_discount', currentDiscount);
  }, [currentDiscount]);

  // Hash-based routes listener
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!hash || hash === '#home') {
        setCurrentView('home');
        setSelectedProductId(null);
      } else if (hash === '#shop') {
        setCurrentView('shop');
        setSelectedProductId(null);
      } else if (hash === '#cart') {
        setCurrentView('cart');
        setSelectedProductId(null);
      } else if (hash === '#checkout') {
        setCurrentView('checkout');
        setSelectedProductId(null);
      } else if (hash === '#wishlist') {
        setCurrentView('wishlist');
        setSelectedProductId(null);
      } else if (hash === '#about') {
        setCurrentView('about');
        setSelectedProductId(null);
      } else if (hash === '#contact') {
        setCurrentView('contact');
        setSelectedProductId(null);
      } else if (hash === '#login') {
        setCurrentView('login');
        setSelectedProductId(null);
      } else if (hash.startsWith('#product/')) {
        const pId = hash.replace('#product/', '');
        setCurrentView('product');
        setSelectedProductId(pId);
      }
    };

    handleHashChange(); // trigger on mount
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Set hash upon explicit navigations
  const handleNavigate = (view: string, productId: string | null = null) => {
    if (view === 'product' && productId) {
      window.location.hash = `#product/${productId}`;
    } else {
      window.location.hash = `#${view}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 6. E-commerce Handler Operations
  const handleAddToCart = (product: Product, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCart((prev) => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id && item.selectedSize === 'Standard (Adjustable Collar)');
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { product, quantity: 1, selectedSize: 'Standard (Adjustable Collar)' }];
    });
  };

  const handleAddToCartWithQuantity = (product: Product, quantity: number, selectedSize?: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id && item.selectedSize === selectedSize);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity, selectedSize }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number, size?: string) => {
    if (quantity < 1) {
      handleRemoveCartItem(productId, size);
      return;
    }
    setCart((prev) => {
      return prev.map(item => {
        if (item.product.id === productId && item.selectedSize === size) {
          return { ...item, quantity };
        }
        return item;
      });
    });
  };

  const handleRemoveCartItem = (productId: string, size?: string) => {
    setCart((prev) => prev.filter(item => !(item.product.id === productId && item.selectedSize === size)));
  };

  const handleToggleWishlist = (productId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      }
      return [...prev, productId];
    });
  };

  const handleLoginSuccess = (email: string) => {
    setCurrentUser({ email });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('ziv_user_email');
    } catch (e) {
      // ignore
    }
  };

  const handleClearCart = () => {
    setCart([]);
    try {
      localStorage.removeItem('ziv_cart');
    } catch (e) {
      // ignore
    }
  };

  const handleApplyPromoCode = (code: string, multiplier: number, flatAmount: number, isFreeWrap: boolean) => {
    setCurrentDiscount({ code, multiplier, flatAmount, isFreeWrap });
  };

  const handleAddReviewToProduct = (productId: string, newReview: Omit<Review, 'id' | 'date'>) => {
    setProducts((prevProducts) => {
      return prevProducts.map((p) => {
        if (p.id === productId) {
          const freshReview: Review = {
            id: `rev-${Date.now()}`,
            date: new Date().toISOString().split('T')[0],
            ...newReview,
          };
          const updatedReviews = [freshReview, ...p.reviews];
          const averageRating = parseFloat(
            (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
          );
          return {
            ...p,
            reviewsCount: updatedReviews.length,
            reviews: updatedReviews,
            rating: averageRating,
          };
        }
        return p;
      });
    });
  };

  // Render correct view with AnimatePresence
  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return (
          <HomeView
            onNavigate={handleNavigate}
            products={products}
            onSelectCategory={setCurrentCategory}
          />
        );
      case 'shop':
        return (
          <ShopView
            products={products}
            currentCategory={currentCategory}
            onSelectCategory={setCurrentCategory}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            onNavigate={handleNavigate}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
          />
        );
      case 'product':
        return (
          <ProductDetailView
            productId={selectedProductId || ''}
            products={products}
            onNavigate={handleNavigate}
            isWishlisted={wishlist.includes(selectedProductId || '')}
            onToggleWishlist={handleToggleWishlist}
            onAddToCartWithQuantity={handleAddToCartWithQuantity}
            onAddReviewToProduct={handleAddReviewToProduct}
          />
        );
      case 'cart':
        return (
          <CartView
            cart={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onNavigate={handleNavigate}
            promoCode={currentDiscount.code}
            onApplyPromoCode={handleApplyPromoCode}
            currentDiscount={currentDiscount}
          />
        );
      case 'checkout':
        return (
          <CheckoutView
            cart={cart}
            onNavigate={handleNavigate}
            onClearCart={handleClearCart}
            currentDiscount={currentDiscount}
          />
        );
      case 'wishlist':
        return (
          <WishlistView
            products={products}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
          />
        );
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'login':
        return (
          <LoginView
            onLoginSuccess={handleLoginSuccess}
            currentUser={currentUser}
            onLogout={handleLogout}
            onNavigate={handleNavigate}
          />
        );
      default:
        return (
          <HomeView
            onNavigate={handleNavigate}
            products={products}
            onSelectCategory={setCurrentCategory}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-ivory-silk flex flex-col justify-between font-sans selection:bg-blush-rose/50 selection:text-deep-plum">
      {/* Dynamic Header */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        cart={cart}
        wishlist={wishlist}
        currentUser={currentUser}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main viewport transition */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView + (selectedProductId || '')}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Boutique Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
