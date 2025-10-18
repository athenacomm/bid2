
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAdvancedFrameworkSearch } from '@/hooks/useAdvancedFrameworkSearch';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, Calendar, Building, Tag, ArrowRight } from 'lucide-react';

interface SearchResultsProps {
  selectedCategory?: string;
  selectedFrameworkOwner?: string;
  selectedOwnerCategory?: string;
  selectedDPS?: string;
  searchTerm: string;
}

const SearchResults = ({
  selectedCategory,
  selectedFrameworkOwner,
  selectedOwnerCategory,
  selectedDPS,
  searchTerm,
}: SearchResultsProps) => {
  const { data: frameworks, isLoading, error } = useAdvancedFrameworkSearch({
    searchTerm,
    category: selectedCategory,
    frameworkOwner: selectedFrameworkOwner,
    ownerCategory: selectedOwnerCategory,
    dps: selectedDPS,
  });
  const navigate = useNavigate();

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-GB');
    } catch {
      return dateString;
    }
  };

  const handleFrameworkClick = (framework: any) => {
    console.log('=== Framework Click Debug ===');
    console.log('Framework object:', framework);
    console.log('Framework ID:', framework.ID);
    console.log('Framework Name:', framework['Framework Name']);
    console.log('Slug:', framework['Slug']);
    console.log('All framework keys:', Object.keys(framework));
    
    // Use the correct Slug field name from the database schema
    const slug = framework['Slug'];
    
    if (slug) {
      console.log('Using Slug for navigation:', slug);
      navigate(`/frameworks/${slug}`);
    } else {
      // Fallback to ID if no Slug exists
      console.warn('No Slug found for framework:', framework['Framework Name']);
      console.log('Using framework ID for navigation:', framework.ID);
      navigate(`/frameworks/${framework.ID}`);
    }
    console.log('=== End Framework Click Debug ===');
  };

  return (
    <div className="p-6 bg-white h-full overflow-y-auto" data-search-results>
      <div className="mb-8">
        <div>
          <h1 className="text-3xl font-bold text-biddable-navy">Framework Search</h1>
          <p className="text-gray-600 mt-1">
            {frameworks ? `${frameworks.length} frameworks found` : 'Loading...'}
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-biddable-turquoise mx-auto mb-4"></div>
          <div className="text-biddable-navy">Loading frameworks...</div>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <div className="text-red-600">Error loading frameworks</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {frameworks?.map((framework) => (
            <Card key={framework.ID} className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-biddable-turquoise h-full flex flex-col">
              <CardContent className="p-6 flex flex-col h-full">
                {/* Header Section */}
                <div className="flex justify-between items-start mb-3">
                  <Badge variant="outline" className="text-biddable-navy border-biddable-navy">
                    {framework.Category || 'Uncategorized'}
                  </Badge>
                  {framework['End Date'] && (
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{formatDate(framework['End Date'])}</span>
                    </div>
                  )}
                </div>
                
                {/* Title Section - No longer clickable */}
                <h3 
                  className="font-bold text-lg text-biddable-navy mb-3 line-clamp-2 min-h-[3.5rem]"
                >
                  {framework['Framework Name']}
                </h3>
                
                {/* Details Section */}
                <div className="space-y-2 mb-4 flex-grow">
                  <div className="flex items-center space-x-2">
                    <Building className="h-4 w-4 text-gray-400" />
                    <div>
                      <span className="text-xs text-gray-500 uppercase tracking-wide">Owner</span>
                      <p className="text-sm font-medium text-gray-900">{framework['Framework Owner']}</p>
                    </div>
                  </div>
                  
                  {framework['Owner Category'] && (
                    <div className="flex items-center space-x-2">
                      <Tag className="h-4 w-4 text-gray-400" />
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wide">Owner Category</span>
                        <p className="text-sm font-medium text-gray-900">{framework['Owner Category']}</p>
                      </div>
                    </div>
                  )}
                  
                  {framework.DPS && (
                    <div className="flex items-center space-x-2">
                      <Tag className="h-4 w-4 text-gray-400" />
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wide">DPS</span>
                        <p className="text-sm font-medium text-gray-900">{framework.DPS}</p>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Description Section */}
                {framework.Description && (
                  <div className="mb-4 flex-grow">
                    <p className="text-sm text-gray-700 line-clamp-3 min-h-[4.5rem]">
                      {framework.Description}
                    </p>
                  </div>
                )}
                
                {/* Action Buttons - Always at bottom */}
                <div className="mt-auto pt-2 space-y-2">
                  <Button
                    onClick={() => handleFrameworkClick(framework)}
                    className="w-full bg-biddable-navy hover:bg-biddable-navy-dark text-white"
                  >
                    See More Details
                  </Button>
                  
                  {framework.Link && (
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="w-full text-biddable-turquoise hover:text-biddable-turquoise-dark"
                    >
                      <a
                        href={framework.Link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center"
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        External Link
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {frameworks && frameworks.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg mb-2">No frameworks found</div>
          <div className="text-gray-400">Try adjusting your search criteria or filters</div>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
