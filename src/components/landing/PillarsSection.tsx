import { Heart, MessageCircle, Lightbulb, Users, Zap, Shield } from "lucide-react";

const orbitIcons = [
  { icon: Heart, color: "text-coral", delay: 0, duration: 20 },
  { icon: MessageCircle, color: "text-sky", delay: 3, duration: 22 },
  { icon: Lightbulb, color: "text-peach", delay: 6, duration: 18 },
  { icon: Users, color: "text-lavender", delay: 9, duration: 24 },
  { icon: Zap, color: "text-mint", delay: 12, duration: 21 },
  { icon: Shield, color: "text-sage", delay: 15, duration: 23 },
];

const PillarsSection = () => {
  return (
    <section className="py-20 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Three Pillars for Connection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Build stronger bonds through self-awareness, understanding others, and intentional action.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Animated orbit visualization */}
          <div className="relative h-80 md:h-96 flex items-center justify-center order-2 md:order-1">
            {/* Orbit rings */}
            <div className="absolute w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-dashed border-sage/20" />
            <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full border-2 border-dashed border-sky/20" />
            
            {/* Center "You" node */}
            <div className="relative z-10 w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-sage to-emerald-500 flex items-center justify-center shadow-glow">
              <span className="text-white font-display font-bold text-lg md:text-xl">You</span>
            </div>

            {/* Orbiting icons */}
            {orbitIcons.map((item, index) => (
              <div
                key={index}
                className="absolute w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-card flex items-center justify-center"
                style={{
                  animation: `orbit ${item.duration}s linear infinite`,
                  animationDelay: `-${item.delay}s`,
                  ["--orbit-radius" as string]: index % 2 === 0 ? "100px" : "150px",
                }}
              >
                <item.icon className={`w-5 h-5 md:w-6 md:h-6 ${item.color}`} />
              </div>
            ))}
          </div>

          {/* Pillars list */}
          <div className="space-y-8 order-1 md:order-2">
            <div className="glass-card p-6 hover:shadow-float transition-shadow duration-300">
              <h3 className="text-2xl font-display font-bold text-sage mb-2">Know Yourself</h3>
              <p className="text-muted-foreground">
                Discover your natural communication style, emotional patterns, and relationship needs through our personalized assessments.
              </p>
            </div>

            <div className="glass-card p-6 hover:shadow-float transition-shadow duration-300">
              <h3 className="text-2xl font-display font-bold text-sky mb-2">Understand Others</h3>
              <p className="text-muted-foreground">
                See how the people in your life communicate, what they need, and where your styles naturally align or differ.
              </p>
            </div>

            <div className="glass-card p-6 hover:shadow-float transition-shadow duration-300">
              <h3 className="text-2xl font-display font-bold text-coral mb-2">Take Action</h3>
              <p className="text-muted-foreground">
                Get concrete scripts, tiny daily habits, and personalized strategies to strengthen every relationship that matters.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PillarsSection;
