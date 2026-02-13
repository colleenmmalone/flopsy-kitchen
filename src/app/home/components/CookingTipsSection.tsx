'use client';

import { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface Tip {
  id: number;
  title: string;
  date: string;
  category: string;
  excerpt?: string;
  image?: string;
}

const featuredTip: Tip = {
  id: 1,
  title: "The Secret to Perfectly Fluffy Pancakes Every Time",
  date: "February 10, 2026",
  category: "Technique",
  excerpt: "After making thousands of pancakes, I've discovered the one trick that guarantees fluffy, golden perfection. Hint: It's not what you think!",
  image: "https://images.unsplash.com/photo-1628815756608-c8ac0cacf20b"
};

const quickTips: Tip[] = [
{
  id: 2,
  title: "Why Your Vegetables Are Soggy (And How to Fix It)",
  date: "February 8, 2026",
  category: "Quick Tip"
},
{
  id: 3,
  title: "The 5-Minute Prep That Saves 30 Minutes of Cooking",
  date: "February 5, 2026",
  category: "Time Saver"
},
{
  id: 4,
  title: "Storing Fresh Herbs: The Method That Actually Works",
  date: "February 1, 2026",
  category: "Storage"
}];


export default function CookingTipsSection() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <section id="tips" className="py-24 px-6 md:px-12 bg-neutral-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Featured Tip */}
        <div className="opacity-100">
          <div className="flex justify-between items-end mb-10 border-b border-neutral-200 pb-4">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Featured Tip
            </h2>
            <Link
              href="#tips"
              className="text-xs font-bold border border-neutral-300 rounded-full px-4 py-2 hover:bg-foreground hover:text-background hover:border-foreground transition-all flex items-center gap-2">
              
              View All Tips
              <Icon name="ArrowRightIcon" size={12} />
            </Link>
          </div>

          <div className="bg-background p-6 rounded-organic-lg shadow-sm group cursor-pointer hover:shadow-xl transition-all">
            <div className="relative mb-6 rounded-organic overflow-hidden">
              <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm px-3 py-2 rounded-lg text-center shadow-sm">
                <span className="block text-xl font-bold leading-none text-foreground">10</span>
                <span className="block text-[10px] uppercase font-bold text-neutral-500">FEB</span>
              </div>
              <AppImage
                src={featuredTip.image!}
                alt={featuredTip.title}
                className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700" />
              
            </div>
            
            <span className="inline-block border border-neutral-200 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4 text-neutral-600">
              {featuredTip.category}
            </span>
            
            <h3 className="text-2xl font-bold text-foreground mb-4 leading-tight font-crimson">
              {featuredTip.title}
            </h3>
            
            <p className="text-sm text-neutral-600 mb-6 line-clamp-3">
              {featuredTip.excerpt}
            </p>
            
            <div className="flex justify-end">
              <div className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icon name="ArrowRightIcon" size={18} />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Tips List + Newsletter */}
        <div className="opacity-100">
          <div className="flex justify-between items-end mb-10 border-b border-neutral-200 pb-4">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Quick Tips
            </h2>
          </div>

          <div className="space-y-8 mb-12">
            {quickTips.map((tip) =>
            <article key={tip.id} className="group cursor-pointer">
                <h3 className="text-lg font-bold leading-tight mb-2 group-hover:text-accent transition-colors">
                  {tip.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-neutral-500 mb-3">
                  <Icon name="CalendarIcon" size={12} />
                  {tip.date}
                </div>
                <span className="bg-foreground text-background text-[10px] font-bold px-2 py-1 rounded-full">
                  {tip.category}
                </span>
                <div className="border-b border-neutral-200 mt-6" />
              </article>
            )}
          </div>

          {/* Newsletter Signup */}
          <div className="bg-gradient-to-br from-primary to-accent p-8 rounded-organic-lg text-foreground">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-background/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon name="SparklesIcon" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Get Weekly Tips</h3>
                <p className="text-sm opacity-90">
                  New recipe every Tuesday + cooking tips delivered to your inbox.
                </p>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full px-4 py-3 rounded-xl bg-background/90 backdrop-blur-sm text-foreground placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-foreground" />
              
              <button
                type="submit"
                className="w-full bg-foreground text-background px-6 py-3 rounded-xl font-bold hover:bg-foreground/90 transition-all hover:shadow-lg flex items-center justify-center gap-2">
                
                Subscribe Free
                <Icon name="ArrowRightIcon" size={16} />
              </button>
            </form>
            
            <p className="text-xs opacity-70 mt-4 text-center">
              Join 12,000+ home cooks. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>);

}