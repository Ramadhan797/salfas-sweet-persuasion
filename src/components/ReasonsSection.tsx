import { Card } from "@/components/ui/card";
import { Sparkles, Heart, Smile, Star } from "lucide-react";

const reasons = [
  {
    icon: Heart,
    title: "Senyummu",
    description: "Senyummu adalah hal pertama yang membuat hari-hariku lebih indah"
  },
  {
    icon: Sparkles,
    title: "Perhatianmu",
    description: "Cara kamu peduli dan memperhatikanku membuat aku merasa istimewa"
  },
  {
    icon: Smile,
    title: "Tawamu",
    description: "Tawa kamu yang manis selalu berhasil membuat suasana jadi lebih ceria"
  },
  {
    icon: Star,
    title: "Kehadiranmu",
    description: "Kehadiranmu di hidupku membuat segalanya terasa lebih bermakna"
  }
];

const ReasonsSection = () => {
  return (
    <section className="px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-center mb-8 text-foreground">
          Kenapa Aku Sayang Banget Sama Kamu
        </h2>
        
        <div className="grid gap-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Card 
                key={index} 
                className="glass-card shadow-soft p-5 hover:shadow-romantic transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-full gradient-romantic shadow-romantic flex-shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">
                      {reason.title}
                    </h3>
                    <p className="font-poppins text-foreground/80">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ReasonsSection;
