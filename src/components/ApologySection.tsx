import { Card } from "@/components/ui/card";

const ApologySection = () => {
  return (
    <section className="px-6 py-20 bg-background">
      <Card className="shadow-elegant p-8 md:p-12 max-w-3xl mx-auto border-border/50">
        <div className="space-y-6 text-foreground/90 leading-relaxed">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">
            My Apology
          </h2>
          
          <p className="text-base md:text-lg">
            Salfa,
          </p>
          
          <p className="text-base md:text-lg">
            I know I've hurt you, and there's no excuse for what I did. 
            Seeing you upset is one of the hardest things for me to bear. 
            You deserve so much better than the pain I've caused.
          </p>
          
          <p className="text-base md:text-lg">
            You mean everything to me. Your presence in my life has made me 
            want to be a better person. I promise to learn from this mistake 
            and never repeat it.
          </p>
          
          <p className="text-base md:text-lg font-medium">
            I'm truly sorry, and I love you deeply.
          </p>
        </div>
      </Card>
    </section>
  );
};

export default ApologySection;
