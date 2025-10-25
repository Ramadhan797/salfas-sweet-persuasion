const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-animated" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-2 h-2 bg-white/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>
      
      {/* Geometric shapes */}
      <div className="absolute top-1/4 left-10 w-64 h-64 border border-white/5 rounded-full animate-spin" style={{ animationDuration: '30s' }} />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 border border-accent/10 rounded-full animate-spin" style={{ animationDuration: '40s', animationDirection: 'reverse' }} />
      
      <div className="relative z-10 text-center space-y-8 max-w-3xl animate-slide-up">
        <div className="space-y-4">
          <p className="text-sm md:text-base text-white/60 tracking-[0.3em] uppercase font-light">
            Dear
          </p>
          
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight">
            Salfa Farisca<br />Difani
          </h1>
        </div>
        
        <div className="h-px w-24 mx-auto bg-gradient-accent" />
        
        <p className="text-base md:text-lg text-white/70 font-light leading-relaxed max-w-xl mx-auto">
          I know I've made mistakes, and I'm truly sorry.
          This is my sincere apology to you.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
