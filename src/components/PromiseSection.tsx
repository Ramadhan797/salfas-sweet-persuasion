import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

const promises = [
  "Akan lebih mendengarkan dan memahami perasaanmu",
  "Akan lebih perhatian dan peduli terhadap kebutuhanmu",
  "Akan lebih komunikatif dan terbuka denganmu",
  "Akan selalu berusaha membuat kamu bahagia",
  "Akan menjadi pacar yang lebih baik lagi untukmu"
];

const PromiseSection = () => {
  return (
    <section className="px-4 py-8">
      <Card className="glass-card shadow-romantic p-6 md:p-8 max-w-2xl mx-auto">
        <h2 className="font-playfair text-2xl md:text-3xl font-bold text-center mb-6 text-foreground">
          Janji-Janjiku Untukmu
        </h2>
        
        <div className="space-y-4">
          {promises.map((promise, index) => (
            <div 
              key={index}
              className="flex items-start gap-3 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-1 rounded-full bg-primary/10 flex-shrink-0 mt-1">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <p className="font-poppins text-foreground/90 leading-relaxed">
                {promise}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
          <p className="font-poppins text-center text-foreground/90 italic">
            "Aku tahu kesalahan tidak bisa diulang. Tapi aku berjanji akan terus 
            belajar menjadi lebih baik untukmu, Salfa."
          </p>
        </div>
      </Card>
    </section>
  );
};

export default PromiseSection;
