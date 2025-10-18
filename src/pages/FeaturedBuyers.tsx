
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Megaphone, Network, TrendingUp, Users, Target, Globe, Mail } from 'lucide-react';
import SEO from '@/components/SEO';
import { useSEO, defaultSEOConfigs } from '@/hooks/useSEO';
import { Link } from 'react-router-dom';

const FeaturedBuyers = () => {
  const seoConfig = useSEO(defaultSEOConfigs.buyers);
  
  return (
    <div className="min-h-screen bg-white font-nunito">
      <SEO {...seoConfig} />
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-nunito text-biddable-navy mb-6">
            Featured Buyers
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Enhance your procurement reach and engage with innovative suppliers across the UK. 
            Showcase your organisation as a proactive, supplier-friendly buyer.
          </p>
        </div>

        {/* Contact Callout */}
        <Card className="bg-biddable-navy text-white mb-16">
          <CardContent className="p-8 text-center">
            <Mail className="w-12 h-12 mx-auto mb-4 text-biddable-turquoise" />
            <h2 className="text-2xl font-bold font-nunito mb-4">Contact us to become a featured buyer</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Join our network of featured public sector organisations and connect with the UK's most innovative suppliers.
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

        {/* Why Become a Featured Buyer Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold font-nunito text-biddable-navy mb-8 text-center">
            Why Become a Featured Buyer?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-biddable-navy/10 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                  <Network className="w-6 h-6 text-biddable-turquoise" />
                  Enhanced Supplier Engagement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Connect with innovative suppliers who are actively seeking public sector opportunities.
                </p>
              </CardContent>
            </Card>

            <Card className="border-biddable-navy/10 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                  <Megaphone className="w-6 h-6 text-biddable-turquoise" />
                  Promote Upcoming Tenders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Showcase upcoming tenders and procurement programmes to attract quality suppliers.
                </p>
              </CardContent>
            </Card>

            <Card className="border-biddable-navy/10 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-biddable-turquoise" />
                  Proactive Organisation Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Build your reputation as a supplier-friendly, proactive procurement organisation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-biddable-navy/10 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                  <Globe className="w-6 h-6 text-biddable-turquoise" />
                  Greater Market Reach
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Extend your reach into niche or emerging supply chains and discover new suppliers.
                </p>
              </CardContent>
            </Card>

            <Card className="border-biddable-navy/10 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                  <Users className="w-6 h-6 text-biddable-turquoise" />
                  Share Procurement Priorities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Communicate your procurement priorities and strategic needs to the supplier community.
                </p>
              </CardContent>
            </Card>

            <Card className="border-biddable-navy/10 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                  <Target className="w-6 h-6 text-biddable-turquoise" />
                  Targeted Supplier Attraction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Attract suppliers who align with your specific requirements and strategic objectives.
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
              <span className="text-gray-700">Enhanced engagement with innovative suppliers</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-biddable-turquoise text-biddable-navy">✓</Badge>
              <span className="text-gray-700">Promotion of upcoming tenders and programmes</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-biddable-turquoise text-biddable-navy">✓</Badge>
              <span className="text-gray-700">Visibility as a supplier-friendly organisation</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-biddable-turquoise text-biddable-navy">✓</Badge>
              <span className="text-gray-700">Greater reach into niche supply chains</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-biddable-turquoise text-biddable-navy">✓</Badge>
              <span className="text-gray-700">Share procurement priorities and needs</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-biddable-turquoise text-biddable-navy">✓</Badge>
              <span className="text-gray-700">Targeted attraction of aligned suppliers</span>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold font-nunito text-biddable-navy mb-4">
            Ready to Get Featured?
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join forward-thinking public sector organisations who are already maximising their procurement potential through our featured programme.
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

export default FeaturedBuyers;
