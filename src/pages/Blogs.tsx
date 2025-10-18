
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogGrid from '@/components/BlogGrid';
import SEO from '@/components/SEO';
import { useSEO, defaultSEOConfigs } from '@/hooks/useSEO';

const Blogs = () => {
  const seoConfig = useSEO(defaultSEOConfigs.blogs);
  
  return (
    <div className="min-h-screen bg-white">
      <SEO {...seoConfig} />
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-biddable-navy mb-4">
            Blog
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Stay updated with the latest insights, trends, and news from the public sector procurement world.
          </p>
        </div>
        
        <BlogGrid />
      </main>
      <Footer />
    </div>
  );
};

export default Blogs;
