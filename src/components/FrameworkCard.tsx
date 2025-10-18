
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Building, ExternalLink, Bookmark } from 'lucide-react';

interface FrameworkCardProps {
  title: string;
  agency: string;
  category: string;
  expiryDate: string;
  description: string;
  value: string;
  status: 'Active' | 'Expired' | 'Coming Soon';
  isNew?: boolean;
}

const FrameworkCard = ({ 
  title, 
  agency, 
  category, 
  expiryDate, 
  description, 
  value, 
  status, 
  isNew 
}: FrameworkCardProps) => {
  const statusColors = {
    'Active': 'bg-green-100 text-green-800',
    'Expired': 'bg-red-100 text-red-800',
    'Coming Soon': 'bg-blue-100 text-blue-800'
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <Badge variant="outline" className="text-xs">
            {category}
          </Badge>
          <div className="flex items-center space-x-2">
            {isNew && (
              <Badge className="bg-orange-500 text-white text-xs">
                NEW
              </Badge>
            )}
            <Badge className={`text-xs ${statusColors[status]}`}>
              {status}
            </Badge>
          </div>
        </div>

        <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-biddable-navy">
          {title}
        </h3>

        <div className="flex items-center text-sm text-gray-600 mb-2">
          <Building className="h-4 w-4 mr-1" />
          {agency}
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
          {description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-sm text-gray-500">Estimated Value</span>
            <div className="text-lg font-bold text-biddable-navy">
              {value}
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center text-sm text-gray-500 mb-1">
              <Calendar className="h-4 w-4 mr-1" />
              Expires: {expiryDate}
            </div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="px-6 pb-6">
        <div className="flex space-x-2 w-full">
          <Button variant="outline" className="flex-1">
            <Bookmark className="h-4 w-4 mr-2" />
            Save
          </Button>
          <Button className="flex-1 bg-biddable-navy hover:bg-biddable-navy-dark">
            <ExternalLink className="h-4 w-4 mr-2" />
            View Details
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default FrameworkCard;
