
import AuctionCard from './AuctionCard';

const AuctionGrid = () => {
  const auctions = [
    {
      id: 1,
      title: "Apple iPhone 15 Pro Max - 256GB - Natural Titanium",
      currentBid: 899,
      timeLeft: "2h 15m",
      image: "/placeholder.svg",
      bids: 24,
      category: "Electronics",
      isHot: true
    },
    {
      id: 2,
      title: "Vintage Rolex Submariner - Excellent Condition",
      currentBid: 8500,
      timeLeft: "1d 4h",
      image: "/placeholder.svg",
      bids: 67,
      category: "Watches"
    },
    {
      id: 3,
      title: "MacBook Pro 16-inch M3 Chip - Space Gray",
      currentBid: 1899,
      timeLeft: "3h 22m",
      image: "/placeholder.svg",
      bids: 18,
      category: "Electronics"
    },
    {
      id: 4,
      title: "Designer Handbag - Louis Vuitton Neverfull MM",
      currentBid: 1200,
      timeLeft: "5h 45m",
      image: "/placeholder.svg",
      bids: 32,
      category: "Fashion",
      isHot: true
    },
    {
      id: 5,
      title: "Gaming Setup - RTX 4080 Custom Build",
      currentBid: 2200,
      timeLeft: "12h 30m",
      image: "/placeholder.svg",
      bids: 45,
      category: "Electronics"
    },
    {
      id: 6,
      title: "Antique Persian Rug - Hand Woven",
      currentBid: 3400,
      timeLeft: "2d 8h",
      image: "/placeholder.svg",
      bids: 23,
      category: "Home & Garden"
    },
    {
      id: 7,
      title: "Professional Camera - Canon EOS R5 Body",
      currentBid: 2800,
      timeLeft: "6h 15m",
      image: "/placeholder.svg",
      bids: 29,
      category: "Electronics"
    },
    {
      id: 8,
      title: "Collectible Baseball Cards - Mint Condition",
      currentBid: 450,
      timeLeft: "4h 20m",
      image: "/placeholder.svg",
      bids: 15,
      category: "Collectibles"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Auctions
          </h2>
          <p className="text-lg text-gray-600">
            Don't miss out on these amazing deals ending soon
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {auctions.map((auction) => (
            <AuctionCard
              key={auction.id}
              title={auction.title}
              currentBid={auction.currentBid}
              timeLeft={auction.timeLeft}
              image={auction.image}
              bids={auction.bids}
              category={auction.category}
              isHot={auction.isHot}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AuctionGrid;
