import { Button } from '@/components/ui/button';
import { ArrowLeft, Search } from 'lucide-react';
import heroImage from '@/assets/hero-passport.jpg';

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center gradient-hero relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary-foreground">
            جوازك الإلكتروني
          </h1>
          <p className="text-2xl md:text-3xl mb-6 text-primary-foreground/90 font-semibold">
            خدمة رقمية آمنة لإصدار وتجديد جوازات السفر اللبنانية
          </p>
          <p className="text-lg md:text-xl mb-10 text-primary-foreground/80 max-w-2xl mx-auto">
            ودّع الطوابير الطويلة، وابدأ بطلب جواز سفرك إلكترونياً من راحة منزلك.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary-dark hover:bg-primary text-primary-foreground font-bold text-lg px-8 py-6 shadow-card"
            >
              قدّم الآن
              <ArrowLeft className="mr-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="bg-background/80 hover:bg-background border-2 border-primary-dark text-primary-foreground font-bold text-lg px-8 py-6 shadow-soft"
            >
              تتبع الطلب
              <Search className="mr-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
