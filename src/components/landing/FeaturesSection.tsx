import { Check, Network, Lightbulb, Calendar, MessageSquare, TrendingUp, Shield } from "lucide-react";

const features = [
  { icon: Network, text: "Visual relationship map with you at the centre" },
  { icon: Lightbulb, text: "Personalized insights for each relationship" },
  { icon: Calendar, text: "Daily tiny actions to track and practice" },
  { icon: MessageSquare, text: "Communication scripts for tricky moments" },
  { icon: TrendingUp, text: "Progress tracking over time" },
  { icon: Shield, text: "100% private and secure" },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 md:py-32 gradient-hero">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Everything included
            </h2>
            <p className="text-lg text-muted-foreground">
              All the tools you need to nurture your relationships.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={feature.text}
                className="glass-card p-5 flex items-center gap-4 animate-fade-up hover:shadow-card transition-shadow duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-xl bg-sage-light flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-sage" />
                </div>
                <span className="text-foreground font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
