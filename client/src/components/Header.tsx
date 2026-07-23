import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Coffee, BookOpen, Compass, Heart, Sparkles, Facebook, Menu, X, Sun, Moon, Info, HelpCircle } from 'lucide-react';

export const Header: React.FC = () => {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    return document.documentElement.classList.contains('dark');
  });

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  };

  const navItems = [
    { href: '/', label: 'Home', icon: BookOpen },
    { href: '/books', label: 'Book Shelves', icon: Compass },
    { href: '/mindset', label: 'Mindset & Quotes', icon: Heart },
    { href: '/quiz', label: 'Book Finder', icon: Sparkles },
    { href: '/about', label: 'About Us', icon: Info },
    { href: '/disclosure', label: 'Affiliate Disclosure', icon: HelpCircle },
    { href: '/contact', label: 'Contact', icon: Coffee },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/90 backdrop-blur-md transition-colors">
      {/* Top Warm Announcement Bar */}
      <div className="bg-primary text-primary-foreground text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
        <span>"Reading is my therapy." — Welcome to your cozy literary sanctuary.</span>
        <a
          href="https://www.facebook.com/Bookcafe04/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-amber-200 ml-1 inline-flex items-center gap-1 font-semibold"
        >
          <Facebook className="w-3 h-3" /> Join our Facebook Community
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 border border-amber-300/40 shadow-sm transition-transform group-hover:scale-105">
              <Coffee className="w-5 h-5 absolute transform -translate-y-1 -translate-x-1" />
              <BookOpen className="w-4 h-4 text-accent absolute transform translate-y-1.5 translate-x-1.5" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                Book Cafe
              </span>
              <span className="block font-script text-accent text-sm -mt-1 font-semibold">
                Reading is my therapy.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-secondary text-secondary-foreground font-semibold shadow-xs'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-accent' : ''}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons: FB link, Theme toggle, Mobile button */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://www.facebook.com/Bookcafe04/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-900 hover:bg-blue-100 transition-colors"
              title="Visit Book Cafe on Facebook"
            >
              <Facebook className="w-3.5 h-3.5 fill-current" />
              <span>Facebook</span>
            </a>

            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-border bg-card text-card-foreground hover:bg-muted transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl border border-border bg-card text-card-foreground lg:hidden hover:bg-muted transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-2 duration-200">
          {navItems.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-secondary text-secondary-foreground font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-accent' : ''}`} />
                {item.label}
              </Link>
            );
          })}

          <div className="pt-4 border-t border-border mt-3 flex flex-col gap-2">
            <a
              href="https://www.facebook.com/Bookcafe04/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 text-white font-medium text-sm shadow-sm"
            >
              <Facebook className="w-4 h-4 fill-current" />
              Follow Book Cafe on Facebook
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
