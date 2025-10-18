import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import { useSEO, defaultSEOConfigs } from '@/hooks/useSEO';

const SeeFeaturedSuppliers = () => {
  const seoConfig = useSEO(defaultSEOConfigs.suppliers);
  
  return (
    <div className="min-h-screen bg-gray-50">
      <SEO {...seoConfig} />
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <div className="mb-8">
            <Clock className="mx-auto h-16 w-16 text-biddable-navy mb-4" />
            <h1 className="text-4xl font-bold text-biddable-navy mb-4">
              See Featured Suppliers
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Coming Soon
            </p>
            <p className="text-gray-500 max-w-2xl mx-auto">
              We're working hard to bring you a comprehensive directory of featured suppliers. 
              This page will showcase top-tier suppliers across various categories and industries.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
            <h2 className="text-2xl font-semibold text-biddable-navy mb-4">
              What to Expect
            </h2>
            <ul className="text-left space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-biddable-turquoise mr-2">•</span>
                Verified supplier profiles
              </li>
              <li className="flex items-start">
                <span className="text-biddable-turquoise mr-2">•</span>
                Detailed company information
              </li>
              <li className="flex items-start">
                <span className="text-biddable-turquoise mr-2">•</span>
                Service categories and specializations
              </li>
              <li className="flex items-start">
                <span className="text-biddable-turquoise mr-2">•</span>
                Contact information and direct inquiries
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <Link to="/contact">
              <Button className="bg-biddable-navy hover:bg-biddable-navy-dark text-white px-8 py-3 text-lg">
                Get Featured Today
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SeeFeaturedSuppliers; 