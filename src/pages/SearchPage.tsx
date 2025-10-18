
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchSidebar from '@/components/SearchSidebar';
import SearchResults from '@/components/SearchResults';
import SEO from '@/components/SEO';
import { useSEO, defaultSEOConfigs } from '@/hooks/useSEO';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [selectedFrameworkOwner, setSelectedFrameworkOwner] = useState<string | undefined>();
  const [selectedOwnerCategory, setSelectedOwnerCategory] = useState<string | undefined>();
  const [selectedDPS, setSelectedDPS] = useState<string | undefined>();
  const [searchTerm, setSearchTerm] = useState('');
  const seoConfig = useSEO(defaultSEOConfigs.search);

  // Get initial category from URL params
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    console.log('Category from URL:', categoryFromUrl);
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [searchParams]);

  console.log('SearchPage rendered with category:', selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO {...seoConfig} />
      <Header />
      <div className="flex min-h-screen">
        {/* Sidebar Container - Fixed Width and Sticky */}
        <div className="w-80 bg-white border-r border-gray-200 flex-shrink-0 sticky top-0 h-screen overflow-y-auto">
          <SearchSidebar
            selectedCategory={selectedCategory}
            selectedFrameworkOwner={selectedFrameworkOwner}
            selectedOwnerCategory={selectedOwnerCategory}
            selectedDPS={selectedDPS}
            onCategoryChange={setSelectedCategory}
            onFrameworkOwnerChange={setSelectedFrameworkOwner}
            onOwnerCategoryChange={setSelectedOwnerCategory}
            onDPSChange={setSelectedDPS}
            searchTerm={searchTerm}
            onSearchTermChange={setSearchTerm}
          />
        </div>
        
        {/* Search Results Container - Takes remaining space */}
        <div className="flex-1 min-w-0">
          <SearchResults
            selectedCategory={selectedCategory}
            selectedFrameworkOwner={selectedFrameworkOwner}
            selectedOwnerCategory={selectedOwnerCategory}
            selectedDPS={selectedDPS}
            searchTerm={searchTerm}
          />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SearchPage;
