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
    <section className="px-6 py-20 pb-24 bg-secondary/30">
      <div className="max-w-md mx-auto text-center space-y-8">
        {!forgiven ? (
          <>
            <p className="text-base md:text-lg text-foreground/60">
              If you've read everything...
            </p>
            <Button
              onClick={handleForgive}
              size="lg"
              className="gradient-dark text-white font-medium text-base px-10 py-6 rounded-lg shadow-elegant hover:shadow-xl transition-all duration-300 w-full max-w-xs hover:scale-105"
            >
              I Forgive You
            </Button>
          </>
        ) : (
          <div className="space-y-6 animate-fade-in">
            <div className="text-6xl">❤️</div>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Thank You
            </h3>
            <p className="text-base md:text-lg text-foreground/70">
              I'll keep my promises and be better for you
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ForgivenessButton;
