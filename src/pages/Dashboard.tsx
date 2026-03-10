import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FarmCard from "@/components/FarmCard";
import FarmInvestmentModal from "@/components/FarmInvestmentModal";
import WalletConnect from "@/components/WalletConnect";
import { farms, investments } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrendingUp, Wallet, Leaf, Calendar } from "lucide-react";

const Dashboard = () => {
  const [selectedFarm, setSelectedFarm] = useState<typeof farms[0] | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [cropFilter, setCropFilter] = useState("all");

  const totalInvested = investments.reduce((s, i) => s + i.invested, 0);
  const totalValue = investments.reduce((s, i) => s + i.currentValue, 0);
  const crops = [...new Set(farms.map((f) => f.crop))];
  const filtered = cropFilter === "all" ? farms : farms.filter((f) => f.crop === cropFilter);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20 pb-12">
        <div className="container mx-auto px-4 md:px-6">
          {/* Top bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground text-sm mt-1">Manage your farm investments</p>
            </div>
            <WalletConnect />
          </div>

          {/* Summary cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Invested", value: `$${totalInvested.toLocaleString()}`, icon: Wallet, color: "text-primary" },
              { label: "Portfolio Value", value: `$${totalValue.toLocaleString()}`, icon: TrendingUp, color: "text-primary" },
              { label: "Active Farms", value: String(investments.length), icon: Leaf, color: "text-accent" },
              { label: "Next Harvest", value: "Jul 2026", icon: Calendar, color: "text-muted-foreground" },
            ].map((c) => (
              <Card key={c.label} className="glass border-border/40">
                <CardContent className="pt-5 flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <c.icon className={`h-5 w-5 ${c.color}`} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{c.label}</p>
                    <p className="text-xl font-bold text-foreground">{c.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="farms" className="space-y-6">
            <TabsList>
              <TabsTrigger value="farms">Available Farms</TabsTrigger>
              <TabsTrigger value="portfolio">My Portfolio</TabsTrigger>
            </TabsList>

            <TabsContent value="farms">
              <div className="flex justify-between items-center mb-5">
                <p className="text-sm text-muted-foreground">{filtered.length} farms available</p>
                <Select value={cropFilter} onValueChange={setCropFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="All Crops" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Crops</SelectItem>
                    {crops.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((farm) => (
                  <FarmCard
                    key={farm.id}
                    {...farm}
                    onInvest={() => { setSelectedFarm(farm); setModalOpen(true); }}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="portfolio">
              <div className="space-y-4">
                {investments.map((inv) => (
                  <Card key={inv.farmId} className="glass border-border/40">
                    <CardContent className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h4 className="font-sans font-semibold text-foreground">{inv.farmName}</h4>
                        <div className="flex gap-2 text-xs text-muted-foreground">
                          <span>{inv.tokens} tokens</span>
                          <span>·</span>
                          <span>Invested ${inv.invested}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm font-semibold text-foreground">${inv.currentValue}</p>
                          <Badge variant="secondary" className="text-xs">
                            +{inv.roi}% ROI
                          </Badge>
                        </div>
                        <Progress value={inv.roi * 4} className="w-20 h-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />

      <FarmInvestmentModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        farm={selectedFarm}
      />
    </div>
  );
};

export default Dashboard;
