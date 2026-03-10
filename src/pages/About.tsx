import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatCard from "@/components/StatCard";
import { stats } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Globe, Link as LinkIcon, ShieldCheck, Zap, BarChart3 } from "lucide-react";

const blockchainBenefits = [
  { icon: ShieldCheck, title: "Immutable Records", desc: "Every transaction and farm milestone is permanently recorded on-chain." },
  { icon: Zap, title: "Instant Settlement", desc: "Hedera's 3-5 second finality means your investments settle almost instantly." },
  { icon: LinkIcon, title: "Full Transparency", desc: "Verify fund flows, yields, and distributions through public ledger queries." },
  { icon: Globe, title: "Carbon Negative", desc: "Hedera offsets more carbon than it uses — perfect for sustainable agriculture." },
  { icon: BarChart3, title: "Low Fees", desc: "Transactions cost fractions of a cent, maximizing capital reaching farmers." },
  { icon: Leaf, title: "Smart Contracts", desc: "Automated profit distribution through audited Hedera smart contracts." },
];

const About = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1 pt-16">
      {/* Hero */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center space-y-5">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground animate-fade-in-up">
            Bridging <span className="text-gradient">Capital</span> &{" "}
            <span className="text-gradient">Community</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            FarmShare Africa connects global investors with African smallholder farmers,
            creating a transparent marketplace where both sides thrive through blockchain-powered fractional ownership.
          </p>
        </div>
      </section>

      {/* How it works split */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-display font-bold text-center mb-12 text-foreground">
            Two Sides, One <span className="text-gradient">Mission</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="glass border-primary/20 hover:shadow-lg transition-all">
              <CardContent className="pt-6 space-y-4">
                <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <h3 className="font-sans text-xl font-semibold text-foreground">For Investors</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2"><span className="text-primary">✓</span> Browse verified farm projects with projected ROI</li>
                  <li className="flex gap-2"><span className="text-primary">✓</span> Purchase fractional tokens starting from $15</li>
                  <li className="flex gap-2"><span className="text-primary">✓</span> Track real-time growth and harvest milestones</li>
                  <li className="flex gap-2"><span className="text-primary">✓</span> Receive automatic profit distribution to your wallet</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass border-accent/20 hover:shadow-lg transition-all">
              <CardContent className="pt-6 space-y-4">
                <div className="h-12 w-12 rounded-xl bg-accent flex items-center justify-center text-accent-foreground">
                  <Leaf className="h-6 w-6" />
                </div>
                <h3 className="font-sans text-xl font-semibold text-foreground">For Farmers</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2"><span className="text-accent">✓</span> Access direct funding without intermediaries</li>
                  <li className="flex gap-2"><span className="text-accent">✓</span> Register your farm in minutes with simple verification</li>
                  <li className="flex gap-2"><span className="text-accent">✓</span> Get fair compensation tied to actual yields</li>
                  <li className="flex gap-2"><span className="text-accent">✓</span> Build reputation through on-chain track record</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Blockchain benefits */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-display font-bold text-center mb-4 text-foreground">
            Powered by <span className="text-gradient">Hedera</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
            Enterprise-grade blockchain ensures security, speed, and sustainability.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {blockchainBenefits.map((b, i) => (
              <Card key={b.title} className="glass hover:shadow-md transition-all animate-fade-in-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <CardContent className="pt-6 flex gap-4">
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <b.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-sm text-foreground">{b.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{b.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact stats */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-display font-bold text-center mb-10 text-foreground">
            Our <span className="text-gradient">Impact</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <StatCard value={stats.countriesServed} label="Countries" />
            <StatCard value={stats.farmersSupported} label="Farmers Supported" suffix="+" />
            <StatCard value={stats.totalFunded / 1000} label="Capital Deployed" prefix="$" suffix="K" />
            <StatCard value={stats.totalInvestors} label="Global Investors" suffix="+" />
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default About;
