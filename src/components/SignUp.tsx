import { SignUp } from '@clerk/clerk-react';
import SEO from '@/components/SEO';
import { useSEO, defaultSEOConfigs } from '@/hooks/useSEO';

const SignUpPage = () => {
  const seoConfig = useSEO(defaultSEOConfigs.signUp);
  
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <SEO {...seoConfig} />
      <div className="w-full max-w-md">
        <SignUp 
          appearance={{
            elements: {
              formButtonPrimary: 'bg-biddable-navy hover:bg-biddable-navy-dark text-white',
              card: 'shadow-lg',
            }
          }}
        />
      </div>
    </div>
  );
};

export default SignUpPage; 