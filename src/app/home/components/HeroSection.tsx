'use client';

import { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';
import { Sparkle } from 'lucide-react';
import Flopsy from '@/assets/flopsy.svg';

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

          {/* Flopsy Icon  */}
          <svg width="164" height="120" viewBox="0 0 82 60" fill="none" className='absolute bottom-full left-0' xmlns="http://www.w3.org/2000/svg">
            <path d="M79.0743 19.3578C82.1251 11.5961 81.4259 6.94778 80.3048 4.41678C79.4649 2.50658 78.0548 1.10818 76.3556 0.447976C72.504 -1.02082 64.5666 0.729225 59.6366 11.647C56.8358 17.8384 55.9061 24.385 55.6171 27.346C52.1171 26.0843 48.3359 25.3968 44.4061 25.3968C42.3866 25.3968 40.4178 25.5882 38.4959 25.9358C38.4451 21.1077 35.7654 12.5648 26.4569 7.96684C18.1053 3.84574 11.2769 5.85743 7.94487 7.42777C3.98397 9.29887 0.96437 12.4161 0.27297 15.377C-0.61765 19.2051 0.694849 22.5372 3.86277 24.5176C3.87449 24.5293 3.8823 24.5293 3.90183 24.5371C4.28074 24.7754 4.69089 24.9863 5.14013 25.1973C5.99951 25.5879 6.94093 25.877 7.96043 26.0566C11.9995 26.7871 15.7104 25.3066 16.9995 24.705C18.5386 25.205 23.6597 27.2558 23.9214 32.4941C16.2026 38.5722 11.2224 48.0062 11.2224 58.5722C11.2224 59.2636 11.781 59.8222 12.4724 59.8222C13.1638 59.8222 13.7224 59.2636 13.7224 58.5722C13.7224 41.6502 27.4924 27.8811 44.4134 27.8811C61.3344 27.8811 75.1044 41.6512 75.1044 58.5722C75.1044 59.2636 75.663 59.8222 76.3544 59.8222C77.0458 59.8222 77.6044 59.2636 77.6044 58.5722C77.6044 48.9941 73.5263 40.3611 67.0144 34.2911C69.5925 32.6466 75.6824 27.9981 79.0734 19.3571L79.0743 19.3578ZM17.1833 22.1664C16.945 22.1078 16.7028 22.1156 16.4723 22.1976C16.402 22.2172 16.3317 22.2484 16.2614 22.2875C16.2223 22.307 12.4333 24.3461 8.40199 23.6078C7.5934 23.4593 6.83169 23.2289 6.16369 22.9164C5.80431 22.7562 5.49181 22.5882 5.20275 22.4046C5.19103 22.3929 5.1715 22.3851 5.16369 22.3851C3.58559 21.3851 1.88249 19.4632 2.70279 15.9437C3.13248 14.1039 5.25359 11.4554 9.01139 9.68201C11.9333 8.30311 17.9333 6.54141 25.3514 10.2015C34.0428 14.4827 36.2104 22.5025 35.9924 26.4715C32.4729 27.3934 29.1916 28.8817 26.2307 30.8309C25.1369 25.5692 20.0466 22.8891 17.1833 22.1664ZM64.9333 32.5574C62.8435 30.909 60.5544 29.4988 58.1052 28.3855C58.2849 26.1746 59.0739 19.155 61.9763 12.7255C66.3357 3.06527 72.9253 1.91648 75.4253 2.86608C76.4839 3.26452 77.3745 4.19417 77.937 5.46767C79.2378 8.41687 78.7885 13.0185 76.6675 18.4287C73.2144 27.2295 66.5463 31.6084 64.9333 32.5574Z" fill="white" />
            <path d="M26.8753 47.0888C25.887 46.9404 24.4456 46.4599 23.6136 45.038C23.6136 45.038 24.5433 48.0771 25.2542 48.4989C25.2542 48.4989 21.3323 48.5575 20.094 47.6591C20.094 47.6591 21.6838 49.7177 25.2229 50.1708C24.9924 50.9989 24.883 51.8622 24.9533 52.702C25.9026 51.0223 27.0236 49.6239 28.3127 48.6825C32.9025 45.6122 37.9611 48.0535 40.6327 52.5536C40.6952 45.3974 31.7661 41.8386 26.8753 47.0888Z" fill="white" />
            <path d="M63.5463 48.4868C64.2572 48.0649 65.1869 45.0259 65.1869 45.0259C64.3587 46.4556 62.9174 46.9243 61.9252 47.0767C57.0346 41.8267 48.1052 45.3853 48.1632 52.5376C50.8351 48.0376 55.882 45.5962 60.4832 48.6665C61.7723 49.6079 62.8934 51.0063 63.8426 52.686C63.9129 51.8461 63.8035 50.9946 63.573 50.1548C67.1121 49.7056 68.7019 47.6431 68.7019 47.6431C67.4636 48.5571 63.5463 48.4868 63.5463 48.4868Z" fill="white" />
            <path d="M73.1833 8.60779C72.8552 7.82654 72.2223 6.97889 71.0817 6.82659C69.4528 6.60784 68.5309 8.10779 68.3903 9.70549C68.3395 10.2758 68.3903 10.8657 68.5387 11.3969C69.109 13.3969 69.9996 14.3071 69.9996 14.3071H70.0113C70.0113 14.3188 70.023 14.3188 70.023 14.3188C70.023 14.3188 71.2613 14.6001 73.2613 14.0297C74.273 13.7407 75.2808 13.018 75.8394 12.1508C76.3902 11.2993 76.5191 10.311 75.8082 9.45945C75.066 8.55711 74.0271 8.47888 73.1833 8.60779Z" fill="white" />
            <path d="M12.1753 12.4988C11.0269 12.6589 10.4058 13.4988 10.0737 14.28C9.23383 14.1511 8.18307 14.2409 7.45257 15.1315C6.74163 15.9831 6.87445 16.9713 7.42132 17.8229C7.97991 18.694 8.97992 19.4127 9.99942 19.7018C11.9994 20.2721 13.2377 19.9909 13.2377 19.9909L13.2494 19.9792H13.2612C13.2612 19.9792 14.1518 19.0807 14.7221 17.069C14.8705 16.5377 14.9213 15.9479 14.8705 15.3776C14.726 13.776 13.8042 12.2761 12.1753 12.4988Z" fill="white" />
          </svg>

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