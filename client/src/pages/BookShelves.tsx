import React, { useState, useMemo } from 'react';
import { BOOKS, CATEGORIES, MOODS, Book } from '../data/books';
import { BookCard } from '../components/BookCard';
import { BookModal } from '../components/BookModal';
import { Search, Filter, Coffee, Sparkles, BookOpen, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export const BookShelves: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Shelves');
  const [selectedMood, setSelectedMood] = useState<string>('All Moods');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'rating' | 'reviews' | 'pages'>('rating');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Parse URL search params if category is specified in query string
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat && CATEGORIES.includes(cat as typeof CATEGORIES[number])) {
      setSelectedCategory(cat);
    }
  }, []);

  const filteredBooks = useMemo(() => {
    return BOOKS.filter((book) => {
      // Category Filter
      if (selectedCategory !== 'All Shelves' && book.category !== selectedCategory) {
        return false;
      }
      // Mood Filter
      if (selectedMood !== 'All Moods' && !book.moods.includes(selectedMood)) {
        return false;
      }
      // Search Query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = book.title.toLowerCase().includes(query);
        const matchesAuthor = book.author.toLowerCase().includes(query);
        const matchesTagline = book.tagline.toLowerCase().includes(query);
        const matchesSummary = book.summary.toLowerCase().includes(query);
        if (!matchesTitle && !matchesAuthor && !matchesTagline && !matchesSummary) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviewsCount - a.reviewsCount;
      if (sortBy === 'pages') return a.pages - b.pages;
      return 0;
    });
  }, [selectedCategory, selectedMood, searchQuery, sortBy]);

  return (
    <div className="min-h-screen paper-texture py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Page Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 text-xs font-semibold">
          <Coffee className="w-3.5 h-3.5" /> Curated Literary Library
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-foreground tracking-tight">
          Explore Our Book Shelves
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Find your next transformative read. Each book on our shelf is handpicked for its depth, emotional resonance, and practical life wisdom—complete with Amazon purchase links and coffee pairings.
        </p>
      </div>

      {/* Search & Filter Control Panel */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-6">
        {/* Top Row: Search Input & Sort Selector */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, author, or keyword (e.g. 'habits', 'therapy', 'wealth')..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <ArrowUpDown className="w-4 h-4 text-muted-foreground shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'rating' | 'reviews' | 'pages')}
              className="w-full sm:w-auto px-4 py-2.5 rounded-2xl border border-border bg-background text-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="rating">Highest Rated</option>
              <option value="reviews">Most Reviewed</option>
              <option value="pages">Shortest Read Time</option>
            </select>
          </div>
        </div>

        {/* Middle Row: Category Filter Tabs */}
        <div className="space-y-2">
          <label className="text-xs font-serif font-semibold text-muted-foreground flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-accent" /> Filter by Shelf Category
          </label>
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-muted/70 hover:bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Row: Mood Filter Tabs */}
        <div className="space-y-2 pt-2 border-t border-border/60">
          <label className="text-xs font-serif font-semibold text-muted-foreground flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> How are you feeling today? (Filter by Mood)
          </label>
          <div className="flex flex-wrap items-center gap-2">
            {MOODS.map((mood) => (
              <button
                key={mood}
                onClick={() => setSelectedMood(mood)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  selectedMood === mood
                    ? 'bg-accent text-accent-foreground shadow-xs'
                    : 'bg-secondary/60 hover:bg-secondary text-secondary-foreground'
                }`}
              >
                {mood}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Stats */}
      <div className="flex items-center justify-between text-xs text-muted-foreground px-2">
        <span>
          Showing <strong className="text-foreground">{filteredBooks.length}</strong> books on display
        </span>
        {(selectedCategory !== 'All Shelves' || selectedMood !== 'All Moods' || searchQuery) && (
          <button
            onClick={() => {
              setSelectedCategory('All Shelves');
              setSelectedMood('All Moods');
              setSearchQuery('');
            }}
            className="text-accent hover:underline font-semibold"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Books Grid */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} onSelect={setSelectedBook} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center space-y-4 rounded-3xl bg-card border border-border p-8">
          <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-900 mx-auto flex items-center justify-center">
            <Coffee className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-foreground">No books found on this shelf</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Try adjusting your search terms or selecting a different shelf category or mood.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All Shelves');
              setSelectedMood('All Moods');
              setSearchQuery('');
            }}
            className="px-5 py-2.5 rounded-xl bg-accent text-accent-foreground font-semibold text-xs shadow-sm hover:opacity-90"
          >
            Show All Books
          </button>
        </div>
      )}

      {/* Book Detail Modal */}
      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
};
