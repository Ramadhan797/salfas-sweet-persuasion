const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20">
      {/* Dark gradient background */}
      <div className="absolute inset-0 gradient-dark" />
      
      {/* Subtle accent gradient overlay */}
      <div className="absolute inset-0 opacity-10 gradient-accent" />
      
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
