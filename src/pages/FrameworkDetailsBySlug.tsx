import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft, ExternalLink, Calendar, Building, Tag, FileText, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useFrameworkDetailsBySlug } from '@/hooks/useFrameworkDetailsBySlug';
import { useAuth } from '@clerk/clerk-react';
import SEO from '@/components/SEO';
import { useSEO, defaultSEOConfigs } from '@/hooks/useSEO';

const FrameworkDetailsBySlug = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isSignedIn } = useAuth();
  
  const { data: framework, isLoading, error } = useFrameworkDetailsBySlug(slug || null);

  // Create dynamic SEO config based on framework data
  const seoConfig = useSEO({
    title: framework?.['SEO:Title'] || framework?.['Framework Name'] || 'Framework Details',
    description: framework?.['SEO:Description'] || framework?.Description || 'Detailed information about this public sector tender framework.',
    type: 'website',
    section: 'Frameworks',
    tags: framework?.Category ? [framework.Category] : [],
    ...defaultSEOConfigs.frameworks
  });

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-GB');
    } catch {
      return dateString;
    }
  };

  if (!isSignedIn) {
    navigate('/sign-up');
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <SEO {...seoConfig} />
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center space-x-4 mb-8">
            <Skeleton className="h-10 w-10" />
            <Skeleton className="h-8 w-64" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-32 w-full" />
            </div>
            <div className="space-y-4">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !framework) {
    return (
      <div className="min-h-screen bg-gray-50">
        <SEO {...seoConfig} />
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Framework Not Found</h1>
            <p className="text-gray-600 mb-6">The framework you're looking for doesn't exist or has been removed.</p>
            <Button onClick={() => navigate('/search')} className="bg-biddable-navy hover:bg-biddable-navy-dark">
              Back to Search
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO {...seoConfig} />
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/search')}
            className="flex items-center space-x-2 text-biddable-navy hover:text-biddable-navy-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Search</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Framework Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <Badge variant="outline" className="text-biddable-navy border-biddable-navy">
                        {framework.Category || 'Uncategorized'}
                      </Badge>
                      {framework.DPS && (
                        <Badge variant="secondary" className="bg-biddable-turquoise/20 text-biddable-turquoise">
                          DPS: {framework.DPS}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-3xl font-bold text-biddable-navy mb-2">
                      {framework['Framework Name'] || framework['Old framework Name']}
                    </CardTitle>
                    <p className="text-gray-600">
                      <Building className="inline h-4 w-4 mr-2" />
                      {framework['Framework Owner']}
                    </p>
                  </div>
                  {framework['Image Link'] && (
                    <div className="ml-4">
                      <img
                        src={framework['Image Link']}
                        alt="Framework"
                        className="w-32 h-32 object-cover rounded-lg shadow-lg"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>
              </CardHeader>
            </Card>

            {/* Description */}
            {framework.Description && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Description</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{framework.Description}</p>
                </CardContent>
              </Card>
            )}

            {/* Technical Description */}
            {framework['Old - SEO:Description'] && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Technical Description</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{framework['Old - SEO:Description']}</p>
                </CardContent>
              </Card>
            )}

            {/* About the Buyer */}
            {framework['Owner Concat'] && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Building className="h-5 w-5" />
                    <span>About the Buyer</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{framework['Owner Concat']}</p>
                </CardContent>
              </Card>
            )}

            {/* Old Descriptions */}
            {framework['Old Descriptions'] && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Additional Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{framework['Old Descriptions']}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Key Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Key Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Framework ID</label>
                  <p className="text-sm text-gray-900">{framework.ID}</p>
                </div>
                
                <Separator />
                
                <div>
                  <label className="text-sm font-medium text-gray-500">Owner Category</label>
                  <p className="text-sm text-gray-900">{framework['Owner Category'] || 'N/A'}</p>
                </div>
                
                <Separator />
                
                <div>
                  <label className="text-sm font-medium text-gray-500">End Date</label>
                  <p className="text-sm text-gray-900 flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    {formatDate(framework['End Date'])}
                  </p>
                </div>
                
                {framework.Extension && (
                  <>
                    <Separator />
                    <div>
                      <label className="text-sm font-medium text-gray-500">Extension</label>
                      <p className="text-sm text-gray-900">{framework.Extension}</p>
                    </div>
                  </>
                )}
                
                {framework.Lots && (
                  <>
                    <Separator />
                    <div>
                      <label className="text-sm font-medium text-gray-500">Lots</label>
                      <p className="text-sm text-gray-900">{framework.Lots}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* External Links */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">External Links</CardTitle>
              </CardHeader>
              <CardContent>
                {framework.Link ? (
                  <Button
                    asChild
                    className="w-full bg-biddable-navy hover:bg-biddable-navy-dark"
                  >
                    <a
                      href={framework.Link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center space-x-2"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>View Framework</span>
                    </a>
                  </Button>
                ) : (
                  <p className="text-sm text-gray-500 text-center">No external link available</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FrameworkDetailsBySlug; 