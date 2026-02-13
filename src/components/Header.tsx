"use client";

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import { Carrot, Menu, X } from 'lucide-react';

export default function Header() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Carrot Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Carrot size={20} className="text-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight">Flopsy's Kitchen</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
          <Link href="#recipes" className="hover:text-foreground transition-colors">
            Recipes
          </Link>
          <Link href="#about" className="hover:text-foreground transition-colors">
            About Flopsy
          </Link>
          <Link href="#tips" className="hover:text-foreground transition-colors">
            Cooking Tips
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-neutral-600 hover:text-foreground hover:bg-neutral-100 transition"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* CTA Button */}
        <Link
          href="#recipes"
          className="hidden sm:flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-accent/90 transition-all hover:shadow-lg"
        >
          Browse Recipes
          <Icon name="ArrowRightIcon" size={16} />
        </Link>
      </div>

      {/* Mobile slide-down panel */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out w-full bg-background border-b border-neutral-200 ${open ? 'max-h-96 ' : 'max-h-0 '}`}
        id="mobile-menu"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4 text-sm font-medium text-neutral-700">
          <Link href="#recipes" onClick={close} className="hover:text-foreground transition-colors">
            Recipes
          </Link>
          <Link href="#about" onClick={close} className="hover:text-foreground transition-colors">
            About Flopsy
          </Link>
          <Link href="#tips" onClick={close} className="hover:text-foreground transition-colors">
            Cooking Tips
          </Link>

          <Link
            href="#recipes"
            onClick={close}
            className="mt-2 inline-flex items-center justify-center gap-2 bg-accent text-white px-4 py-3 rounded-full text-sm font-bold hover:bg-accent/90 transition-all"
          >
            Browse Recipes
            <Icon name="ArrowRightIcon" size={14} />
          </Link>
        </div>
      </div>
    </nav>
  );
}