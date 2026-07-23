export interface MindsetPost {
  id: string;
  type: 'quote' | 'article' | 'reflection';
  title: string;
  quote?: string;
  authorOrSource?: string;
  content: string;
  category: 'Inner Peace' | 'Mindset Shift' | 'Self-Care & Boundaries' | 'Reading as Therapy' | 'Coffee & Wisdom';
  date: string;
  readTime: string;
  likes: number;
  tags: string[];
  imageUrl?: string;
  relatedBookId?: string;
}

export const MINDSET_POSTS: MindsetPost[] = [
  {
    id: 'meant-for-you',
    type: 'quote',
    title: 'What is Meant for You Will Always Find Its Way',
    quote: 'What is meant for you will always find its way. Stop forcing closed doors and trust the timing of your life.',
    authorOrSource: 'Book Cafe Mindset',
    content: 'How many times have you stressed over something that slipped through your fingers, only to realize months later that losing it was the best thing that ever happened to you? When you stop clinging to outcomes and trust that what belongs in your story will stay, peace returns immediately. Take a deep breath, sip your coffee, and let go of the strain.',
    category: 'Inner Peace',
    date: 'July 22, 2026',
    readTime: '1 min read',
    likes: 842,
    tags: ['Trust The Journey', 'Inner Peace', 'Letting Go', 'Reading Is Therapy'],
    imageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80',
    relatedBookId: 'the-alchemist'
  },
  {
    id: 'stop-controlling-others',
    type: 'reflection',
    title: 'Stop Wasting Your Energy Trying to Control Others',
    quote: 'You will waste half your life trying to fix, manage, or change people who have no interest in changing.',
    authorOrSource: 'Book Cafe Reflection',
    content: 'One of the most exhausting habits in adult life is trying to manage how other people react, think, or behave. Your peace begins the moment you realize: their choices are their responsibility, and your peace is yours. The only thing in your sphere of influence is your own reaction, your boundaries, and where you choose to pour your heart.',
    category: 'Self-Care & Boundaries',
    date: 'July 18, 2026',
    readTime: '2 min read',
    likes: 1290,
    tags: ['Boundaries', 'Emotional Freedom', 'Self-Care'],
    imageUrl: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
    relatedBookId: 'the-courage-to-be-disliked'
  },
  {
    id: 'reading-15-pages-a-day',
    type: 'article',
    title: 'How Reading 15 Pages a Day Rewires Your Mental Health',
    quote: 'Fifteen pages a day equals 20 books a year. But more importantly, it equals 15 minutes of quiet mental sanctuary.',
    authorOrSource: 'Literary Wellness Column',
    content: 'In a world dominated by rapid notifications and endless dopamine scrolling, sitting down with a physical book for 15 minutes acts like a warm massage for an overstimulated brain. Studies show that just 6 minutes of silent reading reduces stress levels by up to 68%—more than listening to music or taking a walk. It shifts your nervous system from fight-or-flight to restful contemplation.',
    category: 'Reading as Therapy',
    date: 'July 14, 2026',
    readTime: '3 min read',
    likes: 2150,
    tags: ['Habits', 'Mental Health', 'Slow Living', 'Books & Coffee'],
    imageUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80',
    relatedBookId: 'four-thousand-weeks'
  },
  {
    id: 'be-patient-with-unfolding',
    type: 'quote',
    title: 'Be Patient With the Unfolding of Your Life',
    quote: 'You do not need to have everything figured out today. Be patient with your unfolding self.',
    authorOrSource: 'Book Cafe Therapy Notes',
    content: 'Growth is quiet and mostly invisible while it is happening. Trees do not bloom overnight, and neither do human souls. Give yourself grace for being in the middle of your story, rather than demanding the ending right away.',
    category: 'Inner Peace',
    date: 'July 10, 2026',
    readTime: '1 min read',
    likes: 930,
    tags: ['Patience', 'Self-Compassion', 'Mindfulness'],
    imageUrl: 'https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&w=800&q=80',
    relatedBookId: 'maybe-you-should-talk-to-someone'
  },
  {
    id: 'coffee-and-comfort-books',
    type: 'article',
    title: '5 Books That Feel Like a Warm Blanket on a Rainy Sunday',
    quote: 'Some books don’t just teach you; they hold your hand and remind you that everything will be okay.',
    authorOrSource: 'Book Cafe Cozy Corner',
    content: 'When life feels heavy, we don’t always want complex thrillers or dense textbooks. We need books that feel like entering a cozy coffee shop on a rainy afternoon. Here are our top 5 comfort reads that wrap around your soul like a warm blanket.',
    category: 'Coffee & Wisdom',
    date: 'July 05, 2026',
    readTime: '4 min read',
    likes: 1680,
    tags: ['Comfort Reads', 'Cozy Aesthetic', 'Sunday Vibe'],
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    relatedBookId: 'the-boy-the-mole-the-fox-and-the-horse'
  },
  {
    id: 'small-steps-compound',
    type: 'reflection',
    title: 'The Quiet Power of Showing Up for Yourself Daily',
    quote: 'Consistency is not about perfection. It is about refusing to abandon yourself.',
    authorOrSource: 'Book Cafe Growth Notes',
    content: 'We often glorify giant leaps and dramatic turnarounds. But the real magic of personal growth happens in quiet, unglamorous moments: choosing to read one chapter instead of watching one more video, choosing to go to bed 30 minutes earlier, choosing to speak gently to yourself when you mess up.',
    category: 'Mindset Shift',
    date: 'June 28, 2026',
    readTime: '2 min read',
    likes: 1420,
    tags: ['Consistency', 'Atomic Habits', 'Self-Love'],
    imageUrl: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
    relatedBookId: 'atomic-habits'
  }
];
