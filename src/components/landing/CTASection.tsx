import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";

const CTASection = () => {
  return (
    <section id="quiz" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sage/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-coral/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-sage to-emerald-500 flex items-center justify-center shadow-glow animate-float">
            <Heart className="w-10 h-10 text-white" />
          </div>

          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            You're not broken.{" "}
            <span className="text-gradient">You're learning a new lens.</span>
          </h2>

          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Understanding relationships isn't about fixing what's wrong. It's about seeing what's possible. Start your journey today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/quiz">
              <Button variant="hero" size="xl">
                Take the Free Quiz
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/auth">
              <Button variant="outline" size="xl">
                Create Your Account
              </Button>
            </Link>
          </div>

          <p className="text-sm text-muted-foreground mt-6">
            No credit card required • Takes only 5 minutes • 100% private
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
