import React, { useState } from 'react';
import { Star, CheckCircle, User, Sparkles } from 'lucide-react';
import { Review } from '../types';

interface ReviewListProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date'>) => void;
}

export default function ReviewList({ reviews, onAddReview }: ReviewListProps) {
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Calculate review statistics
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
    : '0.0';

  const starsBreakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => Math.floor(r.rating) === star).length;
    const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
    return { star, count, percentage };
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;

    onAddReview({
      author,
      rating,
      comment
    });

    setSubmitted(true);
    // Clear values
    setAuthor('');
    setRating(5);
    setComment('');

    // Reset banner after a while
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Review Summary Scoreboard */}
        <div className="md:col-span-5 bg-[#FAF6F1]/55 border border-blush-rose/30 p-6 rounded-[20px] text-center md:text-left">
          <h4 className="font-serif text-xl font-bold text-deep-plum mb-4">Customer Opinions</h4>
          <div className="flex flex-col md:flex-row items-center gap-4 mb-4 justify-center md:justify-start">
            <span className="text-5xl font-serif font-black text-deep-plum">{averageRating}</span>
            <div>
              <div className="flex text-champagne-gold justify-center md:justify-start">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(parseFloat(averageRating))
                        ? 'fill-champagne-gold text-champagne-gold'
                        : 'text-charcoal-ink/20'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-charcoal-ink/60 font-sans mt-1">Based on {totalReviews} premium reviews</p>
            </div>
          </div>

          {/* Progress bar chart */}
          <div className="space-y-3 font-sans mt-6">
            {starsBreakdown.map((item) => (
              <div key={item.star} className="flex items-center gap-3 text-xs text-charcoal-ink/80">
                <span className="w-4 font-bold text-deep-plum">{item.star} ★</span>
                <div className="flex-1 h-2 bg-blush-rose/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-champagne-gold rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="w-8 text-right font-medium text-charcoal-ink/50">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Add Mock Review Form */}
        <div className="md:col-span-7 bg-[#FAF6F1]/55 border border-blush-rose/30 p-6 rounded-[20px]">
          <h4 className="font-serif text-lg font-bold text-deep-plum mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-champagne-gold animate-pulse" />
            Share Your Experience
          </h4>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-[16px] flex items-center gap-3 animate-fade-in text-sm font-medium">
              <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
              <span>Thank you! Your beautiful review has been approved and published instantly.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="author-input" className="block text-xs font-bold text-charcoal-ink/70 uppercase tracking-widest mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="author-input"
                    type="text"
                    required
                    placeholder="e.g. Aditi Sharma"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-full py-2.5 px-4 text-sm focus:outline-none focus:border-champagne-gold font-medium"
                  />
                </div>
                <div>
                  <label htmlFor="rating-select" className="block text-xs font-bold text-charcoal-ink/70 uppercase tracking-widest mb-1.5">
                    Star Rating
                  </label>
                  <div className="flex items-center gap-2 h-10">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        id="rating-select"
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 focus:outline-none transition-transform active:scale-95"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            star <= rating
                              ? 'fill-champagne-gold text-champagne-gold'
                              : 'text-charcoal-ink/20 hover:text-champagne-gold/60'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="comment-input" className="block text-xs font-bold text-charcoal-ink/70 uppercase tracking-widest mb-1.5">
                  Review Details
                  <span className="text-[10px] text-charcoal-ink/40 font-normal normal-case ml-2">(Tell us about standard, lustre and gemstone-feel)</span>
                </label>
                <textarea
                  id="comment-input"
                  required
                  rows={3}
                  placeholder="The shine is exemplary and feels very heavy, matching my designer party..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-[#FAF6F1] border border-blush-rose/40 rounded-[16px] p-4 text-sm focus:outline-none focus:border-champagne-gold font-medium"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-deep-plum text-ivory-silk hover:bg-opacity-95 py-2.5 px-6 rounded-full text-xs font-bold tracking-widest uppercase transition-all shadow-sm active:scale-95"
                >
                  Publish Review
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Review list cards */}
      <div className="border-t border-blush-rose/30 pt-8 text-left">
        <h4 className="font-serif text-lg font-bold text-deep-plum mb-6 italic">What our luxury patrons say ({reviews.length})</h4>
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#FAF6F1]/40 border border-blush-rose/20 p-5 rounded-[20px] transition-all hover:bg-[#FAF6F1]/80"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex items-center gap-2">
                  <div className="bg-blush-rose/30 text-deep-plum p-1.5 rounded-full">
                    <User className="w-3.5 h-3.5 text-deep-plum" />
                  </div>
                  <div>
                    <h5 className="font-sans text-sm font-bold text-charcoal-ink">{rev.author}</h5>
                    <div className="flex text-champagne-gold mt-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < rev.rating ? 'fill-champagne-gold text-champagne-gold' : 'text-charcoal-ink/15'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-charcoal-ink/40">{rev.date}</span>
              </div>
              <p className="text-sm text-charcoal-ink/75 font-sans leading-relaxed mt-2 pl-8">
                "{rev.comment}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
