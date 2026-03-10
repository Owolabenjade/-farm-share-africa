import { Card, CardContent } from "@/components/ui/card";
import { features } from "@/data/mockData";
import { Layers, LineChart, Users, Shield, type LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = { Layers, LineChart, Users, Shield };

const FeaturesSection = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Why <span className="text-gradient">FarmShare</span>?
        </h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          A new way to invest in agriculture — transparent, accessible, and impactful.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => {
          const Icon = iconMap[f.icon];
          return (
            <Card
              key={f.title}
              className="group glass border-border/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <CardContent className="pt-6 text-center space-y-3">
                <div className="mx-auto h-12 w-12 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-sans font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
