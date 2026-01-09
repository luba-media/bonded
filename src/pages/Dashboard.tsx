import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Heart, Plus, Map, CheckCircle2, Flame, ArrowRight, LogOut } from "lucide-react";
import RelationshipMap from "@/components/RelationshipMap";
import { toast } from "sonner";
import type { User } from "@supabase/supabase-js";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
        setLoading(false);
        if (!session?.user) {
          navigate("/auth");
        }
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
      if (!session?.user) {
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  const todayAction = {
    title: "Express appreciation",
    description: "Tell someone why you're grateful for them today",
    person: "Sarah",
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-white/80 dark:bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sage to-emerald-500 flex items-center justify-center shadow-soft">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold text-foreground">Bonded</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link to="/dashboard" className="text-foreground font-medium">Dashboard</Link>
              <Link to="/map" className="text-muted-foreground hover:text-foreground transition-colors">Map</Link>
              <Link to="/habits" className="text-muted-foreground hover:text-foreground transition-colors">Habits</Link>
            </nav>

            <div className="flex items-center gap-3">
              <Button variant="hero" size="sm" className="gap-2">
                <Plus className="w-4 h-4" />
                Add Person
              </Button>
              <Button variant="ghost" size="icon" onClick={handleLogout} aria-label="Log out">
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">
            Welcome back{user?.user_metadata?.display_name ? `, ${user.user_metadata.display_name}` : ""}! 👋
          </h1>
          <p className="text-muted-foreground">Here's what's happening in your relationships today.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Today's Action */}
          <div className="lg:col-span-2">
            <div className="glass-card p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-lg font-display font-bold text-foreground mb-1">Today's Tiny Action</h2>
                  <p className="text-sm text-muted-foreground">Small steps lead to big changes</p>
                </div>
                <div className="flex items-center gap-1 text-coral">
                  <Flame className="w-5 h-5" />
                  <span className="font-bold">3</span>
                </div>
              </div>

              <div className="bg-sage-light rounded-xl p-4 mb-4">
                <p className="font-semibold text-foreground mb-1">{todayAction.title}</p>
                <p className="text-sm text-muted-foreground mb-2">{todayAction.description}</p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-sage bg-white/80 px-2 py-1 rounded-full">
                  For {todayAction.person}
                </span>
              </div>

              <Button variant="outline" className="w-full gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Mark Complete
              </Button>
            </div>

            {/* Recent People */}
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-display font-bold text-foreground">Your People</h2>
                <Button variant="ghost" size="sm" className="gap-2">
                  View all
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-3">
                {[
                  { name: "Sarah", category: "Partner", context: "romantic", confidence: "high" },
                  { name: "Mom", category: "Parent", context: "family", confidence: "high" },
                  { name: "Jake", category: "Friend", context: "friend", confidence: "medium" },
                ].map((person) => (
                  <div key={person.name} className="flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                        person.context === "romantic" ? "bg-pink-400" :
                        person.context === "family" ? "bg-sky-400" : "bg-emerald-400"
                      }`}>
                        {person.name[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{person.name}</p>
                        <p className="text-sm text-muted-foreground">{person.category}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      person.confidence === "high" ? "bg-emerald-100 text-emerald-700" :
                      person.confidence === "medium" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-700"
                    }`}>
                      {person.confidence === "high" ? "Strong insights" : person.confidence === "medium" ? "Growing" : "Just started"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Relationship Map Preview */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-display font-bold text-foreground">Your Map</h2>
              <Link to="/map">
                <Button variant="ghost" size="sm" className="gap-2">
                  <Map className="w-4 h-4" />
                  Full Map
                </Button>
              </Link>
            </div>

            <div className="flex justify-center">
              <RelationshipMap size="sm" interactive={false} />
            </div>

            <div className="mt-6 pt-4 border-t border-border">
              <p className="text-sm text-center text-muted-foreground">
                6 people • 3 contexts
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
