import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto px-4 md:px-6">
      <div className="relative rounded-2xl gradient-primary p-10 md:p-16 text-center overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary-foreground/5 -translate-y-1/2 translate-x-1/2 blur-2xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-primary-foreground/5 translate-y-1/2 -translate-x-1/2 blur-2xl" />

        <div className="relative z-10 space-y-5 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
            Ready to Grow Your Investment?
          </h2>
          <p className="text-primary-foreground/80 text-lg">
            Join thousands of investors supporting sustainable agriculture in Africa while earning competitive returns.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Button size="lg" variant="secondary" className="text-base px-8" asChild>
              <Link to="/dashboard">
                Explore Farms <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <Link to="/farmers">Register as Farmer</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CTASection;
