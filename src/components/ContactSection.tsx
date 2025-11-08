import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Send, Facebook, Twitter, Globe } from 'lucide-react';
import { toast } from 'sonner';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('تم إرسال رسالتك بنجاح!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-primary-foreground">
            تواصل معنا
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 md:p-10 rounded-2xl shadow-card">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold mb-2 text-foreground">
                الاسم
              </label>
              <Input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full"
                placeholder="أدخل اسمك الكامل"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2 text-foreground">
                البريد الإلكتروني
              </label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full"
                placeholder="example@email.com"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-semibold mb-2 text-foreground">
                الرسالة
              </label>
              <Textarea
                id="message"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full min-h-[150px]"
                placeholder="اكتب رسالتك هنا..."
              />
            </div>
            
            <Button 
              type="submit" 
              size="lg" 
              className="w-full bg-primary-dark hover:bg-primary text-primary-foreground font-bold"
            >
              إرسال
              <Send className="mr-2 h-5 w-5" />
            </Button>
          </form>
          
          <div className="mt-12 text-center">
            <p className="text-foreground/60 mb-4">
              © ٢٠٢٥ وزارة الداخلية اللبنانية – مشروع جوازك
            </p>
            <div className="flex justify-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
                <Facebook className="w-5 h-5 text-primary-dark" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
                <Twitter className="w-5 h-5 text-primary-dark" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
                <Globe className="w-5 h-5 text-primary-dark" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
