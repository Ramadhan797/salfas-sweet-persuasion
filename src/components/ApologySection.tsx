import { Card } from "@/components/ui/card";
import { MessageCircleHeart } from "lucide-react";

const ApologySection = () => {
  return (
    <section className="px-4 py-8">
      <Card className="glass-card shadow-romantic p-6 md:p-8 max-w-2xl mx-auto animate-scale-in">
        <div className="flex items-center gap-3 mb-6">
          <MessageCircleHeart className="w-8 h-8 text-primary" />
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground">
            Maafkan Aku, Sayang
          </h2>
        </div>
        
        <div className="space-y-4 font-poppins text-foreground/90 leading-relaxed">
          <p className="text-base md:text-lg">
            Salfa yang paling cantik dan paling aku sayang,
          </p>
          
          <p>
            Aku tahu aku telah membuatmu kecewa dan marah. Aku sangat menyesal atas 
            kesalahanku. Tidak ada alasan yang bisa membenarkan apa yang telah aku 
            lakukan untuk membuatmu sedih.
          </p>
          
          <p>
            Kamu adalah orang yang paling berharga dalam hidupku. Melihatmu marah 
            membuat hatiku sangat sakit. Aku berjanji akan menjadi lebih baik dan 
            tidak akan mengulangi kesalahan yang sama.
          </p>
          
          <p className="font-medium text-primary">
            Maafkan aku ya, Salfa. Aku sangat mencintaimu. ❤️
          </p>
        </div>
      </Card>
    </section>
  );
};

export default ApologySection;
