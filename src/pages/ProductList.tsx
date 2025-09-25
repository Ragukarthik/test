import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { getPriceList, PriceData } from "@/lib/api";
import { ArrowLeft, LogOut } from "lucide-react";
import smjLogo from "@/assets/smj-logo.png";

// Mock product data - in a real app, this would come from an API
const mockProducts = {
  gold: [
    { id: 1, name: "Gold Ring Design 1", image: "/placeholder.svg" },
    { id: 2, name: "Gold Necklace Set", image: "/placeholder.svg" },
    { id: 3, name: "Gold Earrings", image: "/placeholder.svg" },
    { id: 4, name: "Gold Bracelet", image: "/placeholder.svg" },
  ],
  silver: [
    { id: 5, name: "Silver Chain", image: "/placeholder.svg" },
    { id: 6, name: "Silver Anklet", image: "/placeholder.svg" },
    { id: 7, name: "Silver Ring", image: "/placeholder.svg" },
    { id: 8, name: "Silver Pendant", image: "/placeholder.svg" },
  ],
  "925": [
    { id: 9, name: "925 Silver Ring", image: "/placeholder.svg" },
    { id: 10, name: "925 Silver Necklace", image: "/placeholder.svg" },
    { id: 11, name: "925 Silver Bracelet", image: "/placeholder.svg" },
    { id: 12, name: "925 Silver Earrings", image: "/placeholder.svg" },
  ],
  gifts: [
    { id: 13, name: "Gift Set 1", image: "/placeholder.svg" },
    { id: 14, name: "Gift Set 2", image: "/placeholder.svg" },
    { id: 15, name: "Gift Set 3", image: "/placeholder.svg" },
    { id: 16, name: "Gift Set 4", image: "/placeholder.svg" },
  ],
};

interface ProductListProps {
  onLogout?: () => void;
}

export const ProductList = ({ onLogout }: ProductListProps = {}) => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const [prices, setPrices] = useState<PriceData | null>(null);
  const { toast } = useToast();

  const fetchPrices = async () => {
    try {
      const data = await getPriceList();
      setPrices(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch current prices",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchPrices();
  }, []);

  const categoryTitle = {
    gold: "Gold Products",
    silver: "Silver Products",
    "925": "925 Silver Products",
    gifts: "Gift Products",
  }[category || "gold"];

  const products = mockProducts[category as keyof typeof mockProducts] || mockProducts.gold;

  const goldPrice = prices?.["1gramPrice"] ? Number(prices["1gramPrice"]) : null;
  const silverPrice = prices?.["1silverPrice"] ? Number(prices["1silverPrice"]) : null;

  const handleLogout = () => {
    if (onLogout) {
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out",
      });
      onLogout();
    } else {
      navigate('/');
    }
  };

  const handleBackClick = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-elegant">
      {/* Header with Logo */}
      <header className="bg-card shadow-elegant border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBackClick}
              className="flex items-center hover:bg-primary/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center">
              <img 
                src={smjLogo} 
                alt="SMJ Logo" 
                className="w-10 h-10 object-contain"
              />
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="flex items-center hover:bg-destructive/10 text-destructive"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Current Prices Display */}
      <div className="bg-card border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <span className="text-muted-foreground">1g Gold:</span>
              <span className="font-bold text-primary">
                {goldPrice ? `₹${goldPrice.toLocaleString()}` : 'N/A'}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-muted-foreground">1g Silver:</span>
              <span className="font-bold text-primary">
                {silverPrice ? `₹${silverPrice.toLocaleString()}` : 'N/A'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">{categoryTitle}</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Browse our collection of {category} products
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="shadow-elegant hover:shadow-gold transition-all duration-300 border-border/50">
              <CardContent className="p-4">
                <div className="aspect-square bg-muted rounded-lg mb-3 flex items-center justify-center">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <h3 className="font-medium text-foreground text-sm text-center">
                  {product.name}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};