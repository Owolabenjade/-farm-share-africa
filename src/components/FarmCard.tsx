import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

interface FarmCardProps {
  name: string;
  location: string;
  country: string;
  crop: string;
  targetFunding: number;
  currentFunding: number;
  tokenPrice: number;
  expectedROI: number;
  status: "active" | "funded";
  onInvest?: () => void;
}

const FarmCard = ({
  name, location, country, crop, targetFunding, currentFunding,
  tokenPrice, expectedROI, status, onInvest,
}: FarmCardProps) => {
  const progress = Math.round((currentFunding / targetFunding) * 100);
  const isFunded = status === "funded";

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-border/60">
      {/* Image placeholder */}
      <div className="relative h-44 gradient-primary overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-primary-foreground/30">
          <span className="text-6xl">{country}</span>
        </div>
        <Badge
          className={`absolute top-3 right-3 ${
            isFunded
              ? "bg-accent text-accent-foreground border-0"
              : "bg-primary text-primary-foreground border-0"
          }`}
        >
          {isFunded ? "Fully Funded" : "Active"}
        </Badge>
        <Badge variant="secondary" className="absolute top-3 left-3 border-0">
          {crop}
        </Badge>
      </div>

      <CardHeader className="pb-2">
        <h3 className="font-display text-lg font-semibold leading-tight group-hover:text-primary transition-colors">
          {name}
        </h3>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          {location}
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div>
          <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
            <span>${currentFunding.toLocaleString()} raised</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-md bg-secondary/60 px-3 py-2 text-center">
            <div className="text-xs text-muted-foreground">Token Price</div>
            <div className="text-sm font-semibold text-foreground">${tokenPrice}</div>
          </div>
          <div className="rounded-md bg-secondary/60 px-3 py-2 text-center">
            <div className="text-xs text-muted-foreground">Expected ROI</div>
            <div className="text-sm font-semibold text-primary">{expectedROI}%</div>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          className={`w-full ${isFunded ? "" : "gradient-primary border-0"}`}
          variant={isFunded ? "outline" : "default"}
          disabled={isFunded}
          onClick={onInvest}
        >
          {isFunded ? "Fully Funded" : "Invest Now"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default FarmCard;
