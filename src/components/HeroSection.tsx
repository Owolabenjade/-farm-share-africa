import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center gradient-hero overflow-hidden">
    {/* Floating decorations */}
    <div className="absolute top-20 right-[10%] animate-float opacity-20">
      <Leaf className="h-16 w-16 text-primary" />
    </div>
    <div className="absolute bottom-32 left-[8%] animate-float opacity-15" style={{ animationDelay: "1s" }}>
      <TrendingUp className="h-12 w-12 text-accent" />
    </div>
    <div className="absolute top-1/3 right-[25%] h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
    <div className="absolute bottom-1/4 left-[15%] h-48 w-48 rounded-full bg-accent/5 blur-3xl" />

    <div className="container mx-auto px-4 md:px-6 pt-24 pb-16">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary animate-fade-in">
          <Leaf className="h-3.5 w-3.5" /> Built on Hedera Blockchain
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-tight text-foreground animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          Invest in Africa's{" "}
          <span className="text-gradient">Agricultural</span>{" "}
          Future
        </h1>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Own fractional shares of verified farms across Africa. Earn real returns while empowering
          local farmers through blockchain-powered transparency.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <Button size="lg" className="gradient-primary border-0 text-base px-8" asChild>
            <Link to="/dashboard">
              Start Investing <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="text-base px-8" asChild>
            <Link to="/about">Learn More</Link>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
