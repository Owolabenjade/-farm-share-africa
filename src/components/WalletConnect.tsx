import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";

const WalletConnect = () => (
  <Button variant="outline" size="sm" className="gap-2">
    <Wallet className="h-4 w-4" />
    Connect Wallet
  </Button>
);

export default WalletConnect;
