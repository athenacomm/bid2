import { UserProfile } from '@clerk/clerk-react';
import SEO from '@/components/SEO';
import { useSEO, defaultSEOConfigs } from '@/hooks/useSEO';

const UserProfilePage = () => {
  const seoConfig = useSEO(defaultSEOConfigs.profile);
  
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <SEO {...seoConfig} />
      <div className="w-full max-w-4xl">
        <UserProfile 
          appearance={{
            elements: {
              formButtonPrimary: 'bg-blue-600 hover:bg-blue-700 text-white',
              card: 'shadow-lg',
            }
          }}
        />
      </div>
    </div>
  );
};

export default UserProfilePage; 