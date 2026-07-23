import React, { useState } from 'react';
import { Mail, Facebook, Coffee, Send, Sparkles, MessageSquare, MapPin, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Book Recommendation Request',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields.');
      return;
    }
    toast.success('Thank you! Your message has been sent to Book Cafe. We will reply over coffee soon. ☕');
    setFormData({ name: '', email: '', topic: 'Book Recommendation Request', message: '' });
  };

  return (
    <div className="min-h-screen paper-texture py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 text-xs font-semibold">
          <Coffee className="w-3.5 h-3.5 text-accent" /> Get in Touch
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-foreground">
          Contact Book Cafe
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Have a book recommendation to submit, a question about our affiliate disclosures, or just want to say hi? We'd love to hear from you over coffee!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form */}
        <div className="lg:col-span-7 p-8 rounded-3xl bg-card border border-border shadow-xl space-y-6">
          <h2 className="font-serif text-2xl font-bold text-foreground flex items-center gap-2">
            <Mail className="w-5 h-5 text-accent" /> Send Us a Note
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Maya Lin"
                required
                className="w-full p-3 rounded-xl border border-border bg-background text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">
                Your Email Address *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. maya@example.com"
                required
                className="w-full p-3 rounded-xl border border-border bg-background text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">
                Topic
              </label>
              <select
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                className="w-full p-3 rounded-xl border border-border bg-background text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-accent font-medium"
              >
                <option value="Book Recommendation Request">Book Recommendation Request</option>
                <option value="Facebook Community Inquiry">Facebook Community Inquiry</option>
                <option value="Affiliate / Legal Inquiry">Affiliate / Legal Inquiry</option>
                <option value="General Hello">General Hello</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">
                Message *
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                placeholder="Share your thoughts or book suggestions..."
                required
                className="w-full p-3 rounded-xl border border-border bg-background text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-2xl bg-accent text-accent-foreground font-bold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-md"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        </div>

        {/* Right Column: Social Links & Info Box */}
        <div className="lg:col-span-5 space-y-6">
          {/* Facebook Box */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-900 to-indigo-950 text-white shadow-xl space-y-4">
            <div className="flex items-center gap-2">
              <Facebook className="w-5 h-5 text-blue-300 fill-current" />
              <h3 className="font-serif font-bold text-lg">Official Facebook Page</h3>
            </div>
            <p className="text-xs text-blue-100/90 leading-relaxed">
              For instant community discussions, quote sharing, and direct messaging, visit our official Facebook page.
            </p>
            <a
              href="https://www.facebook.com/Bookcafe04/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-blue-950 font-bold text-xs shadow-md hover:bg-blue-50 transition-colors"
            >
              <span>Visit @Bookcafe04 on Facebook</span>
            </a>
          </div>

          {/* Quick FAQ Box */}
          <div className="p-6 rounded-3xl bg-card border border-border space-y-4">
            <h3 className="font-serif font-bold text-base text-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" /> Frequently Asked
            </h3>

            <div className="space-y-3 text-xs text-muted-foreground">
              <div>
                <strong className="text-foreground block mb-0.5">Q: Do you sell physical books directly?</strong>
                <span>A: No, Book Cafe is a curation and recommendation platform. All book links take you directly to Amazon for secure purchasing.</span>
              </div>
              <div>
                <strong className="text-foreground block mb-0.5">Q: Can I recommend a book for your shelves?</strong>
                <span>A: Absolutely! Send us a note using the form on this page or leave a comment on our Facebook page.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
