import React, { useState } from 'react';
import { Coffee, Heart, BookOpen, Facebook, ShieldCheck, Sparkles, Send, Users, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

export const About: React.FC = () => {
  const [guestMessage, setGuestMessage] = useState('');
  const [guestName, setGuestMessageName] = useState('');
  const [messagesList, setMessagesList] = useState([
    { name: 'Elena R.', text: 'Book Cafe saved my mental health during a tough burnout season. Rich Dad Poor Dad & Atomic Habits changed how I view my days.', time: '2 days ago' },
    { name: 'Marcus Vance', text: 'Love playing the coffee shop ambient rain sound while reading Maybe You Should Talk to Someone. Feels like a real warm sanctuary!', time: '4 days ago' }
  ]);

  const handlePostNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestMessage) {
      toast.error('Please fill in your name and message.');
      return;
    }
    setMessagesList([
      { name: guestName, text: guestMessage, time: 'Just now' },
      ...messagesList
    ]);
    toast.success('Your note has been posted to our Cafe Reader Board! ☕');
    setGuestMessage('');
    setGuestMessageName('');
  };

  return (
    <div className="min-h-screen paper-texture py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-16">
      {/* Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 text-xs font-semibold">
          <Coffee className="w-3.5 h-3.5 text-accent" /> About Book Cafe
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-foreground">
          Why "Reading is My Therapy"
        </h1>
        <p className="font-script text-accent text-2xl">
          Welcome to our cozy literary cafe.
        </p>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Book Cafe was created out of a simple, profound truth: in a noisy, fast-paced world, sitting down with a good book and a warm cup of coffee is one of the most accessible forms of therapy available to us.
        </p>
      </div>

      {/* Core Values / Pillar Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-card border border-border space-y-3 shadow-xs">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-accent" />
          </div>
          <h3 className="font-serif font-bold text-lg text-foreground">Curation Over Chaos</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            We don't try to list millions of random titles. We curate the top books that have genuinely transformed lives, restored emotional peace, or built financial freedom.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-card border border-border space-y-3 shadow-xs">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 flex items-center justify-center">
            <Heart className="w-5 h-5 text-accent" />
          </div>
          <h3 className="font-serif font-bold text-lg text-foreground">Emotional Well-Being</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Books are quiet companions. Through our Mindset & Therapy blog, we publish gentle quotes and boundary reminders to support your daily mental health.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-card border border-border space-y-3 shadow-xs">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 flex items-center justify-center">
            <Users className="w-5 h-5 text-accent" />
          </div>
          <h3 className="font-serif font-bold text-lg text-foreground">Reader Community</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Our vibrant Facebook community (@Bookcafe04) brings together thousands of book lovers to exchange favorite quotes, reviews, and life lessons.
          </p>
        </div>
      </div>

      {/* Facebook Community Section */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-card to-blue-900/10 border border-blue-200 dark:border-blue-900 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            <Facebook className="w-4 h-4 fill-current" /> Join Our Facebook Page
          </div>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Follow Book Cafe on Facebook (@Bookcafe04)
          </h2>
          <p className="text-xs text-muted-foreground max-w-xl">
            Get daily quote reminders, live book polls, and interactive book discussions right on your Facebook feed.
          </p>
        </div>

        <a
          href="https://www.facebook.com/Bookcafe04/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-colors shrink-0 shadow-sm flex items-center gap-2"
        >
          <Facebook className="w-4 h-4 fill-current" />
          <span>Connect on Facebook</span>
        </a>
      </div>

      {/* Reader Board / Community Notes */}
      <div className="p-8 rounded-3xl bg-card border border-border shadow-md space-y-6">
        <div className="space-y-1">
          <h3 className="font-serif text-2xl font-bold text-foreground flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-accent" /> Cafe Reader Message Board
          </h3>
          <p className="text-xs text-muted-foreground">
            Leave a note for fellow readers or share what book is currently comforting your soul.
          </p>
        </div>

        {/* Note Submission Form */}
        <form onSubmit={handlePostNote} className="space-y-3 bg-muted/40 p-4 rounded-2xl border border-border">
          <input
            type="text"
            value={guestName}
            onChange={(e) => setGuestMessageName(e.target.value)}
            placeholder="Your name or pen name..."
            className="w-full p-2.5 rounded-xl border border-border bg-background text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <textarea
            value={guestMessage}
            onChange={(e) => setGuestMessage(e.target.value)}
            placeholder="Write a warm note or book recommendation..."
            rows={3}
            className="w-full p-2.5 rounded-xl border border-border bg-background text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-accent text-accent-foreground font-semibold text-xs hover:opacity-90 transition-opacity flex items-center gap-1.5 shadow-xs"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Post to Board</span>
          </button>
        </form>

        {/* Displayed Messages */}
        <div className="space-y-3 pt-2">
          {messagesList.map((msg, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-secondary/50 border border-border/60 text-xs space-y-1">
              <div className="flex items-center justify-between font-semibold text-foreground">
                <span>{msg.name}</span>
                <span className="text-[10px] text-muted-foreground font-normal">{msg.time}</span>
              </div>
              <p className="text-muted-foreground italic font-editorial">"{msg.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
