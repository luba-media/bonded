import { useState } from "react";

interface Person {
  id: string;
  name: string;
  initial: string;
  category: string;
  context: "romantic" | "family" | "friend" | "work" | "ex" | "other";
  confidence: "low" | "medium" | "high";
}

interface RelationshipMapProps {
  people?: Person[];
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onPersonClick?: (person: Person) => void;
}

const contextColors = {
  romantic: "bg-pink-400",
  family: "bg-sky-400",
  friend: "bg-emerald-400",
  work: "bg-amber-400",
  ex: "bg-purple-400",
  other: "bg-slate-400",
};

const contextBorders = {
  romantic: "border-pink-400",
  family: "border-sky-400",
  friend: "border-emerald-400",
  work: "border-amber-400",
  ex: "border-purple-400",
  other: "border-slate-400",
};

const samplePeople: Person[] = [
  { id: "1", name: "Sarah", initial: "S", category: "Partner", context: "romantic", confidence: "high" },
  { id: "2", name: "Mom", initial: "M", category: "Parent", context: "family", confidence: "high" },
  { id: "3", name: "Jake", initial: "J", category: "Friend", context: "friend", confidence: "medium" },
  { id: "4", name: "Lisa", initial: "L", category: "Colleague", context: "work", confidence: "low" },
  { id: "5", name: "Dad", initial: "D", category: "Parent", context: "family", confidence: "high" },
  { id: "6", name: "Emma", initial: "E", category: "Friend", context: "friend", confidence: "medium" },
];

const RelationshipMap = ({ 
  people = samplePeople, 
  size = "md", 
  interactive = true,
  onPersonClick 
}: RelationshipMapProps) => {
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);

  const sizeClasses = {
    sm: { container: "h-48 w-48", center: "w-12 h-12 text-sm", node: "w-8 h-8 text-xs", orbit: 70 },
    md: { container: "h-72 w-72", center: "w-16 h-16 text-base", node: "w-10 h-10 text-sm", orbit: 100 },
    lg: { container: "h-96 w-96", center: "w-20 h-20 text-lg", node: "w-12 h-12 text-base", orbit: 140 },
  };

  const config = sizeClasses[size];

  const handlePersonClick = (person: Person) => {
    if (interactive) {
      setSelectedPerson(person);
      onPersonClick?.(person);
    }
  };

  return (
    <div className={`relative ${config.container} flex items-center justify-center`}>
      {/* Orbit rings */}
      <div className="absolute w-3/4 h-3/4 rounded-full border-2 border-dashed border-muted-foreground/20" />
      <div className="absolute w-full h-full rounded-full border-2 border-dashed border-muted-foreground/10" />

      {/* Center "You" node */}
      <div className={`relative z-20 ${config.center} rounded-full bg-gradient-to-br from-sage to-emerald-500 flex items-center justify-center shadow-glow`}>
        <span className="text-white font-display font-bold">You</span>
      </div>

      {/* Person nodes */}
      {people.map((person, index) => {
        const angle = (index / people.length) * 360;
        const radius = config.orbit;
        const x = Math.cos((angle * Math.PI) / 180) * radius;
        const y = Math.sin((angle * Math.PI) / 180) * radius;

        return (
          <button
            key={person.id}
            onClick={() => handlePersonClick(person)}
            className={`absolute z-10 ${config.node} rounded-full ${contextColors[person.context]} flex items-center justify-center shadow-card transition-all duration-300 ${
              interactive ? "hover:scale-110 hover:shadow-float cursor-pointer" : ""
            } ${selectedPerson?.id === person.id ? "ring-4 ring-white scale-110" : ""}`}
            style={{
              transform: `translate(${x}px, ${y}px)`,
            }}
            aria-label={`${person.name} - ${person.category}`}
          >
            <span className="text-white font-semibold">{person.initial}</span>
          </button>
        );
      })}

      {/* Selected person tooltip */}
      {selectedPerson && interactive && (
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 glass-card px-4 py-2 text-center animate-fade-up z-30">
          <p className="font-semibold text-foreground">{selectedPerson.name}</p>
          <p className="text-sm text-muted-foreground">{selectedPerson.category}</p>
        </div>
      )}
    </div>
  );
};

export default RelationshipMap;
