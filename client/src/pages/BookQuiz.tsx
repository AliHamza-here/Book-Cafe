import React, { useState } from 'react';
import { BOOKS, Book } from '../data/books';
import { BookModal } from '../components/BookModal';
import { Sparkles, Coffee, Heart, Clock, ArrowRight, RotateCcw, ExternalLink, Star, CheckCircle } from 'lucide-react';

export const BookQuiz: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({
    mood: '',
    coffee: '',
    desire: '',
    time: ''
  });
  const [recommendedBook, setRecommendedBook] = useState<Book | null>(null);
  const [selectedModalBook, setSelectedModalBook] = useState<Book | null>(null);

  const steps = [
    {
      step: 1,
      question: "How are you feeling mentally right now?",
      subtitle: "Be honest—your reading journey starts where you are.",
      field: 'mood',
      options: [
        { label: "Exhausted, anxious, or needing self-healing", category: 'Self-Help & Healing', moodTag: 'Seeking Inner Peace' },
        { label: "Stuck in a rut, wanting a major mindset reset", category: 'Personal Growth', moodTag: 'Mindset Reset' },
        { label: "Focused on wealth, building assets, and financial freedom", category: 'Personal Finance', moodTag: 'Building Wealth' },
        { label: "Craving a gentle, heartwarming escape from reality", category: 'Fiction & Soulful Reads', moodTag: 'Cozy Escape' }
      ]
    },
    {
      step: 2,
      question: "What is your go-to reading beverage?",
      subtitle: "The right drink elevates the reading therapy experience.",
      field: 'coffee',
      options: [
        { label: "Warm Cinnamon Oat Milk Latte ☕", drink: "Cinnamon Latte" },
        { label: "Dark Roast Black Coffee or Pour-Over ☕", drink: "Dark Roast" },
        { label: "Matcha Green Tea or Herbal Chamomile 🍵", drink: "Herbal Tea" },
        { label: "Rich Hot Chocolate with Marshmallows 🍫", drink: "Hot Chocolate" }
      ]
    },
    {
      step: 3,
      question: "What kind of breakthrough do you need most right now?",
      subtitle: "Choose the inner shift you desire.",
      field: 'desire',
      options: [
        { label: "Learning to let go of control and overcome people-pleasing", bookId: 'the-courage-to-be-disliked' },
        { label: "Building unstoppable 1% daily habits that actually stick", bookId: 'atomic-habits' },
        { label: "Understanding how money actually works so I can build freedom", bookId: 'rich-dad-poor-dad' },
        { label: "Finding profound hope, resilience, and purpose in tough times", bookId: 'gifted-hands' }
      ]
    },
    {
      step: 4,
      question: "How much time do you want to spend reading each day?",
      subtitle: "We will match a book that fits your current lifestyle.",
      field: 'time',
      options: [
        { label: "15 minutes during coffee breaks (Quick & Impactful)", value: 'short' },
        { label: "30-45 minutes before sleep or on weekends (Balanced)", value: 'medium' },
        { label: "Deep dive read to lose myself for hours (Immersive)", value: 'long' }
      ]
    }
  ];

  const handleSelectOption = (field: string, optionValue: string, specificBookId?: string) => {
    const updated = { ...answers, [field]: optionValue };
    setAnswers(updated);

    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate best recommendation
      calculateResult(updated, specificBookId);
    }
  };

  const calculateResult = (finalAnswers: typeof answers, specificBookId?: string) => {
    if (specificBookId) {
      const match = BOOKS.find((b) => b.id === specificBookId);
      if (match) {
        setRecommendedBook(match);
        return;
      }
    }

    // Secondary matching logic based on mood or category
    if (finalAnswers.mood.includes('Self-Help') || finalAnswers.mood.includes('Exhausted')) {
      setRecommendedBook(BOOKS.find((b) => b.id === 'maybe-you-should-talk-to-someone') || BOOKS[0]);
    } else if (finalAnswers.mood.includes('Finance') || finalAnswers.mood.includes('wealth')) {
      setRecommendedBook(BOOKS.find((b) => b.id === 'psychology-of-money') || BOOKS[1]);
    } else if (finalAnswers.mood.includes('Fiction') || finalAnswers.mood.includes('escape')) {
      setRecommendedBook(BOOKS.find((b) => b.id === 'the-alchemist') || BOOKS[4]);
    } else {
      setRecommendedBook(BOOKS.find((b) => b.id === 'atomic-habits') || BOOKS[3]);
    }
  };

  const handleRestart = () => {
    setCurrentStep(1);
    setAnswers({ mood: '', coffee: '', desire: '', time: '' });
    setRecommendedBook(null);
  };

  return (
    <div className="min-h-screen paper-texture py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-accent" /> Personalized Reading Assistant
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-foreground">
          Find Your Next Book Therapy Read
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
          Answer 4 quick questions about your current mood, coffee preference, and reading goals to discover your ideal literary match.
        </p>
      </div>

      {!recommendedBook ? (
        /* Quiz Steps Container */
        <div className="p-8 sm:p-12 rounded-3xl bg-card border border-border shadow-xl space-y-8">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground font-semibold">
              <span>Step {currentStep} of 4</span>
              <span>{Math.round((currentStep / 4) * 100)}% Completed</span>
            </div>
            <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-300"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              />
            </div>
          </div>

          {/* Current Step Question */}
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
              {steps[currentStep - 1].question}
            </h2>
            <p className="text-sm text-muted-foreground">
              {steps[currentStep - 1].subtitle}
            </p>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 gap-3">
            {steps[currentStep - 1].options.map((opt, i) => (
              <button
                key={i}
                onClick={() =>
                  handleSelectOption(
                    steps[currentStep - 1].field,
                    opt.label,
                    'bookId' in opt ? opt.bookId : undefined
                  )
                }
                className="p-4 rounded-2xl bg-secondary/60 hover:bg-secondary border border-border/80 hover:border-accent text-foreground text-left text-sm font-medium transition-all flex items-center justify-between group shadow-2xs hover:scale-[1.01]"
              >
                <span>{opt.label}</span>
                <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>

          {currentStep > 1 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="text-xs text-muted-foreground hover:text-foreground font-medium underline pt-2"
            >
              ← Back to previous question
            </button>
          )}
        </div>
      ) : (
        /* Recommendation Result View */
        <div className="p-8 sm:p-12 rounded-3xl bg-card border border-border shadow-2xl space-y-8 animate-in fade-in zoom-in-95 duration-300">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 text-xs font-bold">
              <Sparkles className="w-4 h-4 text-accent" /> 98% Match Recommended for You
            </div>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Your Literary Therapy Match
            </h2>
            <p className="text-xs text-muted-foreground">
              Based on your mood, coffee preference, and reading goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-muted/30 p-6 rounded-2xl border border-border">
            <div className="md:col-span-4 flex justify-center">
              <img
                src={recommendedBook.coverUrl}
                alt={recommendedBook.title}
                className="w-44 h-60 object-cover rounded-xl shadow-lg border border-border"
              />
            </div>

            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent text-accent-foreground">
                  {recommendedBook.category}
                </span>
                <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {recommendedBook.rating}
                </div>
              </div>

              <h3 className="font-serif text-2xl font-bold text-foreground">
                {recommendedBook.title}
              </h3>
              <p className="text-xs text-muted-foreground font-sans">
                by {recommendedBook.author} • {recommendedBook.readingTime}
              </p>

              <p className="text-xs font-script text-accent text-lg">
                "{recommendedBook.tagline}"
              </p>

              <p className="text-xs text-foreground/80 leading-relaxed">
                {recommendedBook.summary}
              </p>

              <div className="p-3 rounded-xl bg-amber-900/5 dark:bg-amber-950/20 border border-amber-300/30 text-xs flex items-center gap-2">
                <Coffee className="w-4 h-4 text-accent shrink-0" />
                <span>Recommended Coffee Pairing: <strong className="text-foreground">{recommendedBook.coffeePairing}</strong></span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <a
                  href={recommendedBook.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-accent text-accent-foreground font-bold text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Buy on Amazon</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => setSelectedModalBook(recommendedBook)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold text-xs hover:bg-muted transition-colors"
                >
                  View Full Takeaways
                </button>
              </div>
            </div>
          </div>

          <div className="text-center pt-4 border-t border-border">
            <button
              onClick={handleRestart}
              className="px-6 py-2.5 rounded-xl bg-card border border-border text-foreground text-xs font-semibold hover:bg-muted transition-colors inline-flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Quiz</span>
            </button>
          </div>
        </div>
      )}

      {/* Book Detail Modal */}
      <BookModal book={selectedModalBook} onClose={() => setSelectedModalBook(null)} />
    </div>
  );
};
