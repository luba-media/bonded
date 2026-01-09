import { ClipboardCheck, UserPlus, Eye, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Take the Quiz",
    description: "Complete a 2-minute personal assessment. Answer honestly—there are no wrong answers, just insights waiting to be discovered.",
    color: "text-sage",
    bgColor: "bg-sage-light",
  },
  {
    number: "02",
    icon: UserPlus,
    title: "Add Someone Who Matters",
    description: "Add a partner, friend, family member, or colleague. Tell us about them and how well you know each other.",
    color: "text-sky",
    bgColor: "bg-sky-light",
  },
  {
    number: "03",
    icon: Eye,
    title: "See Your Insights",
    description: "Get a personalized breakdown of your compatibility, potential friction points, and actionable tips to strengthen your bond.",
    color: "text-coral",
    bgColor: "bg-coral-light",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            How it works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to understanding your relationships better.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connection line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sage via-sky to-coral hidden md:block transform -translate-x-1/2" />

            <div className="space-y-12 md:space-y-16">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${
                    index % 2 === 1 ? "md:flex-row-reverse" : ""
                  } animate-fade-up`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Step number bubble */}
                  <div className="absolute left-0 md:left-1/2 md:transform md:-translate-x-1/2 z-10">
                    <div className={`w-16 h-16 rounded-full ${step.bgColor} flex items-center justify-center border-4 border-background shadow-card`}>
                      <span className={`text-lg font-display font-bold ${step.color}`}>{step.number}</span>
                    </div>
                  </div>

                  {/* Content card */}
                  <div className={`ml-24 md:ml-0 md:w-5/12 ${index % 2 === 1 ? "md:mr-auto" : "md:ml-auto"}`}>
                    <div className="glass-card p-6 hover:shadow-float transition-shadow duration-300">
                      <div className={`w-12 h-12 rounded-xl ${step.bgColor} flex items-center justify-center mb-4`}>
                        <step.icon className={`w-6 h-6 ${step.color}`} />
                      </div>
                      <h3 className="text-xl font-display font-bold text-foreground mb-2">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <Link to="/quiz">
            <Button variant="hero" size="xl">
              Get Started Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
