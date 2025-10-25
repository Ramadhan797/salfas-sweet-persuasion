import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const ForgivenessButton = () => {
  const [forgiven, setForgiven] = useState(false);

  const handleForgive = () => {
    setForgiven(true);
    toast({
      title: "Thank you ❤️",
      description: "I promise to be better for you",
    });
  };

  return (
    <section className="relative px-6 py-20 pb-24 bg-secondary/30 overflow-hidden">
      {/* Animated gradient waves */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/20 to-transparent animate-pulse" style={{ animationDuration: '10s' }} />
      </div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-1 h-1 bg-foreground/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 max-w-md mx-auto text-center space-y-6 sm:space-y-8">
        {!forgiven ? (
          <>
            <p className="text-sm sm:text-base md:text-lg text-foreground/60 px-4">
              If you've read everything...
            </p>
            <Button
              onClick={handleForgive}
              size="lg"
              className="gradient-dark text-white font-medium text-sm sm:text-base px-8 sm:px-10 py-5 sm:py-6 rounded-lg shadow-elegant hover:shadow-xl transition-all duration-300 w-full max-w-xs hover:scale-105"
            >
              I Forgive You
            </Button>
          </>
        ) : (
          <div className="space-y-5 sm:space-y-6 animate-fade-in px-4">
            <div className="text-5xl sm:text-6xl">❤️</div>
            <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Thank You
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-foreground/70">
              I'll keep my promises and be better for you
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ForgivenessButton;
