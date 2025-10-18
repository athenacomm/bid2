
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Heart, Eye } from 'lucide-react';

interface AuctionCardProps {
  title: string;
  currentBid: number;
  timeLeft: string;
  image: string;
  bids: number;
  category: string;
  isHot?: boolean;
}

const AuctionCard = ({ title, currentBid, timeLeft, image, bids, category, isHot }: AuctionCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 object-cover"
        />
        {isHot && (
          <Badge className="absolute top-2 left-2 bg-red-500 text-white">
            HOT
          </Badge>
        )}
        <Button 
          variant="ghost" 
          size="sm" 
          className="absolute top-2 right-2 bg-white/80 hover:bg-white"
        >
          <Heart className="h-4 w-4" />
        </Button>
      </div>
      
      <CardContent className="p-4">
        <Badge variant="outline" className="mb-2 text-xs">
          {category}
        </Badge>
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">
          {title}
        </h3>
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-sm text-gray-500">Current Bid</span>
            <div className="text-2xl font-bold text-green-600">
              ${currentBid.toLocaleString()}
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center text-sm text-gray-500 mb-1">
              <Clock className="h-4 w-4 mr-1" />
              {timeLeft}
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <Eye className="h-4 w-4 mr-1" />
              {bids} bids
            </div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="px-4 pb-4">
        <div className="flex space-x-2 w-full">
          <Button variant="outline" className="flex-1">
            Watch
          </Button>
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
            Bid Now
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default AuctionCard;
