import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Loader2, Search, Tag, Refrigerator } from 'lucide-react';
import RecipeCard from './RecipeCard';

interface Recipe {
  id: string;
  title: string;
  description: string;
  totalCalories: number | string;
  tags: string[];
  category: 'Dinner' | 'Dessert' | 'Appetizer';
  cuisine: 'Italian' | 'Mexican' | 'American' | 'Asian';
  ingredients: Array<{ name: string; quantity: string; unit: string }>;
}

const CUISINE_OPTIONS = { 
  'Dinner': ['Italian', 'Mexican', 'Asian'], 
  'Dessert': ['American', 'Italian'], 
  'Appetizer': ['Mexican', 'Asian'] 
};
const ALL_TAGS = ['Vegan', 'Dessert', 'Quick Meal', 'Spicy'];

const Home: React.FC = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedCuisine, setSelectedCuisine] = useState<string>('');
  const [availableCuisines, setAvailableCuisines] = useState<string[]>([]);
  
  const [pantry, setPantry] = useState<string[]>([]);
  const [pantryFilterEnabled, setPantryFilterEnabled] = useState(false);

  const fetchRecipes = useCallback(async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const mockRecipes: Recipe[] = [
      { id: '1', title: 'Classic Pasta Carbonara', description: '...', totalCalories: 650, tags: [], category: 'Dinner', cuisine: 'Italian', ingredients: [{ name: 'Pasta', quantity: '200', unit: 'g' }, { name: 'Eggs', quantity: '3', unit: '' }, { name: 'Pancetta', quantity: '100', unit: 'g' }] },
      { id: '2', title: 'Spicy Vegan Curry', description: '...', totalCalories: 320, tags: ['Vegan', 'Spicy'], category: 'Dinner', cuisine: 'Asian', ingredients: [{ name: 'Tofu', quantity: '1', unit: 'block' }, { name: 'Coconut Milk', quantity: '1', unit: 'can' }, { name: 'Curry Powder', quantity: '2', unit: 'tbsp' }] },
      { id: '3', title: 'Chocolate Lava Cake', description: '...', totalCalories: 480, tags: ['Dessert'], category: 'Dessert', cuisine: 'American', ingredients: [{ name: 'Chocolate', quantity: '100', unit: 'g' }, { name: 'Butter', quantity: '50', unit: 'g' }, { name: 'eggs', quantity: '2', unit: '' }] },
      { id: '4', title: 'Guacamole', description: 'Fresh avocado dip', totalCalories: 250, tags: ['Vegan', 'Quick Meal'], category: 'Appetizer', cuisine: 'Mexican', ingredients: [{ name: 'Avocado', quantity: '3', unit: '' }] },
      { id: '5', title: 'Tiramisu', description: 'Classic Italian dessert', totalCalories: 550, tags: ['Dessert'], category: 'Dessert', cuisine: 'Italian', ingredients: [{ name: 'Mascarpone', quantity: '250', unit: 'g' }] },
    ];
    setRecipes(mockRecipes);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchRecipes();
    
    try {
      const savedPantry = localStorage.getItem('myPantry');
      if (savedPantry) {
        setPantry(JSON.parse(savedPantry));
      }
    } catch (e) {
      console.error("Failed to load pantry", e);
    }
  }, [fetchRecipes]);

  useEffect(() => {
    if (selectedCategory) {
      // @ts-ignore
      setAvailableCuisines(CUISINE_OPTIONS[selectedCategory] || []);
    } else {
      setAvailableCuisines([]);
    }
  }, []);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCategory = e.target.value;
    setSelectedCategory(newCategory);
  };

  const handleTagClick = (tag: string) => setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);

  const displayedRecipes = recipes.filter(recipe => {
    const matchesSearch = searchQuery ? recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) : true;
    const matchesTags = selectedTags.length > 0 ? selectedTags.some(tag => recipe.tags.includes(tag)) : true;
    const matchesCategory = selectedCategory ? recipe.category === selectedCategory : true;
    const matchesCuisine = selectedCuisine ? recipe.cuisine === selectedCuisine : true;
    
    const matchesPantry = pantryFilterEnabled
      ? recipe.ingredients.every(ingredient => pantry.includes(ingredient.name.toLowerCase()))
      : true;
      
    return matchesSearch && matchesTags && matchesCategory && matchesCuisine && matchesPantry;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Recipe Book</h1>
          <div className="flex items-center space-x-4">
            <button onClick={() => navigate('/pantry')} className="inline-flex items-center px-4 py-2 text-blue-700 bg-blue-100 rounded-md hover:bg-blue-200">
              <Refrigerator className="mr-2 h-5 w-5" />
              My Pantry
            </button>
            <button onClick={() => navigate('/create')} className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow-md">
              <Plus className="mr-2 h-5 w-5" />
              Create New Recipe
            </button>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center py-16"><Loader2 className="h-12 w-12 text-green-600 animate-spin" /></div>
        ) : (
          <>
            <div className="mb-6 p-4 bg-white rounded-lg shadow space-y-4">
              {/* Search and Cascading Filters */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative flex-grow md:col-span-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search recipes..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"/>
                </div>
                {/* Category Filter */}
                <select value={selectedCategory} onChange={handleCategoryChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                  <option value="">All Categories</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Dessert">Dessert</option>
                  <option value="Appetizer">Appetizer</option>
                </select>
                {/* Cuisine Filter (Cascading) */}
                <select value={selectedCuisine} onChange={(e) => setSelectedCuisine(e.target.value)} disabled={!selectedCategory} className="w-full px-3 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100 disabled:cursor-not-allowed">
                  <option value="">All Cuisines</option>
                  {availableCuisines.map(cuisine => <option key={cuisine} value={cuisine}>{cuisine}</option>)}
                </select>
              </div>
              <div className="flex items-center space-x-2 flex-wrap pt-4 border-t">
                <Tag className="h-5 w-5 text-gray-500 mr-2" />
                {ALL_TAGS.map(tag => <button key={tag} onClick={() => handleTagClick(tag)} className={`px-3 py-1 my-1 rounded-full text-sm font-medium transition-colors ${selectedTags.includes(tag) ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>{tag}</button>)}
              </div>
              {/* New Pantry Filter Toggle */}
              <div className="flex items-center justify-end pt-4 border-t">
                <label htmlFor="pantry-toggle" className="mr-3 text-sm font-medium text-gray-700">What can I make?</label>
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                    <input 
                      type="checkbox" 
                      name="pantry-toggle" 
                      id="pantry-toggle" 
                      checked={pantryFilterEnabled}
                      onChange={() => setPantryFilterEnabled(!pantryFilterEnabled)}
                      className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                    />
                    <label htmlFor="pantry-toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"></label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} id={recipe.id} title={recipe.title} description={recipe.description} calories={recipe.totalCalories} />
              ))}
            </div>
          </>
        )}
      </main>
      {/* Basic styles for the toggle switch */}
      <style>{`
        .toggle-checkbox:checked { right: 0; border-color: #48bb78; }
        .toggle-checkbox:checked + .toggle-label { background-color: #48bb78; }
      `}</style>
    </div>
  );
};

export default Home;
