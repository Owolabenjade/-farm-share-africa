import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FarmInvestmentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  farm: {
    name: string;
    tokenPrice: number;
    crop: string;
    expectedROI: number;
  } | null;
}

const FarmInvestmentModal = ({ open, onOpenChange, farm }: FarmInvestmentModalProps) => {
  const [tokens, setTokens] = useState(1);
  if (!farm) return null;

  const total = tokens * farm.tokenPrice;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display">Invest in {farm.name}</DialogTitle>
          <DialogDescription>
            Purchase farm tokens at ${farm.tokenPrice} each. Expected ROI: {farm.expectedROI}%.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="tokens">Number of Tokens</Label>
            <Input
              id="tokens"
              type="number"
              min={1}
              value={tokens}
              onChange={(e) => setTokens(Math.max(1, parseInt(e.target.value) || 1))}
            />
          </div>
          <div className="flex justify-between items-center rounded-lg bg-secondary/60 px-4 py-3">
            <span className="text-sm text-muted-foreground">Total Investment</span>
            <span className="text-lg font-bold text-primary">${total.toLocaleString()}</span>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button className="gradient-primary border-0">Confirm Purchase</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default FarmInvestmentModal;
