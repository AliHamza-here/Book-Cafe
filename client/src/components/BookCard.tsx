import React from 'react';
import { Book } from '../data/books';
import { Star, Coffee, ExternalLink, BookOpen, Bookmark } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(book)}
      className="group relative flex flex-col h-full rounded-2xl bg-card border border-border/80 overflow-hidden book-card-shadow transition-all cursor-pointer"
    >
      {/* Top Banner / Badge */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted/50">
        <img
          src={book.coverUrl}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Gradient Overlay for Text Clarity */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-100/90 text-amber-950 dark:bg-amber-950/90 dark:text-amber-100 backdrop-blur-md shadow-xs">
            {book.category}
          </span>
          {book.badge && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-accent text-accent-foreground backdrop-blur-md shadow-xs">
              {book.badge}
            </span>
          )}
        </div>

        {/* Bottom Cover Overlay Details */}
        <div className="absolute bottom-3 left-3 right-3 z-10 text-white">
          <div className="flex items-center gap-1.5 text-xs text-amber-300 font-medium mb-1">
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            <span>{book.rating.toFixed(1)}</span>
            <span className="text-white/70">({book.reviewsCount} reviews)</span>
            <span className="mx-1 text-white/40">•</span>
            <span>{book.readingTime}</span>
          </div>
          <h3 className="font-serif text-lg font-bold leading-snug line-clamp-2 text-white group-hover:text-amber-200 transition-colors">
            {book.title}
          </h3>
          <p className="text-xs text-white/80 font-sans mt-0.5">by {book.author}</p>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
        <div>
          {/* Coffee Pairing */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-secondary text-secondary-foreground text-xs font-medium mb-2.5">
            <Coffee className="w-3.5 h-3.5 text-accent" />
            <span className="truncate">{book.coffeePairing}</span>
          </div>

          <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
            {book.summary}
          </p>
        </div>

        {/* Quote Snippet */}
        <div className="pt-3 border-t border-border/60">
          <p className="font-editorial italic text-xs text-foreground/90 line-clamp-2">
            "{book.favoriteQuote}"
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(book);
            }}
            className="flex-1 py-2 px-3 rounded-xl bg-secondary text-secondary-foreground text-xs font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Read Review</span>
          </button>

          <a
            href={book.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 py-2 px-3 rounded-xl bg-accent text-accent-foreground text-xs font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span>Buy on Amazon</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
