import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { loginUser } from "@/lib/api";
import smjLogo from "@/assets/smj-logo.png";

interface LoginProps {
  onLoginSuccess: () => void;
}

export const Login = ({ onLoginSuccess }: LoginProps) => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!mobileNumber.trim() || !password.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await loginUser(mobileNumber, password);
      console.log('Login response received:', response);
      
      // Check multiple possible success indicators
      const isSuccess = response.status === true || 
                       response.success === true || 
                       String(response.status) === "success" ||
                       response.message?.toLowerCase().includes('success') ||
                       response.message?.toLowerCase().includes('login successful');
      
      if (isSuccess) {
        toast({
          title: "Login Successful",
          description: "Welcome to SMJ!",
        });
        onLoginSuccess();
      } else {
        // Show the actual API response for debugging
        const errorMessage = response.message || response.error || "Invalid credentials";
        console.log('Login failed with message:', errorMessage);
        toast({
          title: "Login Failed",
          description: errorMessage,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Login catch error:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Login failed",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-elegant flex flex-col">
      {/* Mobile-first responsive layout */}
      <div className="flex-1 flex flex-col">
        {/* Logo and Company Info at Top Center */}
        <div className="flex flex-col items-center pt-6 sm:pt-8 pb-4 px-4">
          <div className="bg-card rounded-2xl p-6 shadow-elegant border border-border/50 mb-6">
            <img 
              src={smjLogo} 
              alt="SMJ Logo" 
              className="w-24 h-24 sm:w-32 sm:h-32 object-contain mx-auto mb-4"
            />
            <div className="text-center space-y-2">
              <h1 className="text-lg sm:text-xl font-bold bg-gradient-gold bg-clip-text text-transparent">
                ஸ்ரீ மீனாட்சி ஜுல்லரிஸ்
              </h1>
              <p className="text-base sm:text-lg font-semibold text-foreground">ஊத்தங்கரை</p>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">BIS 916 HUID Hallmark A/C Showroom</p>
              <p className="text-sm sm:text-base font-bold text-primary">📞 8300 422 822</p>
            </div>
          </div>
        </div>

        {/* Login Form */}
        <div className="flex-1 flex items-start justify-center px-4 pb-6">
          <Card className="w-full max-w-sm shadow-gold border-border/50 bg-card/95 backdrop-blur-sm">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-foreground">
                Sign in to your account
              </CardTitle>
            </CardHeader>
            <CardContent className="px-6">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="mobile" className="text-sm font-semibold text-foreground block">
                    Mobile Number
                  </label>
                  <Input
                    id="mobile"
                    type="tel"
                    placeholder="Enter mobile number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="h-11 text-base border-2 focus:border-primary transition-colors"
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-semibold text-foreground block">
                    Password
                  </label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 text-base border-2 focus:border-primary transition-colors"
                    disabled={isLoading}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full h-12 text-base font-semibold bg-gradient-gold hover:opacity-90 transition-opacity mt-6"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing In..." : "Sign In"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-4 px-4 bg-card/50 border-t border-border/30">
        <p className="text-xs sm:text-sm text-muted-foreground font-medium">
          #229/70-B, கிருஷ்ணகிரி மெயின் ரோடு.
        </p>
      </footer>
    </div>
  );
};