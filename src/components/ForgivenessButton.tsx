import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Heart, PartyPopper } from "lucide-react";
import { toast } from "sonner";

const ForgivenessButton = () => {
  const [forgiven, setForgiven] = useState(false);

  const handleForgive = () => {
    setForgiven(true);
    toast.success("Terima kasih sayang! ❤️", {
      description: "Aku janji akan jadi yang terbaik untukmu!",
      duration: 5000,
    });
  };

  return (
    <section className="px-4 py-12 pb-16">
      <div className="max-w-md mx-auto text-center space-y-6">
        {!forgiven ? (
          <>
            <p className="font-poppins text-lg text-foreground/80">
              Kalau kamu sudah membaca semuanya...
            </p>
            <Button
              onClick={handleForgive}
              size="lg"
              className="gradient-romantic text-white font-poppins font-semibold text-lg px-8 py-6 rounded-full shadow-romantic hover:scale-105 transition-all duration-300 w-full max-w-xs"
            >
              <Heart className="mr-2 h-6 w-6 fill-white" />
              Maafkan Aku Ya Sayang
            </Button>
          </>
        ) : (
          <div className="animate-scale-in space-y-4">
            <PartyPopper className="w-20 h-20 text-primary mx-auto animate-float" />
            <h3 className="font-playfair text-3xl font-bold text-primary">
              Terima Kasih! ❤️
            </h3>
            <p className="font-poppins text-foreground/80">
              Aku akan terus berusaha jadi yang terbaik untukmu!
            </p>
            <div className="flex gap-2 justify-center flex-wrap">
              <Heart className="w-6 h-6 text-primary fill-primary animate-float" style={{ animationDelay: '0s' }} />
              <Heart className="w-6 h-6 text-accent fill-accent animate-float" style={{ animationDelay: '0.2s' }} />
              <Heart className="w-6 h-6 text-primary fill-primary animate-float" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ForgivenessButton;
