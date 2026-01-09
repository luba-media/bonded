import { Compass, Network, Sparkles } from "lucide-react";

const benefits = [
  {
    icon: Compass,
    title: "Your Natural Style",
    description: "Understand how you naturally communicate, process emotions, and show up in relationships. No judgment—just clarity.",
    gradient: "from-sage to-emerald-500",
    bgColor: "bg-sage-light",
  },
  {
    icon: Network,
    title: "Map Your People",
    description: "Visualize your relationship network with you at the center. See patterns across romantic, family, friend, and work connections.",
    gradient: "from-sky to-sky",
    bgColor: "bg-sky-light",
  },
  {
    icon: Sparkles,
    title: "Get Actionable Insights",
    description: "Receive personalized scripts for tricky conversations, daily micro-actions, and progress tracking over time.",
    gradient: "from-coral to-peach",
    bgColor: "bg-coral-light",
  },
];

const BenefitsSection = () => {
  return (
    <section id="features" className="py-20 md:py-32 gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Everything you need to grow closer
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Bonded gives you the tools to understand yourself and others on a deeper level.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="glass-card p-8 hover:shadow-float transition-all duration-300 hover:-translate-y-2 animate-fade-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className={`w-16 h-16 rounded-2xl ${benefit.bgColor} flex items-center justify-center mb-6`}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center`}>
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
