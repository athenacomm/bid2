
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import SEO from '@/components/SEO';
import { useSEO, defaultSEOConfigs } from '@/hooks/useSEO';

const NotFound = () => {
  const seoConfig = useSEO(defaultSEOConfigs.notFound);
  
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <SEO {...seoConfig} />
      <div className="text-center">
        <h1 className="text-6xl font-bold text-biddable-navy mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
        <Button asChild>
          <Link to="/" className="inline-flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
