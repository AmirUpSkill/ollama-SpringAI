import { Sparkles, Zap, Brain, MessageSquare, Code, Lightbulb } from 'lucide-react';

const examples = [
  "Earth's rotation is slowing down",
  "Your Brain Has a Delete Button", 
  "You can start a fire with ice",
  "Tetris Can Reduce Anxiety",
  "Cacao Beans Were Once Cash"
];

interface WelcomeScreenProps {
  onExampleClick: (text: string) => void;
}

export function WelcomeScreen({ onExampleClick }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center animate-fade-in">
      {/* Example conversation starters */}
      <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
        {examples.map((example, index) => (
          <button
            key={index}
            onClick={() => onExampleClick(example)}
            className="group relative px-4 py-3 rounded-full border border-border bg-card hover:bg-muted/50 hover:border-primary/50 transition-all hover-scale text-sm text-muted-foreground hover:text-foreground"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary/60 group-hover:bg-primary transition-colors" />
              <span>{example}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}