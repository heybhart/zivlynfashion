import React, { useState } from 'react';
import { Mail, Phone, MapPin, Sparkles, Send, CheckCircle2, Clock, Globe } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'order', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: 'order', message: '' });
    setTimeout(() => setSubmitted(false), 8000);
  };

  return (
    <div className="space-y-12 pb-24 animate-fade-in text-left">
      {/* Header */}
      <div className="border-b border-blush-rose/25 pb-4">
        <span className="text-xs font-mono text-charcoal-ink/40 uppercase">Atelier Communications</span>
        <h1 className="text-3xl md:text-4xl font-serif font-black text-deep-plum mt-1">Connect with our Concierge</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left column: Contact form */}
        <div className="lg:col-span-7 bg-white rounded-[24px] p-6 sm:p-8 border border-blush-rose/25 shadow-sm space-y-6">
          <div>
            <h2 className="font-serif text-xl font-bold text-deep-plum mb-2">Send a Private Courier Inquiry</h2>
            <p className="text-xs text-charcoal-ink/65 font-sans leading-relaxed">
              Facing sizing doubts? Or want custom wedding orders for bridesmaids? Send digital notes below, and our Bandra-based concierge will reply within 4 to 12 business hours.
            </p>
          </div>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-[20px] space-y-3 animate-fade-in text-sm font-medium">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0" />
                <h3 className="font-serif text-lg font-bold">Inquiry Securely Transmitted</h3>
              </div>
              <p className="pl-9 text-xs text-charcoal-ink/75 leading-relaxed">
                Thank you. Your concierge ticket has been created successfully. A dedicated jeweler will contact you via email shortly. Keep an eye on your inbox.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label htmlFor="concierge-name" className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">Your Name</label>
                  <input
                    id="concierge-name"
                    type="text"
                    required
                    placeholder="e.g. Priyadarshini Mehta"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-3 px-4 font-semibold focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink"
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label htmlFor="concierge-email" className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">Active Mail Address</label>
                  <input
                    id="concierge-email"
                    type="email"
                    required
                    placeholder="priya.mehta@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-3 px-4 font-semibold focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink"
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="concierge-subject" className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">Boutique Subject Topic</label>
                <select
                  id="concierge-subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-[#FAF6F1] border border-blush-rose/45 rounded-full py-3 px-4 font-semibold focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink appearance-none"
                >
                  <option value="order">Order Status Dispatch update</option>
                  <option value="sizing">Sizing & Custom adjustments request</option>
                  <option value="custom">Wedding / Custom bulk bridesmaid order</option>
                  <option value="warranty">Polishing claims under Warranty</option>
                  <option value="other">General Patrons feedback</option>
                </select>
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="concierge-message" className="block font-bold text-charcoal-ink/75 uppercase tracking-widest">Your Message / Request specs</label>
                <textarea
                  id="concierge-message"
                  required
                  rows={4}
                  placeholder="Tell us details of your wedding dress collars or ring sizes..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-[16px] p-4 font-semibold focus:outline-none focus:border-champagne-gold text-sm text-charcoal-ink"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-deep-plum text-ivory-silk hover:bg-opacity-95 font-sans font-bold text-xs uppercase tracking-widest py-3.5 px-6 rounded-full shadow transition-transform active:scale-95 flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5 text-champagne-gold" />
                <span>Submit Concierge Inquiry</span>
              </button>
            </form>
          )}
        </div>

        {/* Right column: Physical contact cards */}
        <aside className="lg:col-span-5 space-y-6">
          {/* Quick numbers card */}
          <div className="bg-[#FAF6F1] border border-blush-rose/25 rounded-[24px] p-6 space-y-5">
            <h3 className="font-serif text-lg font-bold text-deep-plum border-b border-blush-rose/15 pb-2">Direct Headquarters</h3>

            <div className="space-y-4 font-sans text-xs text-charcoal-ink/80 leading-relaxed">
              <p className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-champagne-gold shrink-0" />
                <span>
                  <strong>Patron Hotline:</strong> <br />
                  +91 98765 43210 <br />
                  <span className="text-[10px] text-charcoal-ink/50 italic">(Assistance in English, Hindi & Marathi)</span>
                </span>
              </p>

              <p className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-champagne-gold shrink-0" />
                <span>
                  <strong>Digital Envelopes:</strong> <br />
                  concierge@zivlyn.com <br />
                  <span className="text-[10px] text-charcoal-ink/50 italic">(Replying with custom details daily)</span>
                </span>
              </p>

              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-champagne-gold shrink-0" />
                <span>
                  <strong>Atelier Showroom:</strong> <br />
                  Flat B-11, Royal Heritage Mansions, <br />
                  Behind Turner Road Boutique Lanes, Bandra West, <br />
                  Mumbai - 400050, India <br />
                  <span className="text-[10px] text-charcoal-ink/50 italic">(Strictly by private design appointment bookings only)</span>
                </span>
              </p>
            </div>
          </div>

          {/* Concierge hours specs */}
          <div className="bg-[#FAF6F1] border border-blush-rose/25 rounded-[24px] p-6 space-y-4">
            <h3 className="font-serif text-sm font-bold text-deep-plum flex items-center gap-2">
              <Clock className="w-4 h-4 text-champagne-gold" />
              Service Hours
            </h3>
            <ul className="space-y-2 font-sans text-xs text-charcoal-ink/75 leading-relaxed">
              <li className="flex justify-between">
                <span>Monday – Friday:</span>
                <strong className="text-charcoal-ink">10:00 AM – 7:30 PM</strong>
              </li>
              <li className="flex justify-between">
                <span>Saturday Sessions:</span>
                <strong className="text-charcoal-ink">11:00 AM – 4:00 PM</strong>
              </li>
              <li className="flex justify-between">
                <span>Sunday & National feast:</span>
                <strong className="text-champagne-gold italic">Sealed (Online intakes live)</strong>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
