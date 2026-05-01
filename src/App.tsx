/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, 
  Cpu, 
  Database, 
  Globe, 
  MessageSquare, 
  Send, 
  BrainCircuit, 
  Sparkles, 
  ChevronLeft,
  Mail,
  Linkedin,
  Github,
  Zap
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
    <div className="max-w-7xl mx-auto flex justify-between items-center glass-card px-8 py-3 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-[#00509d] rounded-lg flex items-center justify-center">
          <BrainCircuit className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-black text-white tracking-tight">عمار <span className="text-[#00509d]">الشهري</span></span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-neutral-300 font-medium">
        <a href="#hero" className="hover:text-white transition-colors">الرئيسية</a>
        <a href="#services" className="hover:text-white transition-colors">الخدمات</a>
        <a href="#ai-demo" className="hover:text-white transition-colors">تفاعل ذكي</a>
        <a href="#contact" className="hover:text-white transition-colors">اتصل بي</a>
      </div>
      <button className="bg-[#00509d] text-white px-5 py-2 rounded-lg font-bold text-sm hover:bg-[#003f88] transition-all">
        ابدأ الآن
      </button>
    </div>
  </nav>
);

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center pt-24 pb-12 px-6 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#003f88] rounded-full blur-[120px] opacity-20 animate-pulse"></div>
      <div className="absolute top-1/2 -right-20 w-96 h-96 bg-[#00509d] rounded-full blur-[120px] opacity-20 animate-pulse delay-1000"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-4xl z-10"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-semibold tracking-wider text-blue-300 uppercase">خبير الذكاء الاصطناعي والبيانات</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-[1.1]">
          نصنع المستقبل باستخدام <br />
          <span className="gradient-text">الذكاء الاصطناعي المتقدم</span>
        </h1>
        <p className="text-lg md:text-xl text-neutral-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          أهلاً بك، أنا <span className="text-white font-semibold">عمار الشهري</span>. أقدم حلولاً مبتكرة وتجارب ذكية تعيد تعريف كيفية تفاعل الأعمال مع البيانات والتكنولوجيا الحديثة.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#services" className="button-primary flex items-center gap-2 w-full sm:w-auto justify-center">
            استعرض خدماتي
            <ChevronLeft className="w-5 h-5 rotate-180" />
          </a>
          <a href="#ai-demo" className="px-6 py-3 border border-white/10 rounded-xl font-bold bg-white/5 hover:bg-white/10 transition-all w-full sm:w-auto">
            جرب الذكاء الاصطناعي
          </a>
        </div>
      </motion.div>
    </section>
  );
};

const AIDemo = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: 'أهلاً بك! أنا المساعد الذكي الخاص بعمار الشهري. كيف يمكنني مساعدتك في مجال الذكاء الاصطناعي اليوم؟' }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: "أنت مساعد ذكي للموقع الشخصي للمهندس عمار الشهري. هدفك هو إظهار قدرات الذكاء الاصطناعي التي يقدمها عمار. كن لبقاً، محترفاً، وأجب عن الأسئلة المتعلقة بالذكاء الاصطناعي والتقنية باللغة العربية. إذا سألك أحد عن عمار، أخبره أنه خبير في تطوير حلول الذكاء الاصطناعي المخصصة.",
        }
      });
      
      setMessages(prev => [...prev, { role: 'ai', text: response.text || 'عذراً، حدث خطأ ما في معالجة طلبك.' }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: 'حدث خطأ في الاتصال بالذكاء الاصطناعي. يرجى المحاولة لاحقاً.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-demo" className="py-24 px-6 relative bg-[#021b44]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">تجربة ذكاء اصطناعي تفاعلية</h2>
          <p className="text-neutral-400">اختبر قوة النماذج اللغوية الكبيرة التي نقوم بدمجها في حلولنا.</p>
        </div>

        <div className="glass-card flex flex-col h-[500px]">
          <div className="p-4 border-bottom border-white/10 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-sm font-mono text-neutral-400 mr-2">gemini-3-flash-preview.ai</span>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-[#00509d] text-white rounded-tr-none' : 'bg-white/10 text-neutral-200 rounded-tl-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-end">
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-150"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-300"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-top border-white/10 bg-black/20">
            <div className="flex items-center gap-3">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="اسألني أي شيء عن خدماتنا..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#00509d]/50 transition-all font-light"
              />
              <button 
                onClick={handleSend}
                disabled={loading}
                className="w-12 h-12 bg-[#00509d] hover:bg-[#003f88] disabled:opacity-50 text-white rounded-xl flex items-center justify-center transition-all shrink-0"
              >
                <Send className="w-5 h-5 rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "تطوير نماذج مخصصة",
      description: "بناء نماذج ذكاء اصطناعي مدربة خصيصاً لتلبية احتياجات أعمالكم الفريدة باستخدام أحدث التقنيات.",
      icon: <Cpu className="w-8 h-8 text-blue-400" />,
      tag: "تطوير"
    },
    {
      title: "تحليل البيانات المتقدم",
      description: "تحويل البيانات الخام إلى رؤى استراتيجية قابلة للتنفيذ باستخدام تقنيات التعلم الآلي.",
      icon: <Database className="w-8 h-8 text-indigo-400" />,
      tag: "بيانات"
    },
    {
      title: "دمج الذكاء التوليدي",
      description: "تطوير أدوات تفاعلية وكتابة نصوص وصور برمجياً لرفع كفاءة العمليات الإبداعية.",
      icon: <Bot className="w-8 h-8 text-cyan-400" />,
      tag: "توليدي"
    },
    {
      title: "استشارات تقنية",
      description: "رسم خرائط الطريق لتبني الذكاء الاصطناعي وتقديم الحلول التقنية الأكثر كفاءة وملاءمة.",
      icon: <MessageSquare className="w-8 h-8 text-teal-400" />,
      tag: "استشارة"
    }
  ];

  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-[#00509d] font-bold tracking-widest uppercase text-sm mb-4 block">الخدمات والحلول</span>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">كيف نساعدك على <span className="text-neutral-500">النمو</span> و <span className="text-neutral-500">الابتكار</span></h2>
          </div>
          <p className="text-neutral-400 max-w-sm mb-2">
            نجمع بين الخبرة التقنية العميقة والرؤية التجارية لتقديم منتجات رقمية ذكية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="glass-card p-8 flex flex-col items-start gap-6 hover:bg-white/10 transition-all cursor-default"
            >
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 shadow-sm">
                {service.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#00509d] bg-[#00509d]/10 px-2 py-1 rounded">
                  {service.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PortfolioItem = ({ title, img }: { title: string, img: string }) => (
  <div className="relative group overflow-hidden rounded-2xl aspect-video bg-neutral-900 border border-white/5">
    <img 
      src={img} 
      alt={title} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
      <h4 className="text-xl font-bold text-white mb-1">{title}</h4>
    </div>
  </div>
);

const Portfolio = () => (
  <section className="py-24 px-6 bg-[#001845]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">أحدث مشاريعنا</h2>
        <p className="text-neutral-400">لمحة عن الحلول التي قدمناها لعملائنا في مختلف القطاعات.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <PortfolioItem title="نظام تحليل مشاعر العملاء" img="https://picsum.photos/seed/ai1/800/600" />
        <PortfolioItem title="أتمتة العمليات بالذكاء التوليدي" img="https://picsum.photos/seed/ai2/800/600" />
        <PortfolioItem title="منصة توقع سلوك الأسواق" img="https://picsum.photos/seed/ai3/800/600" />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="py-12 px-6 border-t border-white/10">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#00509d] rounded flex items-center justify-center">
          <BrainCircuit className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-black text-white">عمار الشهري</span>
      </div>
      
      <div className="flex items-center gap-6 text-neutral-400">
        <a href="#" className="hover:text-blue-400 transition-colors"><Linkedin /></a>
        <a href="#" className="hover:text-white transition-colors"><Github /></a>
        <a href="mailto:contact@ammar.ai" className="hover:text-red-400 transition-colors"><Mail /></a>
      </div>

      <div className="text-neutral-500 text-sm">
        © {new Date().getFullYear()} عمار الشهري. جميع الحقوق محفوظة.
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <div className="grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto px-6 mb-24 gap-6">
          <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-blue-500">
            <Zap className="w-6 h-6 text-blue-400" />
            <div>
              <div className="text-xs text-neutral-500 font-bold uppercase tracking-widest">تحليل سريع</div>
              <div className="text-lg font-bold text-white">نتائج في ثوانٍ</div>
            </div>
          </div>
          <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-indigo-500">
            <Globe className="w-6 h-6 text-indigo-400" />
            <div>
              <div className="text-xs text-neutral-500 font-bold uppercase tracking-widest">تغطية عالمية</div>
              <div className="text-lg font-bold text-white">حلول عابرة للحدود</div>
            </div>
          </div>
          <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-cyan-500">
            <Cpu className="w-6 h-6 text-cyan-400" />
            <div>
              <div className="text-xs text-neutral-500 font-bold uppercase tracking-widest">دقة متناهية</div>
              <div className="text-lg font-bold text-white">نسبة خطأ 0.01%</div>
            </div>
          </div>
        </div>
        <Services />
        <Portfolio />
        <AIDemo />
      </main>
      <Footer />
    </div>
  );
}
