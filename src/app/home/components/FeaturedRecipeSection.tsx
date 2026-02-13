import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

export default function FeaturedRecipeSection() {
  return (
    <section className="px-6 md:px-12 pb-24 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="bg-foreground rounded-organic-xl overflow-hidden relative min-h-[500px] flex items-center">
          {/* Content Left */}
          <div className="relative z-10 p-12 md:p-20 max-w-2xl">
            <div className="inline-block bg-primary text-foreground px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              Featured Recipe
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold leading-none tracking-tight mb-8 text-background">
              <span className="text-highlight-sage box-decoration-clone">
                Honey Roasted Root
              </span>
              <br />
              <span className="text-highlight-sage box-decoration-clone">
                Vegetables
              </span>
            </h2>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 text-background/80 text-sm">
                <Icon name="ClockIcon" size={16} />
                <span className="font-medium">35 minutes</span>
              </div>
              <div className="flex items-center gap-2 text-background/80 text-sm">
                <Icon name="UsersIcon" size={16} />
                <span className="font-medium">Serves 6</span>
              </div>
              <div className="flex items-center gap-2 text-background/80 text-sm">
                <Icon name="StarIcon" size={16} className="text-warning" />
                <span className="font-medium">4.9★ (234 reviews)</span>
              </div>
            </div>
            
            <p className="text-background/90 text-lg mb-8 leading-relaxed">
              The perfect side dish for any meal. Sweet, savory, and incredibly easy to make. Even picky eaters ask for seconds!
            </p>
            
            <div className="flex gap-4">
              <Link
                href="#recipes"
                className="inline-flex items-center gap-2 bg-primary text-foreground px-8 py-4 rounded-full text-sm font-bold hover:bg-primary/90 transition-all hover:shadow-xl">
                
                View Full Recipe
                <Icon name="ArrowRightIcon" size={16} />
              </Link>
              
              <button className="inline-flex items-center gap-2 bg-background/10 backdrop-blur-sm text-background px-6 py-4 rounded-full text-sm font-bold hover:bg-background/20 transition-all">
                <Icon name="HeartIcon" size={16} />
                Save Recipe
              </button>
            </div>
          </div>

          {/* Image Right (Fading) */}
          <div className="absolute top-0 right-0 w-full md:w-2/3 h-full">
            <AppImage
              src="https://images.unsplash.com/photo-1695606452981-bd5e7dab4e6d"
              alt="Beautifully roasted honey root vegetables on a rustic wooden board"
              className="w-full h-full object-cover object-center md:object-right opacity-50 md:opacity-70" />
            
            <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/80 to-transparent" />
          </div>
        </div>
      </div>
    </section>);

}