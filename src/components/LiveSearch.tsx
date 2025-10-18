
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { useFrameworkSearch } from '@/hooks/useFrameworkSearch';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';


const LiveSearch = ({ selectedCategory, onCategoryChange }: { 
  selectedCategory?: string;
  onCategoryChange?: (category?: string) => void;
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const navigate = useNavigate();
  const { isSignedIn } = useAuth();

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data: frameworks, isLoading, error } = useFrameworkSearch(debouncedSearchTerm, selectedCategory);

  const clearCategory = () => {
    onCategoryChange?.();
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-GB');
    } catch {
      return dateString;
    }
  };

  const handleViewFramework = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isSignedIn) {
      // Navigate to search page with framework details
      navigate('/search');
    } else {
      // Redirect to sign-up for non-authenticated users
      navigate('/sign-up');
    }
  };

  const handleFrameworkTitleClick = (framework: any) => {
    if (isSignedIn) {
      console.log('Framework clicked:', framework);
      console.log('Framework SEO:Slug:', framework['SEO:Slug']);
      console.log('Framework ID:', framework.ID);
      
      // Use the SEO:Slug for navigation (primary)
      if (framework['SEO:Slug']) {
        // Include both SEO slug and ID for reliability
        navigate(`/framework/${framework['SEO:Slug']}-${framework.ID}`);
      } else {
        // Fallback to ID if no SEO slug
        navigate(`/framework/${framework.ID}`);
      }
    } else {
      navigate('/sign-up');
    }
  };

  // Limit frameworks to 6
  const limitedFrameworks = frameworks?.slice(0, 6);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-biddable-navy mb-4">
            Search Frameworks
          </h2>
          <p className="text-lg text-gray-600">
            Find the right procurement opportunities with our live search
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
            <Input
              type="text"
              placeholder="Search frameworks, descriptions, or agencies..."
              className="pl-12 pr-4 py-4 w-full rounded-lg text-lg border-2 border-gray-200 focus:border-biddable-turquoise"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Selected Category Filter */}
        {selectedCategory && (
          <div className="flex justify-center mb-8">
            <Badge variant="secondary" className="text-biddable-navy bg-biddable-turquoise/20 border-biddable-turquoise">
              Category: {selectedCategory}
              <Button
                variant="ghost"
                size="sm"
                className="ml-2 h-4 w-4 p-0 hover:bg-transparent"
                onClick={clearCategory}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          </div>
        )}

        {/* Results */}
        {isLoading ? (
          <div className="text-center py-8">
            <div className="text-biddable-navy">Searching frameworks...</div>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <div className="text-red-600">Error loading frameworks</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {limitedFrameworks?.map((framework) => (
              <Card key={framework.ID} className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-biddable-turquoise">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <Badge variant="outline" className="text-biddable-navy border-biddable-navy">
                      {framework.Category || 'Uncategorized'}
                    </Badge>
                    {framework['End Date'] && (
                      <span className="text-sm text-gray-500">
                        Expires: {formatDate(framework['End Date'])}
                      </span>
                    )}
                  </div>
                  
                  <h3 
                    className="font-bold text-lg text-biddable-navy mb-2 line-clamp-2 cursor-pointer hover:text-biddable-turquoise transition-colors"
                    onClick={() => handleFrameworkTitleClick(framework)}
                    title="Click to view framework details"
                  >
                    {framework['Framework Name']}
                  </h3>
                  
                  <p className="text-sm text-gray-600 mb-3">
                    {framework['Framework Owner']}
                  </p>
                  
                  {framework.Description && (
                    <p className="text-sm text-gray-700 mb-4 line-clamp-3">
                      {framework.Description}
                    </p>
                  )}
                  
                  <a
                    href="#"
                    onClick={handleViewFramework}
                    className="text-biddable-turquoise hover:text-biddable-turquoise-dark font-medium text-sm"
                  >
                    View Framework →
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {limitedFrameworks && limitedFrameworks.length === 0 && !isLoading && (
          <div className="text-center py-8">
            <div className="text-gray-600">No frameworks found matching your search criteria.</div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LiveSearch;
