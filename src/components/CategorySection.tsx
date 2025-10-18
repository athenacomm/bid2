
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Laptop, 
  Users, 
  Building, 
  Car, 
  HardHat, 
  Shield, 
  Briefcase, 
  FileText,
  Package,
  Zap
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCategories } from '@/hooks/useCategories';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@clerk/clerk-react';

const CategorySection = ({ onCategorySelect }: { onCategorySelect?: (category: string) => void }) => {
  const navigate = useNavigate();
  const { data: categories, isLoading, error } = useCategories();
  const { isSignedIn } = useAuth();

  // Icon mapping for categories
  const getIconForCategory = (category: string) => {
    const categoryLower = category.toLowerCase();
    if (categoryLower.includes('technology') || categoryLower.includes('it')) return Laptop;
    if (categoryLower.includes('consultancy') || categoryLower.includes('consulting')) return Users;
    if (categoryLower.includes('facilities') || categoryLower.includes('building')) return Building;
    if (categoryLower.includes('transport') || categoryLower.includes('vehicle')) return Car;
    if (categoryLower.includes('construction') || categoryLower.includes('building')) return HardHat;
    if (categoryLower.includes('security')) return Shield;
    if (categoryLower.includes('professional') || categoryLower.includes('service')) return Briefcase;
    if (categoryLower.includes('legal')) return FileText;
    if (categoryLower.includes('energy') || categoryLower.includes('utilities')) return Zap;
    return Package; // Default icon
  };

  // Color mapping for categories
  const getColorForCategory = (index: number) => {
    const colors = [
      'bg-blue-100 text-blue-600',
      'bg-purple-100 text-purple-600',
      'bg-green-100 text-green-600',
      'bg-red-100 text-red-600',
      'bg-orange-100 text-orange-600',
      'bg-yellow-100 text-yellow-600',
      'bg-indigo-100 text-indigo-600',
      'bg-pink-100 text-pink-600',
      'bg-teal-100 text-teal-600',
      'bg-cyan-100 text-cyan-600'
    ];
    return colors[index % colors.length];
  };

  const handleCategoryClick = (category: string) => {
    console.log('Category clicked:', category);
    if (isSignedIn) {
      // Navigate to search page with category filter
      navigate(`/search?category=${encodeURIComponent(category)}`);
    } else {
      // Redirect to sign-up for non-authenticated users
      navigate('/sign-up');
    }
  };

  if (error) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-red-600">Error loading categories</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-biddable-navy mb-4">
            Framework Categories
          </h2>
          <p className="text-lg text-gray-600">
            Browse frameworks by category to find the right procurement opportunities
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {isLoading ? (
            Array.from({ length: 10 }).map((_, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <Skeleton className="w-12 h-12 mx-auto mb-3 rounded-full" />
                  <Skeleton className="h-4 w-20 mx-auto" />
                </CardContent>
              </Card>
            ))
          ) : (
            categories?.map((category, index) => {
              const Icon = getIconForCategory(category);
              return (
                <Card 
                  key={category} 
                  className="hover:shadow-lg transition-shadow duration-300 cursor-pointer hover:border-biddable-turquoise"
                  onClick={() => handleCategoryClick(category)}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center ${getColorForCategory(index)}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-sm text-biddable-navy">{category}</h3>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
