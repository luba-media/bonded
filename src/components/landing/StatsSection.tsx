import { Users, Heart, Clock, Shield } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "2M+",
    label: "Relationships analysed",
  },
  {
    icon: Heart,
    value: "94%",
    label: "Feel more understood",
  },
  {
    icon: Clock,
    value: "5 min",
    label: "To your first insight",
  },
  {
    icon: Shield,
    value: "100%",
    label: "Private and secure",
  },
];

const StatsSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="glass-card p-6 text-center animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-sage-light flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-sage" />
              </div>
              <div className="text-3xl md:text-4xl font-display font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
