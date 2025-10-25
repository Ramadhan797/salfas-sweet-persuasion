import HeroSection from "@/components/HeroSection";
import ApologySection from "@/components/ApologySection";
import ReasonsSection from "@/components/ReasonsSection";
import PromiseSection from "@/components/PromiseSection";
import ForgivenessButton from "@/components/ForgivenessButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ApologySection />
      <ReasonsSection />
      <PromiseSection />
      <ForgivenessButton />
      
      <footer className="text-center py-8 px-6 bg-background border-t border-border/30">
        <p className="text-sm text-muted-foreground">
          Made with love for Salfa Farisca Difani
        </p>
      </footer>
    </div>
  );
};

export default Index;
