
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, FileText, Users, Clock } from 'lucide-react';
import { useAuth } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const { isSignedIn } = useAuth();
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate('/');
  };

  return (
    <section className="relative bg-gradient-to-r from-biddable-navy to-biddable-navy-dark text-white py-16 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80)'
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-biddable-navy/80" />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Find Public Sector Tender Frameworks
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Your comprehensive directory for UK public sector procurement opportunities
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
              <Input
                type="text"
                placeholder="Search frameworks, categories, or agencies..."
                className="pl-12 pr-4 py-4 w-full rounded-lg text-lg text-gray-900 border-0"
              />
              <Button 
                onClick={handleSearch}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-biddable-turquoise hover:bg-biddable-turquoise-dark text-white px-8 py-2 rounded-r-lg"
              >
                Search
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="flex items-center justify-center space-x-2">
              <FileText className="h-8 w-8 text-biddable-turquoise" />
              <div>
                <div className="text-2xl font-bold">2000+</div>
                <div className="text-blue-200">Frameworks</div>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Users className="h-8 w-8 text-biddable-turquoise" />
              <div>
                <div className="text-2xl font-bold">100+</div>
                <div className="text-blue-200">Procurement Bodies</div>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Clock className="h-8 w-8 text-biddable-turquoise" />
              <div>
                <div className="text-2xl font-bold">100%</div>
                <div className="text-blue-200">Free Tool</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
