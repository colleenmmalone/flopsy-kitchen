import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

export default function AboutFlopsySection() {
  return (
    <section id="about" className="pt-0 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Image with Organic Shape */}
        <div className="relative opacity-100">
          <div className="overflow-hidden rounded-organic-xl rounded-tr-[120px] shadow-xl aspect-[4/5]">
            <AppImage
              src="https://images.pexels.com/photos/4588455/pexels-photo-4588455.jpeg"
              alt="Adorable bunny chef Flopsy wearing a tiny chef's hat in a cozy kitchen"
              className="w-full h-full object-cover" />
            
          </div>
          
          {/* Floating Badge */}
          <div className="absolute -bottom-6 -right-6 bg-accent text-white p-6 rounded-organic shadow-xl">
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">50K+</div>
              <div className="text-xs font-medium uppercase tracking-wider">Students Taught</div>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-8 opacity-100">
          <div className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
            Meet Your Chef
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-foreground">
            Cooking lessons from the world's most adorable chef
          </h2>
          
          <div className="space-y-4">
            <p className="text-lg text-neutral-600 leading-relaxed">
              Hi! I'm Flopsy, a former restaurant chef turned recipe developer. After years in professional kitchens, I realized cooking doesn't have to be complicated or intimidating.
            </p>
            
            <p className="text-lg text-neutral-600 leading-relaxed">
              My mission? To teach you delicious, achievable recipes that work in real home kitchens. Every recipe is tested multiple times (I make mistakes too!), and I share exactly what I learned along the way.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 pt-6">
            <div className="border-l-4 border-accent pl-4">
              <div className="text-2xl font-bold text-foreground mb-1">15 Years</div>
              <div className="text-sm text-neutral-500">Restaurant Experience</div>
            </div>
            <div className="border-l-4 border-primary pl-4">
              <div className="text-2xl font-bold text-foreground mb-1">127 Recipes</div>
              <div className="text-sm text-neutral-500">Tested & Perfected</div>
            </div>
          </div>

          {/* CTA */}
          <Link
            href="#recipes"
            className="inline-flex items-center gap-3 border-2 border-neutral-300 rounded-full pl-6 pr-2 py-2 hover:bg-foreground hover:border-foreground hover:text-background hover:shadow-lg transition-all group">
            
            <span className="text-sm font-bold">Read Flopsy's Full Story</span>
            <span className="w-8 h-8 rounded-full bg-foreground text-background group-hover:bg-background group-hover:text-foreground flex items-center justify-center group-hover:scale-110 transition-transform">
              <Icon name="ArrowRightIcon" size={16} />
            </span>
          </Link>
        </div>
      </div>
    </section>);

}