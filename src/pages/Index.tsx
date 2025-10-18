import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategorySection from "@/components/CategorySection";
import LiveSearch from "@/components/LiveSearch";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useSEO, defaultSEOConfigs } from "@/hooks/useSEO";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<
    string | undefined
  >();
  const seoConfig = useSEO(defaultSEOConfigs.home);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };

  const handleCategoryChange = (category?: string) => {
    setSelectedCategory(category);
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO {...seoConfig} />
      <Header />
      <HeroSection />
      <LiveSearch
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
      />
      <CategorySection onCategorySelect={handleCategorySelect} />
      <Footer />
    </div>
  );
};

export default Index;
