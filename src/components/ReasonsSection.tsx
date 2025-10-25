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
    <section className="px-6 py-20 bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-16 text-foreground">
          Why You Matter
        </h2>
        
        <div className="space-y-12">
          {reasons.map((reason, index) => (
            <div 
              key={index} 
              className="group animate-slide-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex gap-6 items-start">
                <div className="text-6xl md:text-7xl font-bold text-accent/20 group-hover:text-accent/40 transition-colors duration-500">
                  {reason.number}
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-base md:text-lg text-foreground/70 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
              {index < reasons.length - 1 && (
                <div className="h-px bg-border/50 mt-12" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReasonsSection;
