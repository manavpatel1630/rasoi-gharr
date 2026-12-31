import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useWishlist } from '../../context/CartContext';
import RecipeCard from '../../components/recipes/RecipeCard';
import { PageTransition, SectionHeader } from '../../components/common/UIComponents';
import { EmptyState } from '../../components/common/Badges';

export default function Wishlist() {
  const { recipes } = useData();
  const { ids } = useWishlist();

  const savedRecipes = recipes.filter((r) => ids.includes(r.id));

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-16 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Saved Cookbook"
            title="Your Wishlist"
            subtitle="Heirloom recipes tucked away for weekend feasts, festive gatherings, and weekday comfort."
            dark
          />
        </div>
      </section>

      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {savedRecipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {savedRecipes.map((r, i) => (
              <RecipeCard key={r.id} recipe={r} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Heart}
            title="Your cookbook is quiet for now"
            description="Tap the heart icon on any recipe to save it here for effortless cooking later."
            action={
              <Link
                to="/recipes"
                className="px-6 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-medium hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
              >
                Discover Recipes
              </Link>
            }
          />
        )}
      </section>
    </PageTransition>
  );
}
