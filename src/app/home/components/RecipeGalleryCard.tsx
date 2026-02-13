import Icon from "@/components/ui/AppIcon";
import AppImage from '@/components/ui/AppImage';


interface Recipe {
  title: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  time: string;
  rating: number;
  image: string;
  ingredients: number;
}



export default function RecipeGallery({ recipe, index }: { recipe: Recipe; index: number }) {

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-success text-white';
      case 'Medium':
        return 'bg-warning text-foreground';
      case 'Hard':
        return 'bg-error text-white';
      default:
        return 'bg-neutral-300 text-foreground';
    }
  };

  return (
    <>
      <div
        key={index}
        className={`recipe-card rounded-b-2xl group cursor-pointer opacity-100 animate-fade-in stagger-${(index % 6) + 1}`}
      >
        <div className="relative aspect-square overflow-hidden rounded-organic-lg mb-6 transition-transform">

          {/* Difficulty Badge */}
          <div className={`absolute top-4 right-4 ${getDifficultyColor(recipe.difficulty)} px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider z-10`}>
            {recipe.difficulty}
          </div>

          <AppImage
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
        <div className="p-0 pb-3 group-hover:px-3 transition-all">

          <div className="flex justify-between items-center gap-2 mb-4">
            <span className="text-[12px] uppercase tracking-wider font-bold text-neutral-600">
              {recipe.category}
            </span>
            <span className="bg-neutral-100 rounded-full px-3 py-1 text-[10px] uppercase tracking-wider text-neutral-600 text-center">
              {recipe.ingredients} ingredients
            </span>
            <div className="bg-foreground text-background p-1 px-2 rounded-md backdrop-blur-sm">
              <span className="flex items-center gap-1 text-xs font-bold text-center">
                <Icon name="ClockIcon" size={14} />
                {recipe.time}
              </span>
            </div>
          </div>

          <h3 className="text-xl font-bold leading-tight mb-4 pr-10 text-foreground font-crimson">
            {recipe.title}
          </h3>

          <div className="flex justify-between items-end">
            <div className="flex items-center gap-2 text-xs text-neutral-500 font-medium">
              <Icon name="StarIcon" size={14} className="text-warning" />
              {recipe.rating} ★ &nbsp; Rating
            </div>
            <div className="w-10 h-10 rounded-full bg-accent text-back flex items-center justify-center transition-all group-hover:-translate-y-3 group-hover:translate-x-6 duration-800">
              <Icon name="ArrowRightIcon" size={18} />
            </div>
          </div>

        </div>
      </div>

    </>
  )
}
