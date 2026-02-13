'use client';

import { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';
import { Sparkle } from 'lucide-react';

export default function HeroSection() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current) return;

      const x = (e.clientX - window.innerWidth / 2) / 80;
      const y = (e.clientY - window.innerHeight / 2) / 80;

      cardRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <header className="relative w-full min-h-[90vh]overflow-hidden bg-neutral-700">

      {/* Background Image */}
      <div className="absolute inset-0">
        <AppImage
          src="https://images.pexels.com/photos/1213859/pexels-photo-1213859.jpeg"
          alt="Warm kitchen scene with fresh ingredients and cooking in progress"
          className="w-full h-full object-cover opacity-80" />

        {/* hero image overlay  */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/10 via-foreground/30 to-foreground/50" />
      </div>



      {/* Hero Content */}
      <div className="relative z-10 flex flex-col h-full max-w-7xl mx-auto px-6 md:px-12 pt-48 pb-24 justify-end">
        <div className='bg-primary mb-8 p-5 pr-16 pt-8 rounded-tr-full mr-auto relative'>
          <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl leading-[1.3] font-bold tracking-tight max-w-4xl">
            Learn to cook<br />delicious meals<br />with your adorable<br />bunny chef
          </h1>

          <Sparkle size={100} className="absolute -bottom-10 right-1 sm:right-8 text-white animate-pulse" />
          <Sparkle size={40} className="absolute bottom-6 sm:bottom-9 right-[20%] md:right-[15%] text-white animate-pulse" />
        </div>

        <div className="flex flex-wrap items-middle items-start gap-4 mt-8 mb-16 flex-col md:flex-row">
          <Link
            href="#recipes"
            className="inline-flex items-center gap-3 bg-accent text-white px-8 py-4 rounded-full font-bold hover:bg-accent/90 transition-all hover:shadow-xl hover:scale-105 group">
            Browse 127 Recipes
            <Icon name="ArrowRightIcon" size={18} className='group-hover:translate-x-2 group-hover:scale-125 transition-transform duration-500' />
          </Link>

          {/* supposed images of students */}
          <div className="flex items-center items-middle gap-2 text-white text-sm my-auto">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border-2 border-white bg-primary" />
              <div className="w-8 h-8 rounded-full border-2 border-white bg-accent" />
              <div className="w-8 h-8 rounded-full border-2 border-white bg-primary" />
            </div>
            <span className="font-medium">50,000+ students taught</span>
          </div>

          
        </div>
      </div>
            {/* Floating Recipe Card (Top Right) */}
       {/* <div
        className=" bg-gradient-to-br from-primary to-accent text-foreground p-6 md:p-8 rounded-organic-lg w-72 md:w-80 shadow-2xl z-20 transition-transform duration-200">

        <div className="flex justify-between items-start mb-6">
          <h3 className="text-lg font-bold leading-tight">This Week's Recipe</h3>
          <Icon name="SparklesIcon" size={20} className="text-foreground/70" />
        </div>

        <div className="space-y-4 text-sm">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_131c2c529-1770926636554.png"
              alt="Honey glazed carrots with herbs"
              className="w-full aspect-video object-cover rounded-lg mb-3" />

            <h4 className="font-bold mb-1">Honey Glazed Carrots</h4>
            <div className="flex items-center gap-4 text-xs opacity-80">
              <span className="flex items-center gap-1">
                <Icon name="ClockIcon" size={12} />
                25 mins
              </span>
              <span className="flex items-center gap-1">
                <Icon name="StarIcon" size={12} />
                4.9★
              </span>
              <span className="bg-white/30 px-2 py-0.5 rounded-full">Easy</span>
            </div>
          </div>

          <p className="text-xs italic opacity-80">
            "The perfect side dish that even picky eaters love!" - Flopsy
          </p>
        </div>

        <Link
          href="#recipes"
          className="mt-6 flex justify-end">

          <div className="w-10 h-10 rounded-full bg-foreground text-primary flex items-center justify-center hover:scale-110 transition-transform">
            <Icon name="ArrowRightIcon" size={18} />
          </div>
        </Link>
      </div>  */}
  </header>);

}