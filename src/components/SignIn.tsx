import { SignIn } from '@clerk/clerk-react';
import SEO from '@/components/SEO';
import { useSEO, defaultSEOConfigs } from '@/hooks/useSEO';

const SignInPage = () => {
  const seoConfig = useSEO(defaultSEOConfigs.signIn);
  
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <SEO {...seoConfig} />
      <div className="w-full max-w-md">
        <SignIn 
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

export default SignInPage; 