import { UserPlus, Fingerprint, CreditCard } from 'lucide-react';

const HowToApplySection = () => {
  const steps = [
    {
      icon: UserPlus,
      number: '1',
      title: 'التسجيل وإنشاء حساب',
      description: 'قم بإنشاء حساب جديد باستخدام بريدك الإلكتروني لتبدأ عملية التقديم.',
    },
    {
      icon: Fingerprint,
      number: '2',
      title: 'تحميل المستندات وبصمة الإصبع عبر الكاميرا',
      description: 'ارفع المستندات المطلوبة وقم بالتقاط بصمة الإصبع بشكل آمن عبر الكاميرا.',
    },
    {
      icon: CreditCard,
      number: '3',
      title: 'الدفع الإلكتروني عبر OMT أو Western Union',
      description: 'أكمل عملية الدفع واستلم رمز التتبع لتأكيد طلبك.',
    },
  ];

  return (
    <section id="how-to-apply" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-primary-foreground">
            كيفية التقديم
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div 
                key={index}
                className="relative bg-card rounded-xl p-8 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-2"
              >
                <div className="absolute -top-6 right-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl shadow-soft">
                  {step.number}
                </div>
                
                <div className="mt-6 mb-6 flex justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                    <step.icon className="w-10 h-10 text-primary-dark" />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-4 text-foreground text-center">
                  {step.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed text-center">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToApplySection;
