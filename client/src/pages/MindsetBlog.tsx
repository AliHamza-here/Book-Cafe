import React, { useState } from 'react';
import { MINDSET_POSTS, MindsetPost } from '../data/mindsetPosts';
import { BOOKS, Book } from '../data/books';
import { BookModal } from '../components/BookModal';
import { Heart, Share2, Copy, Coffee, Sparkles, BookOpen, Clock, Tag, ExternalLink, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export const MindsetBlog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [likesState, setLikesState] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    MINDSET_POSTS.forEach((p) => {
      initial[p.id] = p.likes;
    });
    return initial;
  });
  const [userLiked, setUserLiked] = useState<Record<string, boolean>>({});
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const categories = ['All', 'Inner Peace', 'Mindset Shift', 'Self-Care & Boundaries', 'Reading as Therapy', 'Coffee & Wisdom'];

  const handleLike = (id: string) => {
    if (userLiked[id]) {
      setLikesState((prev) => ({ ...prev, [id]: prev[id] - 1 }));
      setUserLiked((prev) => ({ ...prev, [id]: false }));
    } else {
      setLikesState((prev) => ({ ...prev, [id]: prev[id] + 1 }));
      setUserLiked((prev) => ({ ...prev, [id]: true }));
      toast.success('Heart added! ❤️ Reading as therapy is a beautiful path.');
    }
  };

  const handleCopyQuote = (quote: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`"${quote}" — Book Cafe (@Bookcafe04)`);
      toast.success('Quote copied! Perfect for sharing on Instagram or Facebook.');
    }
  };

  const handleShare = (post: MindsetPost) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success(`Share link for "${post.title}" copied! ☕`);
    }
  };

  const filteredPosts = selectedCategory === 'All'
    ? MINDSET_POSTS
    : MINDSET_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen paper-texture py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 text-xs font-semibold">
          <Heart className="w-3.5 h-3.5 text-accent" /> "Reading is My Therapy" Journal
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-foreground">
          Mindset, Quotes & Reflective Essays
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Welcome to our cozy reflection space. Here you’ll find short quote posts, boundary reminders, and gentle essays designed to soothe your mind during a quiet coffee break.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === cat
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-card border border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Posts List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {filteredPosts.map((post) => {
          const relatedBook = post.relatedBookId
            ? BOOKS.find((b) => b.id === post.relatedBookId)
            : null;

          return (
            <article
              key={post.id}
              className="p-6 sm:p-8 rounded-3xl bg-card border border-border/80 shadow-md hover:shadow-xl transition-all space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Meta header */}
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground font-semibold">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>
                </div>

                {/* Post Title */}
                <h2 className="font-serif text-2xl font-bold text-foreground leading-snug">
                  {post.title}
                </h2>

                {/* Optional Image */}
                {post.imageUrl && (
                  <div className="relative aspect-[16/9] rounded-2xl overflow-hidden my-3 border border-border">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}

                {/* Quote Card inside post */}
                {post.quote && (
                  <blockquote className="p-4 rounded-2xl bg-amber-900/5 dark:bg-amber-950/20 border-l-4 border-accent font-serif text-base font-bold italic text-foreground leading-snug">
                    "{post.quote}"
                  </blockquote>
                )}

                {/* Content body */}
                <p className="text-sm text-foreground/80 leading-relaxed font-sans">
                  {post.content}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {post.tags.map((tag, idx) => (
                    <span key={idx} className="text-[11px] text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-md">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Actions & Linked Book */}
              <div className="pt-4 border-t border-border/80 space-y-4">
                {relatedBook && (
                  <div className="p-3 rounded-xl bg-muted/50 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 truncate">
                      <BookOpen className="w-4 h-4 text-accent shrink-0" />
                      <span className="truncate">
                        Recommended Read: <strong className="text-foreground">{relatedBook.title}</strong>
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedBook(relatedBook)}
                      className="text-accent font-bold hover:underline shrink-0 text-[11px]"
                    >
                      View Book →
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      userLiked[post.id]
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                        : 'bg-secondary text-secondary-foreground hover:bg-muted'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${userLiked[post.id] ? 'fill-rose-500 text-rose-500' : ''}`} />
                    <span>{likesState[post.id]} Hearts</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {post.quote && (
                      <button
                        onClick={() => handleCopyQuote(post.quote!)}
                        className="p-2 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground text-xs font-medium flex items-center gap-1"
                        title="Copy Quote Text"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Copy</span>
                      </button>
                    )}

                    <button
                      onClick={() => handleShare(post)}
                      className="p-2 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground text-xs font-medium flex items-center gap-1"
                      title="Share Article"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Share</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Book Detail Modal */}
      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
};
