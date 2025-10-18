
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Search, Target, Award, Eye, Trophy } from 'lucide-react';
import SEO from '@/components/SEO';
import { useSEO, defaultSEOConfigs } from '@/hooks/useSEO';
import { Link } from 'react-router-dom';

const About = () => {
  const seoConfig = useSEO(defaultSEOConfigs.about);
  
  return (
    <div className="min-h-screen bg-white font-nunito">
      <SEO {...seoConfig} />
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-nunito text-biddable-navy mb-6">
            About Us
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our mission is to empower bid managers. We do this by giving them easy access to a vast array of government frameworks tailored to your business. The frameworks help you find new customers and win contracts. The biddable product is provided by Athena who can be found at{' '}
            <a 
              href="https://www.commercial-consulting.co.uk/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-biddable-turquoise hover:text-biddable-turquoise-dark inline-flex items-center gap-1"
            >
              https://www.commercial-consulting.co.uk/
              <ExternalLink className="w-4 h-4" />
            </a>
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card className="border-biddable-navy/10">
            <CardHeader>
              <CardTitle className="text-2xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                <Search className="w-6 h-6" />
                Find New Business Opportunities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                Welcome to Biddable. We are your trusted partner for navigating the complex environment of UK government tender frameworks. We understand that finding the right frameworks can be hard. That's why we made a full platform to streamline this process allowing you to locate new business opportunities.
              </p>
            </CardContent>
          </Card>

          <Card className="border-biddable-navy/10">
            <CardHeader>
              <CardTitle className="text-2xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                <Target className="w-6 h-6" />
                What We Offer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                Biddable is the most complete list of UK Government tender frameworks and Dynamic Purchasing Systems (DPS's). We have the most extensive and up-to-date list ensuring you have access to all relevant opportunities in your category.
              </p>
            </CardContent>
          </Card>

          <Card className="border-biddable-navy/10">
            <CardHeader>
              <CardTitle className="text-2xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                <Award className="w-6 h-6" />
                DPS's You Can Apply For Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                You can apply for Dynamic Purchasing Systems (DPS) today. Biddable helps identify relevant DPS opportunities, offering flexibility and regular updates, making it easier to get on the right frameworks and win public sector contracts.
              </p>
            </CardContent>
          </Card>

          <Card className="border-biddable-navy/10">
            <CardHeader>
              <CardTitle className="text-2xl text-biddable-navy font-bold font-nunito flex items-center gap-2">
                <Eye className="w-6 h-6" />
                Hidden Frameworks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                There are dozens of different framework bodies and you may not have visibility of the whole market. Therefore, we have combined these hidden gems into one easy-to-navigate list. This will make it easy for you to find valuable opportunities.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Win New Contracts Section */}
        <Card className="bg-biddable-navy text-white mb-16">
          <CardContent className="p-8 text-center">
            <Trophy className="w-12 h-12 mx-auto mb-4 text-biddable-turquoise" />
            <h2 className="text-3xl font-bold font-nunito mb-4">Win New Contracts</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              We have over 1000 tender frameworks. You can use them to explore and win new business that you didn't know existed.
            </p>
            <Link to="/sign-up">
              <Button 
                size="lg" 
                className="bg-biddable-turquoise hover:bg-biddable-turquoise-dark text-biddable-navy font-semibold"
              >
                Get Started Today
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Mission Statement */}
        <div className="text-center bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold font-nunito text-biddable-navy mb-4">Our Mission</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our mission is to empower bid managers. We do this by giving them easy access to a vast array of government frameworks tailored to your business. The frameworks help you find new customers and win contracts.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
