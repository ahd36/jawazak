import { Bot, MessageCircle } from 'lucide-react';

const AIAssistantSection = () => {
  return (
    <section id="ai-assistant" className="py-20 gradient-section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl p-10 md:p-16 shadow-card text-center">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center shadow-soft">
                  <Bot className="w-12 h-12 text-primary-foreground" />
                </div>
                <div className="absolute -bottom-2 -left-2">
                  <MessageCircle className="w-10 h-10 text-primary-dark" />
                </div>
              </div>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary-foreground">
              المساعد الذكي
            </h2>
            
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed max-w-2xl mx-auto">
              يحتوي النظام على مساعد ذكي يجيب على جميع استفساراتك حول عملية التقديم خطوة بخطوة، باللغتين العربية والإنجليزية.
            </p>
            
            <div className="mt-8 flex flex-wrap gap-4 justify-center text-sm md:text-base">
              <div className="bg-primary/10 px-6 py-3 rounded-full text-primary-foreground font-semibold">
                ✓ متوفر 24/7
              </div>
              <div className="bg-primary/10 px-6 py-3 rounded-full text-primary-foreground font-semibold">
                ✓ إجابات فورية
              </div>
              <div className="bg-primary/10 px-6 py-3 rounded-full text-primary-foreground font-semibold">
                ✓ دعم باللغتين
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAssistantSection;
