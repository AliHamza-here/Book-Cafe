export interface Book {
  id: string;
  title: string;
  author: string;
  category: 'Self-Help & Healing' | 'Personal Growth' | 'Personal Finance' | 'Memoirs & Inspiration' | 'Fiction & Soulful Reads' | 'Must-Read Classics';
  coverUrl: string;
  rating: number;
  reviewsCount: number;
  pages: number;
  readingTime: string;
  coffeePairing: string;
  tagline: string;
  summary: string;
  keyTakeaways: string[];
  favoriteQuote: string;
  amazonUrl: string;
  badge?: string;
  featured?: boolean;
  spotlight?: boolean;
  moods: string[];
}

export const CATEGORIES = [
  'All Shelves',
  'Self-Help & Healing',
  'Personal Growth',
  'Personal Finance',
  'Memoirs & Inspiration',
  'Fiction & Soulful Reads',
  'Must-Read Classics'
] as const;

export const MOODS = [
  'All Moods',
  'Seeking Inner Peace',
  'Overcoming Adversity',
  'Building Wealth',
  'Deep Reflection',
  'Mindset Reset',
  'Cozy Escape'
] as const;

export const BOOKS: Book[] = [
  {
    id: 'maybe-you-should-talk-to-someone',
    title: 'Maybe You Should Talk to Someone',
    author: 'Lori Gottlieb',
    category: 'Self-Help & Healing',
    coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 1240,
    pages: 432,
    readingTime: '6.5 hrs',
    coffeePairing: 'Warm Cinnamon Oat Milk Latte',
    tagline: 'A therapist, HER therapist, and our collective human vulnerability.',
    summary: 'A candid, funny, and deeply empathetic journey into therapy from both sides of the couch. Lori Gottlieb takes us inside the lives of four patients while navigating her own sudden personal heartbreak with her therapist Wendell.',
    keyTakeaways: [
      'We are all more human than otherwise: everyone struggles with loneliness, grief, and fear of change.',
      'Peace requires accepting the painful truths we try so hard to rationalize away.',
      'Self-compassion is the first real step toward emotional transformation.',
      'Therapy is not about fixing people; it is about helping them see their own freedom.'
    ],
    favoriteQuote: 'We cannot change the cards we are dealt, just how we play the hand. Freedom means taking responsibility for our life choices.',
    amazonUrl: 'https://www.amazon.com/dp/0358299230?tag=bookcafe04-20',
    badge: 'Editor Spotlight',
    featured: true,
    spotlight: true,
    moods: ['Seeking Inner Peace', 'Deep Reflection']
  },
  {
    id: 'rich-dad-poor-dad',
    title: 'Rich Dad Poor Dad',
    author: 'Robert T. Kiyosaki',
    category: 'Personal Finance',
    coverUrl: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 3410,
    pages: 336,
    readingTime: '5 hrs',
    coffeePairing: 'Dark Roast Pour-Over Espresso',
    tagline: 'What the rich teach their kids about money that the poor and middle class do not!',
    summary: 'The world’s #1 personal finance book of all time. Kiyosaki shares his childhood growing up with two father figures—his real father (Poor Dad) and his best friend’s father (Rich Dad)—and how their opposing views shaped his philosophy on financial independence.',
    keyTakeaways: [
      'Assets put money IN your pocket; liabilities take money OUT of your pocket.',
      'The poor and middle class work for money; the rich have money work for them.',
      'Financial literacy is the single greatest asset you can build.',
      'Work to learn skills (sales, investing, management), not just for a paycheck.'
    ],
    favoriteQuote: 'In the real world, the smartest people are those who make mistakes and learn. In school, the smartest people don’t make mistakes.',
    amazonUrl: 'https://www.amazon.com/dp/1612680194?tag=bookcafe04-20',
    badge: '100 Books Essential',
    featured: true,
    spotlight: false,
    moods: ['Building Wealth', 'Mindset Reset']
  },
  {
    id: 'gifted-hands',
    title: 'Gifted Hands',
    author: 'Ben Carson, M.D.',
    category: 'Memoirs & Inspiration',
    coverUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 890,
    pages: 224,
    readingTime: '4 hrs',
    coffeePairing: 'Classic Americano with Honey',
    tagline: 'From an inner-city kid with failing grades to a world-renowned neurosurgeon.',
    summary: 'An inspiring autobiography chronicling Ben Carson’s transition from a struggling, inner-city student in Detroit to director of pediatric neurosurgery at Johns Hopkins Hospital. A story of faith, perseverance, and the transformative power of reading.',
    keyTakeaways: [
      'Reading opens doors that poverty and circumstance try to lock.',
      'Your mind is a muscle—feed it wisdom, discipline, and high standards.',
      'God gives every individual talents; perseverance unlocks their full potential.',
      'Never allow someone else’s low expectations to define your boundaries.'
    ],
    favoriteQuote: 'Through reading, I discovered that I could travel anywhere, be anybody, and understand anything.',
    amazonUrl: 'https://www.amazon.com/dp/0310214696?tag=bookcafe04-20',
    badge: 'Community Favorite',
    featured: true,
    spotlight: false,
    moods: ['Overcoming Adversity', 'Deep Reflection']
  },
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Personal Growth',
    coverUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 4890,
    pages: 320,
    readingTime: '5 hrs',
    coffeePairing: 'Hazelnut Cold Brew with Sea Salt Cream',
    tagline: 'Tiny Changes, Remarkable Results.',
    summary: 'An extremely practical guide on how small 1% daily improvements compound over time into massive personal breakthroughs. Clear breaks down habit formation into 4 simple laws: Make it Obvious, Attractive, Easy, and Satisfying.',
    keyTakeaways: [
      'You do not rise to the level of your goals; you fall to the level of your systems.',
      'Focus on who you wish to become (identity-based habits) rather than what you want to achieve.',
      'Small habits don’t add up; they compound over time like financial interest.',
      'Environment design is often far more powerful than willpower alone.'
    ],
    favoriteQuote: 'Every action you take is a vote for the type of person you wish to become.',
    amazonUrl: 'https://www.amazon.com/dp/0735211299?tag=bookcafe04-20',
    badge: 'Bestseller',
    featured: true,
    spotlight: false,
    moods: ['Mindset Reset', 'Building Wealth']
  },
  {
    id: 'the-alchemist',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Fiction & Soulful Reads',
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 5120,
    pages: 208,
    readingTime: '3.5 hrs',
    coffeePairing: 'Cardamom & Spice Turkish Coffee',
    tagline: 'A magical fable about following your dream and trusting the universe.',
    summary: 'The beloved story of Santiago, an Andalusian shepherd boy who yearns to travel in search of worldly treasure. His journey teaches us the essential wisdom of listening to our hearts, recognizing omens, and pursuing our Personal Legend.',
    keyTakeaways: [
      'When you want something, all the universe conspires in helping you to achieve it.',
      'Fear of suffering is worse than the suffering itself.',
      'The secret of life is to fall seven times and get up eight.',
      'Your treasure is found where your heart truly belongs.'
    ],
    favoriteQuote: 'It’s the possibility of having a dream come true that makes life interesting.',
    amazonUrl: 'https://www.amazon.com/dp/0062315005?tag=bookcafe04-20',
    badge: 'Global Masterpiece',
    featured: true,
    spotlight: false,
    moods: ['Seeking Inner Peace', 'Cozy Escape']
  },
  {
    id: 'the-courage-to-be-disliked',
    title: 'The Courage to Be Disliked',
    author: 'Ichiro Kishimi & Fumitake Koga',
    category: 'Self-Help & Healing',
    coverUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 1820,
    pages: 288,
    readingTime: '4.5 hrs',
    coffeePairing: 'Matcha Green Tea Latte with Almond Milk',
    tagline: 'Unlock the power within yourself to achieve true happiness and freedom.',
    summary: 'Using Adlerian psychology and a dialogue format between a philosopher and a young seeker, this book shows how to free yourself from past trauma, peer approval, and societal expectations.',
    keyTakeaways: [
      'All interpersonal relationship problems stem from intruding on other people’s tasks.',
      'Happiness is having a feeling of contribution to others.',
      'Past experiences do not determine your future—your present choices do.',
      'Freedom is being disliked by people who do not align with your true self.'
    ],
    favoriteQuote: 'Do not live to satisfy the expectations of others. You are the author of your own story.',
    amazonUrl: 'https://www.amazon.com/dp/1501197274?tag=bookcafe04-20',
    badge: 'Therapy Pick',
    featured: false,
    spotlight: false,
    moods: ['Seeking Inner Peace', 'Mindset Reset']
  },
  {
    id: 'the-boy-the-mole-the-fox-and-the-horse',
    title: 'The Boy, the Mole, the Fox and the Horse',
    author: 'Charlie Mackesy',
    category: 'Fiction & Soulful Reads',
    coverUrl: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    reviewsCount: 6200,
    pages: 128,
    readingTime: '1.5 hrs',
    coffeePairing: 'Creamy Hot Chocolate with Marshmallows',
    tagline: 'A heartwarming journey of friendship, kindness, and gentle courage.',
    summary: 'An illustrated fable offering life lessons through four unlikely friends who explore the wilderness together. Full of comforting truths about love, self-compassion, and asking for help.',
    keyTakeaways: [
      'Asking for help isn’t giving up; it’s refusing to give up.',
      'Kindness is the quietest and greatest strength in the world.',
      'Tears fall for a reason, and they are your strength, not weakness.'
    ],
    favoriteQuote: '“What is the bravest thing you’ve ever said?” asked the boy. “Help,” said the horse.',
    amazonUrl: 'https://www.amazon.com/dp/0062976583?tag=bookcafe04-20',
    badge: 'Cozy Therapy',
    featured: false,
    spotlight: false,
    moods: ['Cozy Escape', 'Seeking Inner Peace']
  },
  {
    id: 'psychology-of-money',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'Personal Finance',
    coverUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 2950,
    pages: 256,
    readingTime: '4 hrs',
    coffeePairing: 'Ethiopian Single Origin Drip Coffee',
    tagline: 'Timeless lessons on wealth, greed, and happiness.',
    summary: 'Doing well with money isn’t necessarily about what you know. It’s about how you behave. Morgan Housel shares 19 short stories exploring the strange ways people think about money and teaching you how to make better sense of financial decisions.',
    keyTakeaways: [
      'Wealth is what you don’t see: unused options, flexibility, and freedom.',
      'Spending money to show people how much money you have is the fastest way to have less money.',
      'Highest form of wealth is the ability to wake up every morning and say, "I can do whatever I want today."',
      'Reasonable beats rational in long-term financial planning.'
    ],
    favoriteQuote: 'The ultimate goal of money is to buy back your time.',
    amazonUrl: 'https://www.amazon.com/dp/0857197681?tag=bookcafe04-20',
    badge: 'Must Read',
    featured: false,
    spotlight: false,
    moods: ['Building Wealth', 'Deep Reflection']
  },
  {
    id: 'four-thousand-weeks',
    title: 'Four Thousand Weeks: Time Management for Mortals',
    author: 'Oliver Burkeman',
    category: 'Self-Help & Healing',
    coverUrl: 'https://images.unsplash.com/photo-1509021436472-0030240d4a97?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 1430,
    pages: 288,
    readingTime: '4.5 hrs',
    coffeePairing: 'Warm Chamomile Honey Tea',
    tagline: 'Embrace your finitude and stop trying to optimize every single minute.',
    summary: 'Assuming you live to be eighty, you have about four thousand weeks on Earth. Oliver Burkeman delivers an uplifting, philosophical counter-guide to productivity hustle culture, urging us to choose what to neglect and savor the present.',
    keyTakeaways: [
      'You will never conquer your inbox or to-do list; accept your limits.',
      'Choose what to fail at so you can excel at what truly matters.',
      'The present moment is not a stepping stone to a better future—it is your life.'
    ],
    favoriteQuote: 'The efficiency trap forces you to hurry through the present to get to a future that never arrives.',
    amazonUrl: 'https://www.amazon.com/dp/0374158491?tag=bookcafe04-20',
    badge: 'Mindset Relief',
    featured: false,
    spotlight: false,
    moods: ['Seeking Inner Peace', 'Mindset Reset']
  },
  {
    id: 'healing-is-the-new-high',
    title: 'Healing Is the New High',
    author: 'Vex King',
    category: 'Self-Help & Healing',
    coverUrl: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 1120,
    pages: 304,
    readingTime: '4.5 hrs',
    coffeePairing: 'Golden Turmeric Vanilla Milk',
    tagline: 'Guide to overcoming emotional turmoil and releasing inner pain.',
    summary: 'Vex King shares accessible, body-based techniques and spiritual wisdom to release trauma, elevate your vibration, and cultivate lasting inner emotional peace.',
    keyTakeaways: [
      'Unprocessed emotion lives in the body; healing requires mind and body harmony.',
      'Self-love is an action, not a temporary mood.',
      'Boundaries are how you teach people how to treat you without losing yourself.'
    ],
    favoriteQuote: 'True healing happens when you stop running from yourself and start welcoming your wholeness.',
    amazonUrl: 'https://www.amazon.com/dp/1788174780?tag=bookcafe04-20',
    badge: 'Healing Guide',
    featured: false,
    spotlight: false,
    moods: ['Seeking Inner Peace', 'Overcoming Adversity']
  },
  {
    id: 'educated',
    title: 'Educated: A Memoir',
    author: 'Tara Westover',
    category: 'Memoirs & Inspiration',
    coverUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 4200,
    pages: 352,
    readingTime: '5.5 hrs',
    coffeePairing: 'Strong French Press Espresso',
    tagline: 'A young woman leaves her survivalist family and discovers the power of education.',
    summary: 'Tara Westover was seventeen when she first set foot in a classroom. Born to survivalists in the mountains of Idaho, her memoir is an astonishing tale of self-invention, family ties, and the cost of finding one’s own voice.',
    keyTakeaways: [
      'Education is not just acquiring knowledge; it is building a mind of your own.',
      'Love for family should never require self-destruction.',
      'You can honor where you came from while choosing a completely different destination.'
    ],
    favoriteQuote: 'You can love someone and still choose to say goodbye to them. You can miss someone every day, and still be glad they are no longer in your life.',
    amazonUrl: 'https://www.amazon.com/dp/0399590501?tag=bookcafe04-20',
    badge: 'Memoir Classic',
    featured: false,
    spotlight: false,
    moods: ['Overcoming Adversity', 'Deep Reflection']
  },
  {
    id: 'man-search-for-meaning',
    title: 'Man’s Search for Meaning',
    author: 'Viktor E. Frankl',
    category: 'Must-Read Classics',
    coverUrl: 'https://images.unsplash.com/photo-1473186578172-c141e3448de2?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 3890,
    pages: 165,
    readingTime: '3 hrs',
    coffeePairing: 'Dark Roast Black Coffee',
    tagline: 'The classic tribute to hope from the Holocaust survivor and psychiatrist.',
    summary: 'Psychiatrist Viktor Frankl’s memoir of his time in Nazi concentration camps. He describes logotherapy, arguing that man’s primary drive is not pleasure, but the pursuit of what he finds meaningful.',
    keyTakeaways: [
      'Those who have a "why" to live can bear almost any "how."',
      'Between stimulus and response there is a space. In that space lies our freedom to choose.',
      'Happiness cannot be pursued; it must ensue as an unintended side-effect of devotion to a cause.'
    ],
    favoriteQuote: 'Everything can be taken from a man but one thing: the last of the human freedoms—to choose one’s attitude in any given set of circumstances.',
    amazonUrl: 'https://www.amazon.com/dp/080701429X?tag=bookcafe04-20',
    badge: 'Timeless Wisdom',
    featured: false,
    spotlight: false,
    moods: ['Overcoming Adversity', 'Deep Reflection']
  }
];
