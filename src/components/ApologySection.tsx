import { Card } from "@/components/ui/card";

const ApologySection = () => {
  return (
    <section className="relative px-6 py-20 bg-background overflow-hidden">
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-1.5 h-1.5 bg-accent/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${20 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>
      
      <Card className="relative z-10 shadow-elegant p-6 sm:p-8 md:p-12 max-w-3xl mx-auto border-border/50">
        <div className="space-y-5 sm:space-y-6 text-foreground/90 leading-relaxed">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-6 sm:mb-8">
            My Apology
          </h2>
          
          <p className="text-sm sm:text-base md:text-lg">
            Salfa,
          </p>
          
          <p className="text-sm sm:text-base md:text-lg">
            I know I've hurt you, and there's no excuse for what I did. 
            Seeing you upset is one of the hardest things for me to bear. 
            You deserve so much better than the pain I've caused.
          </p>
          
          <p className="text-sm sm:text-base md:text-lg">
            You mean everything to me. Your presence in my life has made me 
            want to be a better person. I promise to learn from this mistake 
            and never repeat it.
          </p>
          
          <p className="text-sm sm:text-base md:text-lg font-medium">
            I'm truly sorry, and I love you deeply.
          </p>
        </div>
      </Card>
    </section>
  );
};

export default ApologySection;
