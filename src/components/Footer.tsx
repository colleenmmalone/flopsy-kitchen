import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  return (
    <footer className="bg-foreground text-neutral-100 py-16 px-6 mt-24 rounded-t-[60px] md:rounded-t-[80px]">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-8 border-b border-neutral-600">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Icon name="SparklesIcon" size={20} className="text-foreground" />
            </div>
            <span className="text-xl font-bold">Flopsy's Kitchen</span>
          </Link>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
            <Link href="#recipes" className="hover:text-primary transition-colors">
              Recipes
            </Link>
            <Link href="#about" className="hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#tips" className="hover:text-primary transition-colors">
              Tips
            </Link>
            <Link href="#contact" className="hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-neutral-600 flex items-center justify-center hover:border-primary hover:text-primary transition-all"
            >
              <Icon name="HeartIcon" size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-neutral-600 flex items-center justify-center hover:border-primary hover:text-primary transition-all"
            >
              <Icon name="StarIcon" size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-neutral-600 flex items-center justify-center hover:border-primary hover:text-primary transition-all"
            >
              <Icon name="BookOpenIcon" size={18} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-neutral-400 pt-8">
          © 2026 Flopsy's Kitchen. Made with love and carrots. 🥕
        </div>
      </div>
    </footer>
  );
}