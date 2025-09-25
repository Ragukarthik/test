import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { getPriceList, PriceData } from "@/lib/api";
import { LogOut, RefreshCw, Coins, Gem, Award, Gift } from "lucide-react";
import smjLogo from "@/assets/smj-logo.png";

interface DashboardProps {
  onLogout: () => void;
}

export const Dashboard = ({ onLogout }: DashboardProps) => {
  const navigate = useNavigate();
  const [prices, setPrices] = useState<PriceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const { toast } = useToast();

  const fetchPrices = async () => {
    try {
      setIsLoading(true);
      const data = await getPriceList();
      console.log('Received price data:', data);
      console.log('Data structure:', JSON.stringify(data, null, 2));
      setPrices(data);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Dashboard price fetch error:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to fetch prices",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
    
    // Set up auto-refresh every 10 minutes
    const interval = setInterval(fetchPrices, 10 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out",
    });
    onLogout();
  };

  const handleCategoryClick = (category: string) => {
    navigate(`/products/${category}`);
  };

  return (
    <div className="min-h-screen bg-gradient-elegant">
      <header className="bg-card shadow-elegant border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <img 
                src={smjLogo} 
                alt="SMJ Logo" 
                className="w-10 h-10 object-contain"
              />
              <h1 className="text-xl font-bold bg-gradient-gold bg-clip-text text-transparent">
                SMJ Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={fetchPrices}
                disabled={isLoading}
                className="hidden sm:flex"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Welcome to SMJ</h2>
            <p className="text-muted-foreground mb-8">Select a category to explore our products</p>
          </div>

          {/* Price Details Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card className="shadow-elegant border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-gold rounded-full flex items-center justify-center">
                    <Coins className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">1g Gold Price</h3>
                </div>
                <div className="text-center">
                  {isLoading ? (
                    <div className="text-muted-foreground animate-pulse">Loading...</div>
                  ) : (
                    <div className="text-2xl font-bold bg-gradient-gold bg-clip-text text-transparent">
                      {prices?.["1gramPrice"] ? `₹${Number(prices["1gramPrice"]).toLocaleString()}` : 'N/A'}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-elegant border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-gold rounded-full flex items-center justify-center">
                    <Gem className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">8g Gold Price</h3>
                </div>
                <div className="text-center">
                  {isLoading ? (
                    <div className="text-muted-foreground animate-pulse">Loading...</div>
                  ) : (
                    <div className="text-2xl font-bold bg-gradient-gold bg-clip-text text-transparent">
                      {prices?.["8gramPrice"] ? `₹${Number(prices["8gramPrice"]).toLocaleString()}` : 'N/A'}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-elegant border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">1g Silver Price</h3>
                </div>
                <div className="text-center">
                  {isLoading ? (
                    <div className="text-muted-foreground animate-pulse">Loading...</div>
                  ) : (
                    <div className="text-2xl font-bold text-primary">
                      {prices?.["1silverPrice"] ? `₹${Number(prices["1silverPrice"]).toLocaleString()}` : 'N/A'}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50 shadow-elegant">
        <div className="grid grid-cols-4 gap-0">
          <Button
            variant="ghost"
            className="h-16 flex flex-col items-center justify-center space-y-1 rounded-none border-r border-border/50 hover:bg-primary/10"
            onClick={() => handleCategoryClick('gold')}
          >
            <Coins className="w-6 h-6 text-primary" />
            <span className="text-xs font-medium text-foreground">Gold</span>
          </Button>
          <Button
            variant="ghost"
            className="h-16 flex flex-col items-center justify-center space-y-1 rounded-none border-r border-border/50 hover:bg-muted/50"
            onClick={() => handleCategoryClick('silver')}
          >
            <Award className="w-6 h-6 text-muted-foreground" />
            <span className="text-xs font-medium text-foreground">Silver</span>
          </Button>
          <Button
            variant="ghost"
            className="h-16 flex flex-col items-center justify-center space-y-1 rounded-none border-r border-border/50 hover:bg-accent/50"
            onClick={() => handleCategoryClick('925')}
          >
            <Gem className="w-6 h-6 text-accent-foreground" />
            <span className="text-xs font-medium text-foreground">925</span>
          </Button>
          <Button
            variant="ghost"
            className="h-16 flex flex-col items-center justify-center space-y-1 rounded-none hover:bg-secondary/50"
            onClick={() => handleCategoryClick('gifts')}
          >
            <Gift className="w-6 h-6 text-secondary-foreground" />
            <span className="text-xs font-medium text-foreground">Gifts</span>
          </Button>
        </div>
      </div>
    </div>
  );
};