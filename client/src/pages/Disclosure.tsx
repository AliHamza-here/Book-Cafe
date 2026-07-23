import React from 'react';
import { ShieldCheck, Coffee, Heart, CheckCircle2, FileText, Info } from 'lucide-react';

export const Disclosure: React.FC = () => {
  return (
    <div className="min-h-screen paper-texture py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-accent" /> Transparency & Policy
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-foreground">
          Amazon Affiliate Disclosure
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Book Cafe operates with complete honesty and transparency. Please read our official affiliate disclosure below.
        </p>
      </div>

      {/* Main Document Box */}
      <div className="p-8 sm:p-12 rounded-3xl bg-card border border-border shadow-xl space-y-8 text-foreground/90 text-sm leading-relaxed">
        {/* Amazon Official Statement Box */}
        <div className="p-6 rounded-2xl bg-amber-900/5 dark:bg-amber-950/20 border-l-4 border-accent space-y-2">
          <h2 className="font-serif font-bold text-base text-foreground flex items-center gap-2">
            <Info className="w-4 h-4 text-accent" /> Amazon Associates Statement
          </h2>
          <p className="font-serif italic font-semibold text-foreground/90 text-base">
            "Book Cafe is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and affiliated sites."
          </p>
        </div>

        {/* Section 1: How Affiliate Links Work */}
        <div className="space-y-3">
          <h3 className="font-serif text-xl font-bold text-foreground flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-accent" /> 1. How Affiliate Links Work for You
          </h3>
          <p>
            When you click on a book link or "Buy on Amazon" button on Book Cafe and subsequently purchase a product on Amazon.com, we may earn a small referral commission directly from Amazon.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
            <li><strong>Zero Extra Cost to You:</strong> The price you pay for any book or item remains 100% identical whether you use our link or navigate directly to Amazon.</li>
            <li><strong>No Bias:</strong> We only recommend books that we believe provide genuine value, healing, and life wisdom. We are never paid by publishers to write fake positive reviews.</li>
            <li><strong>Sustaining Our Content:</strong> Commissions help cover our server hosting, ambient sound maintenance, and editorial curation costs so Book Cafe remains free for all readers.</li>
          </ul>
        </div>

        {/* Section 2: FTC Guidelines Compliance */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h3 className="font-serif text-xl font-bold text-foreground flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-accent" /> 2. Federal Trade Commission (FTC) Guidelines
          </h3>
          <p>
            In accordance with the FTC guidelines regarding the use of endorsements and testimonials in advertising, please assume that any link pointing to Amazon or third-party products on Book Cafe is an affiliate link.
          </p>
        </div>

        {/* Section 3: Editorial Independence */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h3 className="font-serif text-xl font-bold text-foreground flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-accent" /> 3. Editorial Independence
          </h3>
          <p>
            Our opinion is never for sale. The books featured on our shelves are chosen strictly based on reader acclaim, literary quality, and personal growth impact.
          </p>
        </div>

        {/* Section 4: Contact Regarding Disclosures */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h3 className="font-serif text-xl font-bold text-foreground flex items-center gap-2">
            <Coffee className="w-5 h-5 text-accent" /> 4. Questions or Concerns?
          </h3>
          <p>
            If you have any questions regarding our affiliate relationships, feel free to reach out via our contact page or connect with us on our Facebook page at <a href="https://www.facebook.com/Bookcafe04/" target="_blank" rel="noopener noreferrer" className="text-accent underline font-semibold">@Bookcafe04</a>.
          </p>
        </div>
      </div>
    </div>
  );
};
