
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Search, X, Filter } from 'lucide-react';
import { useCategories } from '@/hooks/useCategories';
import { useFrameworkOwners } from '@/hooks/useFrameworkOwners';
import { useOwnerCategories } from '@/hooks/useOwnerCategories';
import { useDPSOptions } from '@/hooks/useDPSOptions';

interface SearchSidebarProps {
  selectedCategory?: string;
  selectedFrameworkOwner?: string;
  selectedOwnerCategory?: string;
  selectedDPS?: string;
  onCategoryChange: (category?: string) => void;
  onFrameworkOwnerChange: (owner?: string) => void;
  onOwnerCategoryChange: (ownerCategory?: string) => void;
  onDPSChange: (dps?: string) => void;
  searchTerm: string;
  onSearchTermChange: (term: string) => void;
}

const SearchSidebar = ({
  selectedCategory,
  selectedFrameworkOwner,
  selectedOwnerCategory,
  selectedDPS,
  onCategoryChange,
  onFrameworkOwnerChange,
  onOwnerCategoryChange,
  onDPSChange,
  searchTerm,
  onSearchTermChange,
}: SearchSidebarProps) => {
  const { data: categories } = useCategories();
  const { data: frameworkOwners } = useFrameworkOwners();
  const { data: ownerCategories } = useOwnerCategories();
  const { data: dpsOptions } = useDPSOptions();

  const scrollToTop = () => {
    // Find the search results container and scroll it to top
    const searchResultsContainer = document.querySelector('[data-search-results]');
    if (searchResultsContainer) {
      searchResultsContainer.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const clearAllFilters = () => {
    onCategoryChange();
    onFrameworkOwnerChange();
    onOwnerCategoryChange();
    onDPSChange();
    onSearchTermChange('');
    scrollToTop();
  };

  const handleCategoryChange = (category?: string) => {
    onCategoryChange(category);
    scrollToTop();
  };

  const handleFrameworkOwnerChange = (owner?: string) => {
    onFrameworkOwnerChange(owner);
    scrollToTop();
  };

  const handleOwnerCategoryChange = (ownerCategory?: string) => {
    onOwnerCategoryChange(ownerCategory);
    scrollToTop();
  };

  const handleDPSChange = (dps?: string) => {
    onDPSChange(dps);
    scrollToTop();
  };

  const handleSearchTermChange = (term: string) => {
    onSearchTermChange(term);
    scrollToTop();
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-biddable-navy" />
          <h2 className="text-lg font-semibold text-biddable-navy">Filters</h2>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Search frameworks..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => handleSearchTermChange(e.target.value)}
            />
          </div>
        </div>

        {/* Active Filters */}
        {(selectedCategory || selectedFrameworkOwner || selectedOwnerCategory || selectedDPS) && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Active Filters</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-gray-500 hover:text-gray-700"
              >
                Clear All
              </Button>
            </div>
            <div className="space-y-2">
              {selectedCategory && (
                <Badge variant="secondary" className="text-biddable-navy bg-biddable-turquoise/20">
                  Category: {selectedCategory}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-2 h-4 w-4 p-0 hover:bg-transparent"
                    onClick={() => handleCategoryChange()}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              )}
              {selectedFrameworkOwner && (
                <Badge variant="secondary" className="text-biddable-navy bg-biddable-turquoise/20">
                  Owner: {selectedFrameworkOwner}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-2 h-4 w-4 p-0 hover:bg-transparent"
                    onClick={() => handleFrameworkOwnerChange()}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              )}
              {selectedOwnerCategory && (
                <Badge variant="secondary" className="text-biddable-navy bg-biddable-turquoise/20">
                  Owner Category: {selectedOwnerCategory}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-2 h-4 w-4 p-0 hover:bg-transparent"
                    onClick={() => handleOwnerCategoryChange()}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              )}
              {selectedDPS && (
                <Badge variant="secondary" className="text-biddable-navy bg-biddable-turquoise/20">
                  DPS: {selectedDPS}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-2 h-4 w-4 p-0 hover:bg-transparent"
                    onClick={() => handleDPSChange()}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              )}
            </div>
          </div>
        )}

        <Separator />

        {/* Category Filter */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-700">Category</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 max-h-48 overflow-y-auto">
            {categories?.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start text-left"
                onClick={() => handleCategoryChange(selectedCategory === category ? undefined : category)}
              >
                {category}
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Framework Owner Filter */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-700">Framework Owner</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 max-h-48 overflow-y-auto">
            {frameworkOwners?.map((owner) => (
              <Button
                key={owner}
                variant={selectedFrameworkOwner === owner ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start text-left"
                onClick={() => handleFrameworkOwnerChange(selectedFrameworkOwner === owner ? undefined : owner)}
              >
                {owner}
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Owner Category Filter */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-700">Owner Category</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 max-h-48 overflow-y-auto">
            {ownerCategories?.map((ownerCategory) => (
              <Button
                key={ownerCategory}
                variant={selectedOwnerCategory === ownerCategory ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start text-left"
                onClick={() => handleOwnerCategoryChange(selectedOwnerCategory === ownerCategory ? undefined : ownerCategory)}
              >
                {ownerCategory}
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* DPS Filter */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-700">DPS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 max-h-48 overflow-y-auto">
            {dpsOptions?.map((dps) => (
              <Button
                key={dps}
                variant={selectedDPS === dps ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start text-left"
                onClick={() => handleDPSChange(selectedDPS === dps ? undefined : dps)}
              >
                {dps}
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SearchSidebar;
