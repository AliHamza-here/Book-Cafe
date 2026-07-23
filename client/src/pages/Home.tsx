import React, { useState } from 'react';
import { Link } from 'wouter';
import { BOOKS, Book } from '../data/books';
import { MINDSET_POSTS } from '../data/mindsetPosts';
import { BookCard } from '../components/BookCard';
import { BookModal } from '../components/BookModal';
import { Coffee, BookOpen, Heart, Sparkles, Facebook, ArrowRight, Star, ExternalLink, Quote, ShieldCheck, CheckCircle, RefreshCw, Copy } from 'lucide-react';
import { toast } from 'sonner';

export const Home: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const featuredBooks = BOOKS.filter((b) => b.featured);
  const spotlightBook = BOOKS.find((b) => b.spotlight) || BOOKS[0];
  const currentMindsetPost = MINDSET_POSTS[quoteIndex % MINDSET_POSTS.length];

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % MINDSET_POSTS.length);
  };

  const handleCopyQuote = (quoteText: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`"${quoteText}" — via Book Cafe (@Bookcafe04)`);
      toast.success('Quote copied to clipboard! ☕ Share it on your stories.');
    }
  };

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-900/10 via-background to-background py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-border/60">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 text-xs font-semibold shadow-xs">
              <Coffee className="w-3.5 h-3.5 text-accent" />
              <span>Welcome to Book Cafe • Est. 2026</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
              Reading is <span className="text-accent italic font-editorial">my therapy.</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans">
              Grab a cup of coffee and dive into the world of books. Discover handpicked recommendations, self-healing mindset quotes, and soulful reads curated to bring clarity and peace.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/books"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02]"
              >
                <BookOpen className="w-5 h-5" />
                <span>Browse Book Shelves</span>
              </Link>

              <Link
                href="/quiz"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-secondary text-secondary-foreground font-bold text-base hover:bg-muted transition-all flex items-center justify-center gap-2 border border-border"
              >
                <Sparkles className="w-5 h-5 text-accent" />
                <span>Take Book Finder Quiz</span>
              </Link>
            </div>

            {/* Feature Highlights */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-border/80 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                <span>Amazon Associates</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                <span>Curated Shelf Lists</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                <span>Coffee Shop Ambiance</span>
              </div>
            </div>
          </div>

          {/* Right Hero Stacked Book Showcase */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Decorative Glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-3xl blur-2xl -z-10" />

              {/* Main Card */}
              <div className="rounded-3xl bg-card border border-border p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Book of the Week
                  </span>
                  <span className="text-xs text-amber-500 font-bold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {spotlightBook.rating}
                  </span>
                </div>

                <div className="flex gap-4 items-center">
                  <img
                    src={spotlightBook.coverUrl}
                    alt={spotlightBook.title}
                    className="w-24 h-32 object-cover rounded-xl shadow-md border border-border"
                  />
                  <div>
                    <h3 className="font-serif font-bold text-lg text-foreground line-clamp-2">
                      {spotlightBook.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">by {spotlightBook.author}</p>
                    <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-[11px] font-medium">
                      <Coffee className="w-3 h-3 text-accent" /> {spotlightBook.coffeePairing}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground italic font-editorial line-clamp-2">
                  "{spotlightBook.favoriteQuote}"
                </p>

                <button
                  onClick={() => setSelectedBook(spotlightBook)}
                  className="w-full py-2.5 px-4 rounded-xl bg-accent text-accent-foreground font-bold text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <span>Explore Recommendation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Therapy Quote Generator Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-card to-amber-900/5 border border-border shadow-xl relative overflow-hidden">
          <Quote className="w-20 h-20 absolute -top-4 -right-4 text-amber-500/10 pointer-events-none" />

          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 text-xs font-semibold">
              <Heart className="w-3.5 h-3.5 text-accent" /> Reading as Therapy • Mindset Note
            </div>

            <blockquote className="font-serif text-2xl sm:text-4xl font-bold text-foreground leading-snug">
              "{currentMindsetPost.quote || currentMindsetPost.title}"
            </blockquote>

            <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
              {currentMindsetPost.content}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={handleNextQuote}
                className="px-5 py-2.5 rounded-xl bg-secondary text-secondary-foreground font-semibold text-xs hover:bg-muted transition-colors flex items-center gap-2 border border-border"
              >
                <RefreshCw className="w-3.5 h-3.5 text-accent" />
                <span>Next Reflection</span>
              </button>

              <button
                onClick={() => handleCopyQuote(currentMindsetPost.quote || currentMindsetPost.title)}
                className="px-5 py-2.5 rounded-xl bg-accent text-accent-foreground font-semibold text-xs hover:opacity-90 transition-opacity flex items-center gap-2 shadow-xs"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Quote</span>
              </button>

              <Link
                href="/mindset"
                className="px-5 py-2.5 rounded-xl bg-card border border-border text-foreground font-semibold text-xs hover:bg-muted transition-colors flex items-center gap-2"
              >
                <span>Read All Mindset Blog Posts</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Book Recommendations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-border pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Top Handpicked Reads</span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-foreground mt-1">
              Featured Recommendations
            </h2>
          </div>
          <Link
            href="/books"
            className="text-sm font-semibold text-accent hover:underline flex items-center gap-1"
          >
            <span>View All Book Shelves</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} onSelect={setSelectedBook} />
          ))}
        </div>
      </section>

      {/* Category Shelf Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-foreground">
            Explore Books by Life Theme
          </h2>
          <p className="text-sm text-muted-foreground">
            Whether you are looking for emotional healing, financial wisdom, or an inspiring life story, we have a shelf for you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Self-Help & Healing',
              count: '12 Books',
              desc: 'Gently navigate emotional pain, trauma, boundaries, and self-acceptance.',
              href: '/books?category=Self-Help+%26+Healing',
              badge: 'Healing'
            },
            {
              title: 'Personal Finance & Wealth',
              count: '8 Books',
              desc: 'Transform your money mindset with timeless classics like Rich Dad Poor Dad.',
              href: '/books?category=Personal+Finance',
              badge: 'Wealth'
            },
            {
              title: 'Memoirs & Inspiration',
              count: '10 Books',
              desc: 'Powerful true stories of grit, faith, and turning adversity into mastery.',
              href: '/books?category=Memoirs+%26+Inspiration',
              badge: 'Stories'
            },
            {
              title: 'Fiction & Soulful Reads',
              count: '15 Books',
              desc: 'Escape into heartwarming fables and philosophical stories like The Alchemist.',
              href: '/books?category=Fiction+%26+Soulful+Reads',
              badge: 'Soulful'
            }
          ].map((cat, i) => (
            <Link
              key={i}
              href={cat.href}
              className="group p-6 rounded-3xl bg-card border border-border hover:border-accent shadow-sm hover:shadow-xl transition-all space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-secondary text-secondary-foreground">
                    {cat.badge}
                  </span>
                  <span className="text-xs text-muted-foreground">{cat.count}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mt-2">
                  {cat.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center text-xs font-semibold text-accent group-hover:translate-x-1 transition-transform">
                <span>Browse Shelf</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Facebook Community Promotion Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-900 to-indigo-900 text-white shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold border border-white/20">
              <Facebook className="w-3.5 h-3.5 fill-current" /> Join Our Facebook Family
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Connect with 100,000+ Readers on Facebook
            </h2>
            <p className="text-sm text-blue-100/90 leading-relaxed">
              Never read alone. Join the official <strong className="text-white">Book Cafe (@Bookcafe04)</strong> Facebook page for daily quote discussions, live book polls, and community recommendations!
            </p>
          </div>

          <a
            href="https://www.facebook.com/Bookcafe04/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-2xl bg-white text-blue-950 font-bold text-sm hover:bg-blue-50 transition-all flex items-center gap-2 shadow-lg shrink-0 hover:scale-105"
          >
            <Facebook className="w-5 h-5 text-blue-600 fill-current" />
            <span>Visit @Bookcafe04 on Facebook</span>
          </a>
        </div>
      </section>

      {/* Amazon Associates Disclosure Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-4 rounded-2xl bg-muted/50 border border-border/80 inline-flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
          <span>
            Book Cafe is a reader-supported affiliate curation site. Purchases made via our Amazon links help support our content at no extra cost to you.
          </span>
          <Link href="/disclosure" className="text-accent underline font-semibold ml-1">
            Read Policy
          </Link>
        </div>
      </section>

      {/* Book Detail Modal */}
      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
};
