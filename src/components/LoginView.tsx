import React, { useState } from 'react';
import { Mail, Lock, Sparkles, User, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (email: string) => void;
  currentUser: { email: string } | null;
  onLogout: () => void;
  onNavigate: (view: string) => void;
}

export default function LoginView({ onLoginSuccess, currentUser, onLogout, onNavigate }: LoginViewProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [authSuccess, setAuthSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    onLoginSuccess(email);
    setAuthSuccess(true);
    setTimeout(() => {
      setAuthSuccess(false);
      onNavigate('home');
    }, 2000);
  };

  if (currentUser) {
    return (
      <div className="max-w-md mx-auto py-16 px-6 bg-white border border-blush-rose/30 rounded-[28px] text-center shadow-lg space-y-6 animate-fade-in text-left">
        <div className="bg-green-50 h-16 w-16 rounded-full flex items-center justify-center mx-auto border border-green-150">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <div className="space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-champagne-gold">Patron Account Active</span>
          <h2 className="font-serif text-2xl font-black text-deep-plum">Welcome back, {currentUser.email}!</h2>
          <p className="text-xs text-charcoal-ink/75 font-sans leading-relaxed">
            You are securely linked. Explore our full catalog and access special prices reserved for our private members' circle.
          </p>
        </div>

        <div className="pt-4 space-y-3">
          <button
            onClick={() => onNavigate('shop')}
            className="w-full bg-deep-plum text-ivory-silk py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-opacity-95 transition-all shadow"
          >
            Start Viewing Jewelry
          </button>
          <button
            onClick={onLogout}
            className="w-full text-red-600 hover:bg-red-50 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Sign Out of Vault Account
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto py-12 px-6 sm:px-8 bg-white border border-blush-rose/25 rounded-[28px] shadow-md space-y-8 animate-fade-in text-left">
      <div className="text-center space-y-2">
        <div className="inline-flex h-11 w-11 items-center justify-center bg-champagne-gold/10 border border-champagne-gold/30 rounded-full mb-1">
          <Sparkles className="w-5 h-5 text-champagne-gold animate-pulse" />
        </div>
        <h2 className="font-serif text-2xl font-black text-deep-plum">
          {isSignUp ? 'Apply For Private Vault Circle' : 'Unlock Your Private Chamber'}
        </h2>
        <p className="text-xs text-charcoal-ink/65 font-sans">
          {isSignUp
            ? 'Sign up to lock in 10% off VIP launch rates and seasonal restock alerts.'
            : 'Access your saved wishlists, check previous receipts, and fast checkout.'}
        </p>
      </div>

      {authSuccess ? (
        <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl flex items-center gap-3 text-xs font-semibold animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
          <span>Authorized Successfully! Re-aligning your luxury portal view...</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
          {isSignUp && (
            <div className="space-y-1.5 text-left">
              <label htmlFor="auth-name" className="block font-bold text-charcoal-ink/80 uppercase tracking-widest pl-1">Full Name</label>
              <div className="relative">
                <input
                  id="auth-name"
                  type="text"
                  required
                  placeholder="e.g. Radhika Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-3.5 pl-11 pr-4 font-semibold focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink"
                />
                <User className="w-4 h-4 text-charcoal-ink/40 absolute left-4 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <div className="space-y-1.5 text-left">
            <label htmlFor="auth-email" className="block font-bold text-charcoal-ink/80 uppercase tracking-widest pl-1">Email Address</label>
            <div className="relative">
              <input
                id="auth-email"
                type="email"
                required
                placeholder="patron@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-3.5 pl-11 pr-4 font-semibold focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink"
              />
              <Mail className="w-4 h-4 text-charcoal-ink/40 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-1.5 text-left">
            <label htmlFor="auth-password" className="block font-bold text-charcoal-ink/80 uppercase tracking-widest pl-1">Secret Password</label>
            <div className="relative">
              <input
                id="auth-password"
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-3.5 pl-11 pr-4 font-semibold focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink font-mono"
              />
              <Lock className="w-4 h-4 text-charcoal-ink/40 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-deep-plum text-ivory-silk hover:bg-opacity-95 font-bold uppercase tracking-widest py-3.5 px-6 rounded-full shadow transition-transform active:scale-95 flex items-center justify-center gap-2"
          >
            <span>{isSignUp ? 'Generate Private Member Vault' : 'Securely Open Vault'}</span>
          </button>
        </form>
      )}

      {/* Auth method toggling */}
      <div className="text-center text-xs text-charcoal-ink/60 font-sans border-t border-blush-rose/15 pt-6 space-y-4">
        <p>
          {isSignUp ? 'Already have an authorized vault?' : "Don't have a private chamber access?"}{' '}
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setEmail('');
              setPassword('');
              setName('');
            }}
            className="text-deep-plum font-bold hover:underline"
          >
            {isSignUp ? 'Log In Instead' : 'Register Private Account'}
          </button>
        </p>

        {/* Social Mock connections */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 justify-center text-[10px] text-charcoal-ink/35 uppercase font-bold tracking-widest">
            <div className="h-[1px] bg-blush-rose/30 flex-1" />
            <span>Or Connect Fast With</span>
            <div className="h-[1px] bg-blush-rose/30 flex-1" />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => onLoginSuccess('google.patron@gmail.com')}
              className="flex-1 bg-[#FAF6F1] hover:bg-blush-rose/15 border border-blush-rose/25 py-2 px-4 rounded-xl text-xs font-bold text-charcoal-ink flex items-center justify-center gap-1.5 focus:outline-none transition-all"
            >
              Google
            </button>
            <button
              onClick={() => onLoginSuccess('apple.patron@icloud.com')}
              className="flex-1 bg-[#FAF6F1] hover:bg-blush-rose/15 border border-blush-rose/25 py-2 px-4 rounded-xl text-xs font-bold text-charcoal-ink flex items-center justify-center gap-1.5 focus:outline-none transition-all"
            >
              Apple ID
            </button>
          </div>
        </div>

        {/* Secure certificate */}
        <div className="flex items-center justify-center gap-1.5 text-[10px] text-charcoal-ink/40">
          <ShieldCheck className="w-4 h-4 text-champagne-gold" />
          <span>Industry Standard SSL AES-256 Vault Sealing</span>
        </div>
      </div>
    </div>
  );
}
