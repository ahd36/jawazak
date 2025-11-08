import { Shield, Fingerprint, Mail } from 'lucide-react';

const AboutSection = () => {
  const features = [
    { icon: Mail, label: 'نماذج إلكترونية سهلة' },
    { icon: Fingerprint, label: 'تحقق بيومتري آمن' },
    { icon: Shield, label: 'حماية رقمية موثوقة' },
  ];

  return (
    <section id="about" className="py-20 gradient-section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary-foreground">
            عن جوازك
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-12">
            جوازك هو نظام إلكتروني تابع لوزارة الداخلية اللبنانية يتيح للمواطنين التقديم لجوازات السفر الجديدة أو تجديدها عبر الإنترنت بسهولة وأمان. يعتمد النظام على التحقق البيومتري والبريد الإلكتروني لضمان تجربة رقمية موثوقة وسريعة.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex flex-col items-center p-6 bg-card rounded-lg shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-8 h-8 text-primary-dark" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {feature.label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
