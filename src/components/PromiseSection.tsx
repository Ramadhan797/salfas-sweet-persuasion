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
    <section className="px-6 py-20 bg-background">
      <Card className="shadow-elegant p-8 md:p-12 max-w-3xl mx-auto border-border/50">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-10 text-foreground">
          My Promises
        </h2>
        
        <div className="space-y-6">
          {promises.map((promise, index) => (
            <div 
              key={index}
              className="flex gap-4 items-start animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 flex-shrink-0" />
              <p className="text-base md:text-lg text-foreground/80 leading-relaxed">
                {promise}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-10 pt-8 border-t border-border/50">
          <p className="text-base md:text-lg text-foreground/70 italic leading-relaxed">
            "I know mistakes can't be undone, but I promise to keep learning 
            and growing to be the person you deserve, Salfa."
          </p>
        </div>
      </Card>
    </section>
  );
};

export default PromiseSection;
