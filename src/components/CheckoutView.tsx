import React, { useState, useMemo } from 'react';
import { ArrowLeft, CreditCard, Landmark, CheckCircle, Truck, MapPin, Sparkles, ShoppingBag, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutViewProps {
  cart: CartItem[];
  onNavigate: (view: string) => void;
  onClearCart: () => void;
  currentDiscount: { code: string; multiplier: number; flatAmount: number; isFreeWrap: boolean };
}

export default function CheckoutView({ cart, onNavigate, onClearCart, currentDiscount }: CheckoutViewProps) {
  // Shipping input states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pinCode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', name: '', expiry: '', cvv: '' });

  // Finished states
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState('');
  const [finalOrderItems, setFinalOrderItems] = useState<CartItem[]>([]);
  const [savedOrderTotal, setSavedOrderTotal] = useState(0);

  // Calculate calculations
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cart]);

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
    return subtotal > 3000 ? 0 : 250;
  }, [cart, subtotal]);

  const finalTotal = useMemo(() => {
    return Math.max(0, subtotal - discountAmount + wrapCost + deliveryCost);
  }, [subtotal, discountAmount, wrapCost, deliveryCost]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.pinCode) {
      alert('Please fill out all shipping coordinates to proceed.');
      return;
    }

    // Save order data for completion view prior to purging cart
    const rId = Math.floor(10000 + Math.random() * 90000);
    setGeneratedOrderId(`ZIV-2026-${rId}`);
    setFinalOrderItems([...cart]);
    setSavedOrderTotal(finalTotal);

    // Complete order
    setOrderCompleted(true);
    onClearCart();
  };

  // Pre-calculate estimated arrival
  const deliveryEstimate = useMemo(() => {
    const date = new Date();
    // Add 4 days
    date.setDate(date.getDate() + 4);
    return date.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }, []);

  if (orderCompleted) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-6 bg-white border border-blush-rose/30 rounded-[28px] text-center shadow-xl space-y-8 animate-fade-in text-left">
        {/* Confirmed Indicator */}
        <div className="space-y-4">
          <div className="bg-green-50 h-24 w-24 rounded-full flex items-center justify-center mx-auto border border-green-200">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-champagne-gold">Transaction Sealed</span>
            <h1 className="font-serif text-3xl font-black text-deep-plum">Your Crown has Been Cast!</h1>
            <p className="text-sm text-charcoal-ink/75 font-sans leading-relaxed max-w-xl mx-auto">
              Our master jewelry artisans have locked your order! Your exquisite parcel is being hand-packed inside our signature deep-plum velvet sliding safes.
            </p>
          </div>
        </div>

        {/* Order Details box */}
        <div className="bg-[#FAF6F1] rounded-[24px] p-6 border border-blush-rose/25 text-left grid grid-cols-1 md:grid-cols-2 gap-6 text-sm font-sans">
          <div className="space-y-3.5">
            <h3 className="font-serif text-base font-bold text-deep-plum uppercase tracking-wider text-[11px] border-b border-blush-rose/20 pb-2">Receipt & Tracking</h3>
            <p className="flex justify-between">
              <span className="text-charcoal-ink/65">Order Identifier:</span>
              <strong className="font-mono text-deep-plum uppercase">{generatedOrderId}</strong>
            </p>
            <p className="flex justify-between">
              <span className="text-charcoal-ink/65">Recipient Patron:</span>
              <span className="font-bold">{formData.name}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-charcoal-ink/65">Estimated Safe Arrival:</span>
              <strong className="text-green-700">{deliveryEstimate}</strong>
            </p>
            <p className="flex justify-between">
              <span className="text-charcoal-ink/65">Total Transacted Value:</span>
              <strong className="font-serif text-deep-plum text-base">₹{savedOrderTotal.toLocaleString('en-IN')}</strong>
            </p>
          </div>

          <div className="space-y-3.5">
            <h3 className="font-serif text-base font-bold text-deep-plum uppercase tracking-wider text-[11px] border-b border-blush-rose/20 pb-2">Delivery Coordinates</h3>
            <p className="flex items-start gap-2 text-xs leading-relaxed text-charcoal-ink/80 pt-1">
              <MapPin className="w-4 h-4 text-champagne-gold shrink-0 mt-0.5" />
              <span>
                {formData.address}, <br />
                {formData.city} - {formData.pinCode}
              </span>
            </p>
            <p className="flex justify-between text-xs pt-2">
              <span className="text-charcoal-ink/65">Contact Helpline:</span>
              <span className="font-semibold">{formData.phone}</span>
            </p>
          </div>
        </div>

        {/* List of items purchased */}
        <div className="border border-blush-rose/15 rounded-2xl p-5 bg-white text-left max-w-xl mx-auto space-y-3">
          <h4 className="text-xs font-bold text-charcoal-ink/50 uppercase tracking-widest leading-none mb-2">Acquired Jewelry Designs ({finalOrderItems.length})</h4>
          <div className="max-h-40 overflow-y-auto space-y-2.5 pr-2">
            {finalOrderItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs justify-between">
                <span className="text-charcoal-ink/80 flex items-center gap-1">
                  • <strong>{item.quantity}x</strong> {item.product.name} {item.selectedSize ? `(${item.selectedSize})` : ''}
                </span>
                <span className="font-serif font-bold text-deep-plum">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Secure seal */}
        <div className="flex items-center justify-center gap-2 text-xs text-charcoal-ink/50 font-sans italic">
          <ShieldCheck className="w-4 h-4 text-champagne-gold" />
          <span>Fully Insured & Sealed Transit covered by HDFC Ergo Insurance</span>
        </div>

        {/* Done trigger */}
        <div>
          <button
            onClick={() => onNavigate('shop')}
            className="bg-deep-plum text-ivory-silk hover:bg-opacity-95 font-sans font-bold text-xs uppercase tracking-widest py-4 px-10 rounded-full transition-transform active:scale-95 shadow-md flex items-center justify-center gap-2 mx-auto"
          >
            <span>Explore Other Treasures</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-24 animate-fade-in text-left">
      {/* Return button row */}
      <div className="border-b border-blush-rose/25 pb-4">
        <button
          onClick={() => onNavigate('cart')}
          className="flex items-center gap-1.5 text-xs text-deep-plum font-sans font-bold uppercase tracking-widest hover:text-champagne-gold transition-colors focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return To Chamber Cart</span>
        </button>
        <h1 className="text-3xl md:text-4xl font-serif font-black text-deep-plum mt-3 animate-fade-in">Secure Order Finalization</h1>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Shipping Forms & inputs */}
        <div className="lg:col-span-8 space-y-8 bg-white rounded-[24px] p-6 sm:p-8 border border-blush-rose/25 shadow-sm">
          {/* Shipping addresses */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-bold text-deep-plum border-b border-blush-rose/15 pb-2 flex items-center gap-2">
              <Truck className="w-5 h-5 text-champagne-gold" />
              1. Delivery Coordinates
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs">
              <div className="space-y-1.5">
                <label className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">Patron Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Radhika Sen"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-3 px-4 font-medium focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">Active Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="radhika.sen@gmail.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-3 px-4 font-medium focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">Active Mobile phone (+91 SMS updates)</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="98765 43210"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-3 px-4 font-medium focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">Indian Area Pincode (6 digits)</label>
                <input
                  type="text"
                  name="pinCode"
                  required
                  pattern="[0-9]{6}"
                  placeholder="400050"
                  value={formData.pinCode}
                  onChange={handleInputChange}
                  className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-3 px-4 font-medium focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink font-mono"
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">Street Address, Apartment, Landmark details</label>
                <input
                  type="text"
                  name="address"
                  required
                  placeholder="Apartment 402, Signature Residency, Opp Carter Road Promenade"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-3 px-4 font-medium focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink"
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">City, Territorial State</label>
                <input
                  type="text"
                  name="city"
                  required
                  placeholder="Mumbai, Maharashtra"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-3 px-4 font-medium focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink"
                />
              </div>
            </div>
          </div>

          {/* Secure simulated payment fields */}
          <div className="space-y-6 pt-6 border-t border-blush-rose/20">
            <h3 className="font-serif text-xl font-bold text-deep-plum flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-champagne-gold" />
              2. Secure Vault Settlements
            </h3>

            {/* Custom high-contrast layout pills */}
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`py-3 px-4 rounded-xl border font-sans font-bold text-xs flex flex-col items-center justify-center gap-1.5 focus:outline-none transition-all ${
                  paymentMethod === 'upi'
                    ? 'bg-deep-plum text-ivory-silk border-deep-plum shadow-md'
                    : 'bg-[#FAF6F1] text-charcoal-ink/70 border-blush-rose/35 hover:border-deep-plum/30'
                }`}
              >
                <Landmark className="w-4 h-4 text-champagne-gold" />
                <span>UPI FastPay</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`py-3 px-4 rounded-xl border font-sans font-bold text-xs flex flex-col items-center justify-center gap-1.5 focus:outline-none transition-all ${
                  paymentMethod === 'card'
                    ? 'bg-deep-plum text-ivory-silk border-deep-plum shadow-md'
                    : 'bg-[#FAF6F1] text-charcoal-ink/70 border-blush-rose/35 hover:border-deep-plum/30'
                }`}
              >
                <CreditCard className="w-4 h-4 text-champagne-gold" />
                <span>Credit/Debit</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`py-3 px-4 rounded-xl border font-sans font-bold text-xs flex flex-col items-center justify-center gap-1.5 focus:outline-none transition-all ${
                  paymentMethod === 'cod'
                    ? 'bg-deep-plum text-ivory-silk border-deep-plum shadow-md'
                    : 'bg-[#FAF6F1] text-charcoal-ink/70 border-blush-rose/35 hover:border-deep-plum/30'
                }`}
              >
                <Truck className="w-4 h-4 text-champagne-gold" />
                <span>Cash On Delivery</span>
              </button>
            </div>

            {/* Sub-panels for payment selection */}
            <div className="bg-[#FAF6F1]/60 border border-blush-rose/30 rounded-2xl p-5 font-sans text-xs">
              {paymentMethod === 'upi' && (
                <div className="space-y-3">
                  <label htmlFor="upi-id-input" className="block font-bold text-charcoal-ink/80 uppercase tracking-widest">Unified Payments ID (VPA)</label>
                  <div className="flex gap-2">
                    <input
                      id="upi-id-input"
                      type="text"
                      placeholder="e.g. radhika@paytm"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="flex-1 bg-white border border-blush-rose/40 rounded-full py-2.5 px-4 focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink"
                    />
                    <button type="button" className="bg-champagne-gold/20 hover:bg-champagne-gold/30 text-charcoal-ink font-bold py-2.5 px-4 rounded-full border border-champagne-gold/45 text-[10px] tracking-wide uppercase transition-colors">Verify UPI</button>
                  </div>
                  <p className="text-[10px] text-charcoal-ink/50 italic leading-none pl-1">A mock notification check is prompted immediately on your phone.</p>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-3 space-y-1">
                    <label className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">Credit Card Number</label>
                    <input
                      type="text"
                      maxLength={19}
                      placeholder="4321 8765 2468 1357"
                      value={cardDetails.number}
                      onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                      className="w-full bg-white border border-blush-rose/40 rounded-full py-2 px-4 focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink font-mono"
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-1">
                    <label className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={cardDetails.expiry}
                      onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                      className="w-full bg-white border border-blush-rose/40 rounded-full py-2 px-4 focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">CVV Shield</label>
                    <input
                      type="password"
                      maxLength={3}
                      placeholder="***"
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                      className="w-full bg-white border border-blush-rose/40 rounded-full py-2 px-4 focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink font-mono"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <p className="text-xs text-charcoal-ink/75 leading-relaxed bg-white border border-blush-rose/20 p-3.5 rounded-xl">
                  <strong>Cash On Delivery is Available!</strong> <br />
                  Pay using cash, UPI QR scan, or digital wallets at your doorstep immediately when a courier executive arrives. Fully insulated safety seals are verified. An extra security check call might be made.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Order Summary ledger */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-[#FAF6F1]/75 rounded-[24px] p-6 border border-blush-rose/25 shadow-sm space-y-4 font-sans text-xs">
            <h3 className="font-serif text-base font-bold text-deep-plum uppercase tracking-wider text-[11px] border-b border-blush-rose/20 pb-2">Acquired Jewelry Designs ({cart.length})</h3>

            {/* Cart loop preview */}
            <div className="max-h-56 overflow-y-auto space-y-3 divide-y divide-blush-rose/10 pr-2">
              {cart.map((item, idx) => (
                <div key={idx} className="flex gap-3 justify-between items-center pt-2">
                  <div className="flex gap-2 items-center flex-1">
                    <div className="h-10 w-10 bg-white rounded-lg border border-blush-rose/15 overflow-hidden shrink-0">
                      <img src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="text-left font-sans">
                      <h4 className="font-bold text-charcoal-ink truncate max-w-[130px]">{item.product.name}</h4>
                      <p className="text-[10px] text-charcoal-ink/50 leading-none">Size: {item.selectedSize || 'Standard'} • x{item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-serif font-black text-deep-plum text-xs">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>

            {/* Calculations summaries */}
            <div className="border-t border-blush-rose/25 pt-4 space-y-2.5 text-charcoal-ink/70">
              <div className="flex justify-between">
                <span>Core items total value</span>
                <span className="font-mono font-bold">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-700 font-semibold">
                  <span>Discount ({currentDiscount.code}):</span>
                  <span className="font-mono">- ₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Luxury Box wrapping</span>
                <span>{wrapCost === 0 ? <span className="text-green-700">Complementary</span> : `₹${wrapCost}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Insured Indian Transit</span>
                <span>{deliveryCost === 0 ? <span className="text-green-700">Free Cover</span> : `₹${deliveryCost}`}</span>
              </div>
            </div>

            {/* Final checkout cost */}
            <div className="border-t border-blush-rose/20 pt-4 flex justify-between items-end">
              <span className="font-serif text-sm font-bold text-deep-plum">Amount to Pay:</span>
              <span className="font-serif font-black text-xl text-deep-plum tracking-wide">
                ₹{finalTotal.toLocaleString('en-IN')}
              </span>
            </div>

            {/* Place Order CTA trigger */}
            <button
              type="submit"
              className="w-full bg-deep-plum text-ivory-silk hover:bg-opacity-95 font-bold font-sans text-xs uppercase tracking-widest py-4 px-6 rounded-full shadow-xl transition-all hover:scale-103 active:scale-97 flex items-center justify-center gap-1.5 mt-4"
            >
              <Sparkles className="w-4 h-4 text-champagne-gold animate-pulse" />
              <span>Complete Safe Custom Dispatch</span>
            </button>

            <span className="text-[9px] text-charcoal-ink/40 text-center block pt-2 leading-relaxed">
              Upon clicking, you agree to our brand's terms of secure personal custom luxury crafting. No actual funds are processed during simulated checks.
            </span>
          </div>
        </aside>
      </form>
    </div>
  );
}
