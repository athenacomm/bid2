
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Eye, TrendingUp, Users, Target, Award, Mail } from 'lucide-react';
import SEO from '@/components/SEO';
import { useSEO, defaultSEOConfigs } from '@/hooks/useSEO';
import { Link } from 'react-router-dom';

const FeaturedSuppliers = () => {
  const seoConfig = useSEO(defaultSEOConfigs.suppliers);
  
  return (
    <div className="min-h-screen bg-white font-nunito">
      <SEO {...seoConfig} />
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-nunito text-biddable-navy mb-6">
            Featured Suppliers
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Showcase your business to thousands of public sector buyers across the UK. 
            Gain enhanced visibility and credibility through our curated featured supplier programme.
          </p>
        </div>

        {/* Contact Callout */}
        <Card className="bg-biddable-navy text-white mb-16">
          <CardContent className="p-8 text-center">
            <Mail className="w-12 h-12 mx-auto mb-4 text-biddable-turquoise" />
            <h2 className="text-2xl font-bold font-nunito mb-4">Contact us to become a featured supplier</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Join our exclusive network of featured suppliers and connect directly with public sector procurement teams.
            </p>
            <Link to="/contact">
              <Button 
                size="lg" 
                className="bg-biddable-turquoise hover:bg-biddable-turquoise-dark text-biddable-navy font-semibold"
              >
                Get Featured Today
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Why Become a Featured Supplier Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold font-nunito text-biddable-navy mb-8 text-center">
            Why Become a Featured Supplier?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-biddable-navy/10 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                  <Eye className="w-6 h-6 text-biddable-turquoise" />
                  Increased Visibility
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Gain enhanced visibility to thousands of public sector buyers actively searching for suppliers like you.
                </p>
              </CardContent>
            </Card>

            <Card className="border-biddable-navy/10 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                  <Award className="w-6 h-6 text-biddable-turquoise" />
                  Boosted Credibility
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Stand out with a verified badge and curated placement that demonstrates your expertise and reliability.
                </p>
              </CardContent>
            </Card>

            <Card className="border-biddable-navy/10 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                  <Star className="w-6 h-6 text-biddable-turquoise" />
                  Showcase Success Stories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Highlight your case studies and success stories to demonstrate your proven track record.
                </p>
              </CardContent>
            </Card>

            <Card className="border-biddable-navy/10 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-biddable-turquoise" />
                  Priority Positioning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Benefit from priority positioning in search results, ensuring your business is seen first.
                </p>
              </CardContent>
            </Card>

            <Card className="border-biddable-navy/10 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                  <Users className="w-6 h-6 text-biddable-turquoise" />
                  Direct Contact Options
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Enable direct contact from procurement teams, streamlining the connection process.
                </p>
              </CardContent>
            </Card>

            <Card className="border-biddable-navy/10 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                  <Target className="w-6 h-6 text-biddable-turquoise" />
                  Targeted Exposure
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Reach the right audience with targeted exposure to relevant procurement opportunities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Benefits Summary */}
        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <h3 className="text-2xl font-bold font-nunito text-biddable-navy mb-6 text-center">
            Key Benefits at a Glance
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <Badge className="bg-biddable-turquoise text-biddable-navy">✓</Badge>
              <span className="text-gray-700">Enhanced visibility to public sector buyers</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-biddable-turquoise text-biddable-navy">✓</Badge>
              <span className="text-gray-700">Boosted credibility through curated placement</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-biddable-turquoise text-biddable-navy">✓</Badge>
              <span className="text-gray-700">Opportunity to showcase case studies</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-biddable-turquoise text-biddable-navy">✓</Badge>
              <span className="text-gray-700">Priority positioning in search results</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-biddable-turquoise text-biddable-navy">✓</Badge>
              <span className="text-gray-700">Direct contact options for procurement teams</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-biddable-turquoise text-biddable-navy">✓</Badge>
              <span className="text-gray-700">Targeted exposure to relevant opportunities</span>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold font-nunito text-biddable-navy mb-4">
            Ready to Get Featured?
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join hundreds of successful suppliers who have already enhanced their public sector presence through our featured programme.
          </p>
          <Link to="/contact">
            <Button 
              size="lg" 
              className="bg-biddable-navy hover:bg-biddable-navy-dark text-white"
            >
              Contact Us Today
            </Button>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FeaturedSuppliers;
