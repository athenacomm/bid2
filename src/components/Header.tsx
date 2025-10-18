
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';
import UserButton from './UserButton';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isSignedIn, isLoaded } = useAuth();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center min-w-[200px]">
            <Link to="/" className="flex items-center">
              <img 
                src="/lovable-uploads/94e05cff-fa51-4cac-b453-7cf6afeedced.png" 
                alt="Biddable - win government contracts" 
                className="h-14 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-biddable-navy font-semibold hover:text-biddable-navy-light">
              Home
            </Link>
            <Link to="/about" className="text-biddable-navy font-semibold hover:text-biddable-navy-light">
              About
            </Link>
            <div className="relative group">
              <Link to="/featured-suppliers" className="text-biddable-navy font-semibold hover:text-biddable-navy-light">
                Featured Suppliers
              </Link>
              <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link to="/see-featured-suppliers" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  See Featured Suppliers
                </Link>
              </div>
            </div>
            <div className="relative group">
              <Link to="/featured-buyers" className="text-biddable-navy font-semibold hover:text-biddable-navy-light">
                Featured Buyers
              </Link>
              <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link to="/see-featured-buyers" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  See Featured Buyers
                </Link>
              </div>
            </div>
            <Link to="/contact" className="text-biddable-navy font-semibold hover:text-biddable-navy-light">
              Contact
            </Link>
            <a href="/blogs" className="text-biddable-navy font-semibold hover:text-biddable-navy-light">
              Blogs
            </a>
          </nav>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {!isLoaded ? (
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            ) : isSignedIn ? (
              <UserButton />
            ) : (
              <>
                <Link to="/sign-in">
                  <Button 
                    variant="outline" 
                    className="border-biddable-navy text-biddable-navy hover:bg-biddable-navy hover:text-white"
                  >
                    Login
                  </Button>
                </Link>
                <Link to="/sign-up">
                  <Button className="bg-biddable-navy hover:bg-biddable-navy-dark text-white">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={toggleMenu}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="flex flex-col space-y-2 py-4">
              <Link to="/" className="text-biddable-navy font-semibold hover:text-biddable-navy-light py-2">
                Home
              </Link>
              <Link to="/about" className="text-biddable-navy font-semibold hover:text-biddable-navy-light py-2">
                About
              </Link>
              <Link to="/featured-suppliers" className="text-biddable-navy font-semibold hover:text-biddable-navy-light py-2">
                Featured Suppliers
              </Link>
              <Link to="/see-featured-suppliers" className="text-biddable-navy font-semibold hover:text-biddable-navy-light py-2 pl-4 text-sm">
                See Featured Suppliers
              </Link>
              <Link to="/featured-buyers" className="text-biddable-navy font-semibold hover:text-biddable-navy-light py-2">
                Featured Buyers
              </Link>
              <Link to="/see-featured-buyers" className="text-biddable-navy font-semibold hover:text-biddable-navy-light py-2 pl-4 text-sm">
                See Featured Buyers
              </Link>
              <Link to="/contact" className="text-biddable-navy font-semibold hover:text-biddable-navy-light py-2">
                Contact
              </Link>
              <a href="/blogs" className="text-biddable-navy font-semibold hover:text-biddable-navy-light py-2">
                Blogs
              </a>
            </div>
            
            {/* Mobile buttons */}
            <div className="flex flex-col space-y-2 py-4 border-t border-gray-200">
              {!isLoaded ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
              ) : isSignedIn ? (
                <div className="flex justify-center">
                  <UserButton />
                </div>
              ) : (
                <>
                  <Link to="/sign-in">
                    <Button 
                      variant="outline" 
                      className="w-full border-biddable-navy text-biddable-navy hover:bg-biddable-navy hover:text-white"
                    >
                      Login
                    </Button>
                  </Link>
                  <Link to="/sign-up">
                    <Button className="w-full bg-biddable-navy hover:bg-biddable-navy-dark text-white">
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
