import React from 'react';
import { Book } from '../data/books';
import { X, ExternalLink, Star, Coffee, Clock, BookOpen, CheckCircle2, ShieldCheck, Share2, Heart } from 'lucide-react';
import { toast } from 'sonner';

interface BookModalProps {
  book: Book | null;
  onClose: () => void;
}

export const BookModal: React.FC<BookModalProps> = ({ book, onClose }) => {
  if (!book) return null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard! Share with your book loving friends ☕');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Modal Card */}
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-card border border-border shadow-2xl text-card-foreground p-6 sm:p-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-muted text-muted-foreground hover:text-foreground transition-colors z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          {/* Left Column: Book Cover & Badges */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-border/80 bg-muted">
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-full h-full object-cover"
              />
              {book.badge && (
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-accent text-accent-foreground shadow-md">
                  {book.badge}
                </span>
              )}
            </div>

            {/* Coffee Pairing Card */}
            <div className="w-full mt-4 p-4 rounded-2xl bg-amber-900/5 dark:bg-amber-950/30 border border-amber-300/30 text-center space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-accent uppercase tracking-wider">
                <Coffee className="w-4 h-4" /> Perfect Coffee Pairing
              </div>
              <p className="font-serif font-bold text-sm text-foreground">{book.coffeePairing}</p>
            </div>
          </div>

          {/* Right Column: Detailed Overview */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-5">
            <div>
              {/* Category & Stats */}
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-secondary-foreground">
                  {book.category}
                </span>
                <div className="flex items-center gap-1 text-xs text-amber-500 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{book.rating.toFixed(1)}</span>
                  <span className="text-muted-foreground font-normal">({book.reviewsCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{book.readingTime}</span>
                </div>
              </div>

              {/* Title & Author */}
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground leading-tight">
                {book.title}
              </h2>
              <p className="text-sm font-medium text-muted-foreground mt-1">
                by <span className="text-foreground font-semibold">{book.author}</span> • {book.pages} pages
              </p>

              {/* Tagline */}
              <p className="font-script text-accent text-xl mt-3">
                "{book.tagline}"
              </p>

              {/* Summary */}
              <p className="text-sm text-foreground/80 leading-relaxed mt-3">
                {book.summary}
              </p>

              {/* Key Takeaways */}
              <div className="mt-5 space-y-2">
                <h4 className="font-serif font-bold text-sm text-foreground flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-accent" /> Key Takeaways
                </h4>
                <ul className="space-y-1.5">
                  {book.keyTakeaways.map((takeaway, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Favorite Quote Box */}
              <div className="mt-5 p-4 rounded-2xl bg-muted/60 border border-border italic text-xs font-editorial text-foreground/90">
                "{book.favoriteQuote}"
              </div>
            </div>

            {/* Amazon Affiliate Buy CTA */}
            <div className="pt-4 border-t border-border space-y-3">
              <div className="flex items-center gap-3">
                <a
                  href={book.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-6 rounded-2xl bg-accent text-accent-foreground font-bold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-md hover:scale-[1.02]"
                >
                  <span>Check Price & Buy on Amazon</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleShare}
                  className="p-3.5 rounded-2xl border border-border bg-card text-card-foreground hover:bg-muted transition-colors"
                  title="Share book recommendation"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                <span>Amazon Affiliate Link • Earning commissions supports Book Cafe.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
