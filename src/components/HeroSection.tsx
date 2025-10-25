import { Heart } from "lucide-react";
import heroImage from "@/assets/romantic-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden px-4 pt-8 pb-12">
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="relative z-10 text-center space-y-6 animate-fade-in-up">
        <div className="inline-block animate-float">
          <Heart className="w-16 h-16 text-primary fill-primary mx-auto mb-4 drop-shadow-lg" />
        </div>
        
        <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground leading-tight">
          Untuk<br />
          <span className="text-5xl md:text-6xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Salfa Farisca Difani
          </span>
        </h1>
        
        <p className="font-poppins text-lg text-muted-foreground max-w-md mx-auto">
          Seseorang yang sangat special untukku
        </p>
      </div>
      
      {/* Floating hearts decoration */}
      <div className="absolute top-20 left-10 animate-float" style={{ animationDelay: '0s' }}>
        <Heart className="w-8 h-8 text-primary/30 fill-primary/30" />
      </div>
      <div className="absolute bottom-32 right-12 animate-float" style={{ animationDelay: '1s' }}>
        <Heart className="w-6 h-6 text-accent/30 fill-accent/30" />
      </div>
      <div className="absolute top-40 right-16 animate-float" style={{ animationDelay: '2s' }}>
        <Heart className="w-10 h-10 text-primary/20 fill-primary/20" />
      </div>
    </section>
  );
};

export default HeroSection;
