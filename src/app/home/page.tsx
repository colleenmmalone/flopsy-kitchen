import HeroSection from './components/HeroSection';
import RecipeGallerySection from './components/RecipeGallerySection';
import AboutFlopsySection from './components/AboutFlopsySection';
// import FeaturedRecipeSection from './components/FeaturedRecipeSection';
import CookingTipsSection from './components/CookingTipsSection';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <RecipeGallerySection />
      <AboutFlopsySection />
      {/* <FeaturedRecipeSection /> */}
      <CookingTipsSection />
    </main>
  );
}