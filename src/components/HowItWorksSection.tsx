import { howItWorks } from "@/data/mockData";

const HowItWorksSection = () => (
  <section className="py-20 bg-secondary/30">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          How It <span className="text-gradient">Works</span>
        </h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          From browsing to earning — in four simple steps.
        </p>
      </div>

      <div className="max-w-3xl mx-auto relative">
        {/* Vertical line */}
        <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-10">
          {howItWorks.map((step, i) => (
            <div
              key={step.step}
              className="relative flex gap-5 md:gap-7 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="relative z-10 flex h-12 w-12 md:h-16 md:w-16 shrink-0 items-center justify-center rounded-full gradient-primary text-primary-foreground font-display text-lg md:text-xl font-bold shadow-lg">
                {step.step}
              </div>
              <div className="pt-1 md:pt-3">
                <h3 className="font-sans font-semibold text-lg text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
