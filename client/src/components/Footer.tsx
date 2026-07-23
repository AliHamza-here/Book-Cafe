import React, { useState } from 'react';
import { Link } from 'wouter';
import { Coffee, BookOpen, Facebook, Heart, Mail, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }
    toast.success('Welcome to the Book Cafe family! ☕ Check your inbox for cozy book recommendations.');
    setEmail('');
  };

  return (
    <footer className="bg-card border-t border-border mt-20 text-card-foreground">
      {/* Top Newsletter CTA Banner */}
      <div className="border-b border-border bg-amber-900/5 dark:bg-amber-950/20 py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Join 15,000+ Literary Seekers
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
            Get Weekly Book Recommendations & Mindset Notes
          </h3>
          <p className="mt-2 text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
            Subscribe to our weekly coffee-table digest. No spam—just warm book spotlights, healing quotes, and fresh recommendations delivered to your inbox.
          </p>

          <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <div className="relative w-full">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your coffee break email..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 whitespace-nowrap shadow-sm"
            >
              <span>Subscribe</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 border border-amber-300/40">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight">Book Cafe</span>
            </div>
            <p className="font-script text-accent text-lg">"Reading is my therapy."</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Book Cafe is a literary curation hub mixing book recommendations, self-healing quotes, and coffee-shop aesthetics. We believe reading is a gentle pathway to self-discovery and emotional peace.
            </p>
            <a
              href="https://www.facebook.com/Bookcafe04/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white font-medium text-xs shadow-sm hover:bg-blue-700 transition-colors"
            >
              <Facebook className="w-4 h-4 fill-current" />
              Follow Facebook Page (@Bookcafe04)
            </a>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4 text-foreground">Explore Book Cafe</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">Home & Featured Picks</Link>
              </li>
              <li>
                <Link href="/books" className="hover:text-foreground transition-colors">Categorized Book Shelves</Link>
              </li>
              <li>
                <Link href="/mindset" className="hover:text-foreground transition-colors">Mindset & Therapy Blog</Link>
              </li>
              <li>
                <Link href="/quiz" className="hover:text-foreground transition-colors">Interactive Book Finder</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">About Our Community</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Shelves */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4 text-foreground">Popular Book Shelves</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/books?category=Self-Help+%26+Healing" className="hover:text-foreground transition-colors">Self-Help & Healing</Link>
              </li>
              <li>
                <Link href="/books?category=Personal+Finance" className="hover:text-foreground transition-colors">Personal Finance & Wealth</Link>
              </li>
              <li>
                <Link href="/books?category=Memoirs+%26+Inspiration" className="hover:text-foreground transition-colors">Memoirs & Life Stories</Link>
              </li>
              <li>
                <Link href="/books?category=Fiction+%26+Soulful+Reads" className="hover:text-foreground transition-colors">Fiction & Soulful Reads</Link>
              </li>
              <li>
                <Link href="/books?category=Must-Read+Classics" className="hover:text-foreground transition-colors">100 Books to Read in a Lifetime</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Amazon Affiliate Disclosure Box */}
          <div className="p-5 rounded-2xl bg-muted/60 border border-border space-y-3">
            <div className="flex items-center gap-2 text-primary font-serif font-semibold text-sm">
              <ShieldCheck className="w-4 h-4 text-accent" />
              <span>Amazon Associates Disclosure</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Book Cafe is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
            </p>
            <Link
              href="/disclosure"
              className="inline-block text-xs font-semibold text-accent hover:underline pt-1"
            >
              Read full Affiliate Policy & Transparency Notice →
            </Link>
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© {new Date().getFullYear()} Book Cafe. All rights reserved. Made with ☕ & 📚 for readers worldwide.</p>
          <div className="flex items-center gap-4">
            <Link href="/disclosure" className="hover:text-foreground transition-colors">Affiliate Policy</Link>
            <span>•</span>
            <a href="https://www.facebook.com/Bookcafe04/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Facebook Community</a>
            <span>•</span>
            <Link href="/contact" className="hover:text-foreground transition-colors">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
