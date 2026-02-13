'use client';

import { useState } from 'react';

import RecipeGallery from './RecipeGalleryCard';
import { log } from 'console';

// setup Recipe object type 
interface Recipe {
  title: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  time: string;
  rating: number;
  image: string;
  ingredients: number;
}

// list of recipes 
const recipes: Recipe[] = [
  {
    title: 'Fluffy Carrot Pancakes',
    category: 'Breakfast',
    difficulty: 'Easy',
    time: '20 mins',
    rating: 4.9,
    image: 'https://images.pexels.com/photos/7663393/pexels-photo-7663393.jpeg',
    ingredients: 8,
  },
  {
    title: 'Garden Fresh Salad Bowl',
    category: 'Lunch',
    difficulty: 'Easy',
    time: '15 mins',
    rating: 4.7,
    image: 'https://images.pexels.com/photos/35064914/pexels-photo-35064914.jpeg',
    ingredients: 12,
  },
  {
    title: 'Roasted Carrots',
    category: 'Dinner',
    difficulty: 'Medium',
    time: '45 mins',
    rating: 4.8,
    image: 'https://images.pexels.com/photos/11076474/pexels-photo-11076474.jpeg',
    ingredients: 10,
  },
  {
    title: 'Chocolate Bunny Cookies',
    category: 'Dessert',
    difficulty: 'Easy',
    time: '30 mins',
    rating: 5.0,
    image: 'https://images.pexels.com/photos/5501148/pexels-photo-5501148.jpeg',
    ingredients: 9,
  },
  {
    title: 'Veggie Stir-Fry Delight',
    category: 'Dinner',
    difficulty: 'Easy',
    time: '25 mins',
    rating: 4.6,
    image: 'https://images.pexels.com/photos/15322739/pexels-photo-15322739.jpeg',
    ingredients: 14,
  },
  {
    title: 'Berry Smoothie Bowl',
    category: 'Breakfast',
    difficulty: 'Easy',
    time: '10 mins',
    rating: 4.9,
    image: 'https://images.pexels.com/photos/1334129/pexels-photo-1334129.jpeg',
    ingredients: 6,
  },
];

// filter categories 
const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert'];

export default function RecipeGallerySection() {

  // filtering logic for categories 
  const [selectedCategory, setSelectedCategory] = useState('All');
  const filteredRecipes = selectedCategory === 'All'
    ? recipes
    : recipes.filter(recipe => recipe.category === selectedCategory);

  return (
    <section id="recipes" className="py-16 px-6 md:px-12 bg-background rounded-t-[60px] md:rounded-t-[100px] -mt-20 relative z-10">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between items-start mb-16 border-b border-neutral-200 pb-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 mb-8 md:mb-0">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Recipe Gallery
            </h2>
            <span className="text-sm font-medium text-neutral-400">127 Tested Recipes</span>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 ">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${selectedCategory === category
                    ? 'bg-accent text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Recipe Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRecipes.map((recipe, index) => (
            <RecipeGallery recipe={recipe} index={index} />
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 border-y-2 border-neutral-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-1">127</div>
            <div className="text-xs font-medium text-neutral-500 uppercase tracking-wider">Total Recipes</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-1">4.8 ★</div>
            <div className="text-xs font-medium text-neutral-500 uppercase tracking-wider">Avg Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-1">42</div>
            <div className="text-xs font-medium text-neutral-500 uppercase tracking-wider">Vegetarian</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-1">18</div>
            <div className="text-xs font-medium text-neutral-500 uppercase tracking-wider">Under 30 Min</div>
          </div>
        </div>
      </div>
    </section>
  );
}