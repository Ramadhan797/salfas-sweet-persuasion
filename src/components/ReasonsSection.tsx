const reasons = [
  {
    number: "01",
    title: "Your Smile",
    description: "The way your smile lights up even the darkest days"
  },
  {
    number: "02",
    title: "Your Care",
    description: "How you always know exactly what I need, even before I do"
  },
  {
    number: "03",
    title: "Your Laugh",
    description: "The sound that makes everything feel right in the world"
  },
  {
    number: "04",
    title: "Your Presence",
    description: "Simply being near you makes life infinitely better"
  }
];

const ReasonsSection = () => {
  return (
    <section className="relative px-6 py-20 bg-secondary/30 overflow-hidden">
      {/* Subtle gradient animation */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent animate-pulse" style={{ animationDuration: '8s' }} />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-2 h-2 bg-foreground/5 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${25 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 max-w-3xl mx-auto">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 sm:mb-16 text-foreground">
          Why You Matter
        </h2>
        
        <div className="space-y-10 sm:space-y-12">
          {reasons.map((reason, index) => (
            <div 
              key={index} 
              className="group animate-slide-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex gap-4 sm:gap-6 items-start">
                <div className="text-4xl sm:text-6xl md:text-7xl font-bold text-accent/20 group-hover:text-accent/40 transition-colors duration-500 leading-none">
                  {reason.number}
                </div>
                <div className="flex-1 pt-1 sm:pt-2">
                  <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-2 sm:mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-foreground/70 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
              {index < reasons.length - 1 && (
                <div className="h-px bg-border/50 mt-10 sm:mt-12" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReasonsSection;
