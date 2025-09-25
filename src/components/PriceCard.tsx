import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface PriceCardProps {
  title: string;
  price: number | null;
  isLoading: boolean;
  unit?: string;
  className?: string;
}

export const PriceCard = ({ title, price, isLoading, unit = "₹", className }: PriceCardProps) => {
  return (
    <Card className={cn("shadow-elegant hover:shadow-gold transition-all duration-300 border-border/50", className)}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground text-center">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="text-center">
          {isLoading ? (
            <div className="text-muted-foreground animate-pulse">Loading...</div>
          ) : (
            <div className="text-2xl font-bold bg-gradient-gold bg-clip-text text-transparent">
              {price !== null && price !== undefined ? `${unit}${price.toLocaleString()}` : 'N/A'}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};