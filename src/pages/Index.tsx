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
      
      <footer className="text-center py-8 px-4">
        <p className="font-poppins text-sm text-muted-foreground">
          Dibuat dengan ❤️ khusus untuk Salfa Farisca Difani
        </p>
      </footer>
    </div>
  );
};

export default Index;
