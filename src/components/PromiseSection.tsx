import { Card } from "@/components/ui/card";

const promises = [
  "Listen to you more attentively and understand your feelings",
  "Be more considerate of your needs and emotions",
  "Communicate openly and honestly with you",
  "Always strive to make you happy",
  "Become a better partner for you every day"
];

const PromiseSection = () => {
  return (
    <section className="relative px-6 py-20 bg-background overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute bottom-20 left-10 w-60 h-60 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s', animationDelay: '2s' }} />
      </div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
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
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10 text-foreground">
          My Promises
        </h2>
        
        <div className="space-y-5 sm:space-y-6">
          {promises.map((promise, index) => (
            <div 
              key={index}
              className="flex gap-4 items-start animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 sm:mt-2.5 flex-shrink-0" />
              <p className="text-sm sm:text-base md:text-lg text-foreground/80 leading-relaxed">
                {promise}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-border/50">
          <p className="text-sm sm:text-base md:text-lg text-foreground/70 italic leading-relaxed">
            "I know mistakes can't be undone, but I promise to keep learning 
            and growing to be the person you deserve, Salfa."
          </p>
        </div>
      </Card>
    </section>
  );
};

export default PromiseSection;
