/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Home, 
  Scale, 
  Lightbulb, 
  Info, 
  Share2, 
  Users, 
  Youtube, 
  Twitter, 
  MessageCircle, 
  Send,
  ShieldCheck
} from 'lucide-react';
import { Suggestion } from './types';

const BG_IMAGE = "https://cdn.discordapp.com/attachments/1482191794610503804/1485916937383841792/file_000000004ca87246a0eed85fd76fe214.png?ex=69c39b7c&is=69c249fc&hm=c4027fb962bc49bcf026a048f46af88ec6b322015532e9d33a7f8566f7811e8a";
const LOGO_IMAGE = "https://cdn.discordapp.com/attachments/1482191794610503804/1485916936976990238/file_000000002284720abddd977a84ac1231.png?ex=69c39b7c&is=69c249fc&hm=31a630976b900e180d37234c6833702a3e1979ceaf616f9cb9cb51b1ae2ec963";
const FOUNDERS_ICON = "https://cdn.discordapp.com/attachments/1482191794610503804/1485945355089743872/3135715.png?ex=69c3b5f4&is=69c26474&hm=b4e1d10c4744aec1bc47de0246f05c9c80c20e690fa814c67d1efee04f3d6df0";
const JOKER_IMAGE = "https://cdn.discordapp.com/attachments/1482191794610503804/1485916518595428372/IMG_20260302_114805_165.webp?ex=69c39b19&is=69c24999&hm=2088717b46b4e88a3832f1731fc2ede62e2b0f4fd0721ef2869cd17f76469369";
const PHARAOH_IMAGE = "https://cdn.discordapp.com/attachments/1482191794610503804/1485915737099997205/file_00000000d51872468fde329e150522eb.png?ex=69c39a5e&is=69c248de&hm=11eaa6eb8d5a422d910379fa95f19fa9f70b8f9ef17967b156cbb12727ed1f15";
const WEBHOOK_URL = "https://discord.com/api/webhooks/1485967867995230299/fDJvCyRw8YKSnnuFhig9jsQpCkQGxa3DaBBUk-7o6vgEe6G7dD3SvDwfkb9XdJwq1Gyi";

type Section = 'home' | 'rules' | 'suggestions' | 'about' | 'socials' | 'founders';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [formData, setFormData] = useState({ discordUser: '', channelName: '', suggestion: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('vex_suggestions');
    if (saved) setSuggestions(JSON.parse(saved));
  }, []);

  const handleNavClick = (section: Section) => {
    setActiveSection(section);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitSuggestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.discordUser || !formData.suggestion) return;

    setIsSubmitting(true);
    const newSuggestion: Suggestion = {
      id: Date.now().toString(),
      discordUser: formData.discordUser,
      channelName: formData.channelName,
      suggestion: formData.suggestion,
      timestamp: new Date().toLocaleString('ar-EG'),
    };

    try {
      // Send to Discord Webhook
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          embeds: [{
            title: "اقتراح جديد من الموقع",
            color: 0xFF0000,
            fields: [
              { name: "يوزر الديسكورد", value: newSuggestion.discordUser, inline: true },
              { name: "اسم القناة", value: newSuggestion.channelName || "غير محدد", inline: true },
              { name: "الاقتراح", value: newSuggestion.suggestion }
            ],
            footer: { text: "VEX TEAM Suggestion System" },
            timestamp: new Date().toISOString()
          }]
        })
      });

      const updated = [newSuggestion, ...suggestions];
      setSuggestions(updated);
      localStorage.setItem('vex_suggestions', JSON.stringify(updated));
      setFormData({ discordUser: '', channelName: '', suggestion: '' });
    } catch (error) {
      console.error("Error sending suggestion:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="fixed inset-0 z-[-1] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo Right */}
          <div className="flex items-center gap-3">
            <img src={LOGO_IMAGE} alt="VEX Logo" className="w-12 h-12 rounded-full border-2 border-red-600 shadow-lg shadow-red-600/20" referrerPolicy="no-referrer" />
            <span className="text-xl font-bold tracking-tighter text-white hidden sm:block">VEX TEAM</span>
          </div>

          {/* Desktop Nav Center */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink active={activeSection === 'home'} onClick={() => handleNavClick('home')}>الرئيسية</NavLink>
            <NavLink active={activeSection === 'rules'} onClick={() => handleNavClick('rules')}>القوانين</NavLink>
            <NavLink active={activeSection === 'suggestions'} onClick={() => handleNavClick('suggestions')}>الاقتراحات</NavLink>
            <NavLink active={activeSection === 'about'} onClick={() => handleNavClick('about')}>شرح الكلان</NavLink>
            <NavLink active={activeSection === 'socials'} onClick={() => handleNavClick('socials')}>مواقعنا</NavLink>
            <NavLink active={activeSection === 'founders'} onClick={() => handleNavClick('founders')}>المؤوسسين</NavLink>
          </nav>

          {/* Mobile Menu Toggle Left */}
          <button 
            className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-black md:hidden pt-24 px-6"
          >
            <div className="flex flex-col gap-6">
              <MobileNavLink icon={<Home size={20} />} active={activeSection === 'home'} onClick={() => handleNavClick('home')}>الرئيسية</MobileNavLink>
              <MobileNavLink icon={<Scale size={20} />} active={activeSection === 'rules'} onClick={() => handleNavClick('rules')}>القوانين</MobileNavLink>
              <MobileNavLink icon={<Lightbulb size={20} />} active={activeSection === 'suggestions'} onClick={() => handleNavClick('suggestions')}>الاقتراحات</MobileNavLink>
              <MobileNavLink icon={<Info size={20} />} active={activeSection === 'about'} onClick={() => handleNavClick('about')}>شرح الكلان</MobileNavLink>
              <MobileNavLink icon={<Share2 size={20} />} active={activeSection === 'socials'} onClick={() => handleNavClick('socials')}>مواقعنا</MobileNavLink>
              <MobileNavLink icon={<Users size={20} />} active={activeSection === 'founders'} onClick={() => handleNavClick('founders')}>المؤوسسين</MobileNavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="pt-32 pb-20 px-4 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {activeSection === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-8"
            >
              <div className="relative inline-block">
                <motion.img 
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  src={LOGO_IMAGE} 
                  alt="VEX Avatar" 
                  className="w-48 h-48 rounded-full mx-auto border-4 border-red-600 shadow-2xl shadow-red-600/40"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-2 -right-2 bg-red-600 p-2 rounded-full shadow-lg">
                  <ShieldCheck size={24} />
                </div>
              </div>
              
              <div className="space-y-4">
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white">VEX TEAM</h1>
                <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-medium">
                  كلان فيكس هو كلان كامل متكامل بكل شي يهدف لإنشاء صناع محتوي و مصممين و ممنتجين افضل ما يمكن و تطوريهم و هذا يعطي الفرحه لجميع الاعضاء
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-4 pt-8">
                <button 
                  onClick={() => setActiveSection('about')}
                  className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-full font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-600/20"
                >
                  اكتشف المزيد
                </button>
                <button 
                  onClick={() => setActiveSection('socials')}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold transition-all hover:scale-105 active:scale-95 border border-white/10"
                >
                  انضم إلينا
                </button>
              </div>
            </motion.div>
          )}

          {activeSection === 'rules' && (
            <motion.div 
              key="rules"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <SectionHeader title="قوانين الكلان" icon={<Scale className="text-red-500" />} />
              
              <div className="grid gap-6">
                <RuleCard title="⚙️ قوانين صناع المحتوي">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-red-500 font-bold">الالتزام والاحترافية</h4>
                      <ul className="list-disc list-inside text-gray-300 space-y-1 pr-4">
                        <li>التعامل باحترام مع جميع الاعضاء.</li>
                        <li>يمنع إساءة استخدام الشهره.</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-red-500 font-bold">ارضاء المصممين و المنتجين</h4>
                      <ul className="list-disc list-inside text-gray-300 space-y-1 pr-4">
                        <li>يجب اعطاء هديه قدرها اقل شئ 70k كرديت للمصممين</li>
                        <li>يجب اعطاء هديه للممنتجين اقل شي 130k كريديت للمونتاج</li>
                      </ul>
                    </div>
                    <div className="p-3 bg-red-600/10 border border-red-600/20 rounded-lg text-sm text-red-400">
                      ⚠️ ملاحظة: مخالفة هذه القوانين قد تؤدي إلى سحب الرتبة أو الإعفاء من صناعه محتوي بالكلان
                    </div>
                  </div>
                </RuleCard>

                <RuleCard title="⚙️ قوانين إدارة السيرفر">
                  <div className="grid md:grid-cols-2 gap-6">
                    <RuleItem number="1" title="الالتزام والاحترافية" content="التعامل باحترام مع جميع الأعضاء. يمنع إساءة استخدام الصلاحيات." />
                    <RuleItem number="2" title="الصلاحيات" content="يمنع الكتم أو الطرد أو الحظر بدون سبب واضح. أي إجراء إداري يجب أن يكون مبررًا وقابلًا للمراجعة." />
                    <RuleItem number="3" title="الحياد" content="يمنع التحيّز أو تصفية الحسابات الشخصية. جميع الأعضاء سواسية أمام القوانين." />
                    <RuleItem number="4" title="التعاون الإداري" content="الالتزام بقرارات الإدارة العليا. أي خلاف إداري يُناقش داخليًا فقط." />
                    <RuleItem number="5" title="السرية" content="يمنع تسريب محادثات أو قرارات الإدارة. يمنع مشاركة صلاحيات أو معلومات خاصة." />
                    <RuleItem number="6" title="التواجد والمسؤولية" content="يجب التفاعل والمتابعة بقدر الإمكان. الإهمال المتكرر يعرض الإداري للمساءلة." />
                    <RuleItem number="7" title="التحذيرات والعقوبات" content="تطبيق العقوبات حسب النظام المتفق عليه. يمنع تجاوز المراحل إلا في الحالات القصوى." />
                  </div>
                  <div className="mt-6 p-3 bg-red-600/10 border border-red-600/20 rounded-lg text-sm text-red-400">
                    ⚠️ ملاحظة: مخالفة هذه القوانين قد تؤدي إلى سحب الرتبة أو الإعفاء من الإدارة
                  </div>
                </RuleCard>

                <RuleCard title="⚖️ القواعد العامة والتعامل">
                  <div className="space-y-6">
                    <GeneralRule icon="🤝" title="أولاً: القواعد العامة والتعامل" content="الاحترام المتبادل: هو المبدأ الأساسي؛ يمنع منعاً باتاً استخدام الألفاظ الجارحة، المسيئة، أو الاستهزاء بالدول والمعتقدات. الخصوصية: أي خلاف يقع في 'الخاص' (DM) لا تتدخل فيه الإدارة. الهوية الرقمية: يمنع استخدام أسماء غير لائقة أو انتحال شخصيات الطاقم الإداري." />
                    <GeneralRule icon="💬" title="ثانياً: ضوابط المحادثات والنشر" content="المحتوى اللائق: يمنع نشر أي محتوى مخل بالآداب (عقوبتها الحظر النهائي). حدود النقاش: يمنع الخوض في الأمور السياسية أو الدينية. جودة النقاش: الالتزام بضوابط النقاش البنّاء. التنظيم: يمنع الـ Spam ونشر روابط السيرفرات الأخرى." />
                    <GeneralRule icon="🎙️" title="ثالثاً: القنوات الصوتية" content="جودة الصوت: يجب استخدام مايكروفون واضح وغير مزعج. في حال وجود ضجيج، سيتم استبعاد العضو من الروم لحين حل المشكلة." />
                    <GeneralRule icon="🛠️" title="رابعاً: الإدارة والنظام" content="الألقاب والرتب: يمنع تغيير الأدوار دون إذن. المسؤولية المشتركة: نرجو الإبلاغ الفوري عن أي نشاط مشبوه." />
                  </div>
                </RuleCard>
              </div>
            </motion.div>
          )}

          {activeSection === 'about' && (
            <motion.div 
              key="about"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              <SectionHeader title="شرح الكلان" icon={<Info className="text-red-500" />} />
              
              <div className="glass-card p-8 md:p-12 space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-3xl rounded-full" />
                
                <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                  هنا مش مجرد كلان… هنا مصنع الإبداع الحقيقي 💥
                </h3>
                
                <p className="text-xl text-gray-300 leading-relaxed">
                  VEX TEAM هو المكان اللي بيجمع أقوى اليوتيوبرز، الممنتجين، وصناع المحتوى، ومصممين الصور المصغرة في مكان واحد 🎬
                  <br /><br />
                  لو عندك شغف، عندك فكرة، وعندك طموح تكبر… فأنت في المكان الصح 🔴
                  <br /><br />
                  بنصنع محتوى يلفت، بنمنتج بإحتراف، وبنصمم صور تخطف العين قبل ما الفيديو يبدأ 👁️🔥
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <FeatureBox icon="🎥" text="محتوى قوي" />
                  <FeatureBox icon="✂️" text="مونتاج احترافي" />
                  <FeatureBox icon="🖼️" text="ثامنيلات نار" />
                  <FeatureBox icon="🚀" text="دعم وتطوير مستمر" />
                </div>

                <div className="pt-8 border-t border-white/10 text-center">
                  <p className="text-2xl font-bold text-red-500">انضم لينا وخلي اسمك يلمع مع الكبار ⭐</p>
                  <p className="text-xl text-white mt-2">VEX TEAM… حيث يبدأ النجاح 🔴</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'socials' && (
            <motion.div 
              key="socials"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <SectionHeader title="مواقعنا" icon={<Share2 className="text-red-500" />} />
              
              <div className="grid gap-4">
                <SocialLink icon={<Youtube className="text-red-600" />} name="اليوتيوب" url="https://www.youtube.com/@VEXTEAM-7" />
                <SocialLink icon={<MessageCircle className="text-blue-500" />} name="الديسكورد" url="https://discord.gg/xgNsDubRR" />
                <SocialLink icon={<Twitter className="text-sky-400" />} name="التويتر" url="https://x.com/VexTeam7" />
                <SocialLink icon={<span className="text-2xl">📱</span>} name="التيك توك" url="https://tiktok.com/@vex.team.7" />
                <SocialLink icon={<span className="text-2xl">💬</span>} name="الواتساب" url="https://whatsapp.com/channel/0029VbCZmac2UPB9rkQ9cP0c" />
              </div>

              <div className="flex justify-center pt-12">
                <img src={LOGO_IMAGE} alt="Logo" className="w-32 h-32 opacity-50 grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
              </div>
            </motion.div>
          )}

          {activeSection === 'founders' && (
            <motion.div 
              key="founders"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12 text-center"
            >
              <div className="space-y-4">
                <img src={FOUNDERS_ICON} alt="Founders Icon" className="w-24 h-24 mx-auto" referrerPolicy="no-referrer" />
                <div className="w-24 h-1 bg-red-600 mx-auto rounded-full" />
                <h2 className="text-4xl font-black text-white">المؤوسسين</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                <FounderCard 
                  image={JOKER_IMAGE}
                  name="الجوكر"
                  role="اونر كلان VEX"
                  url="https://youtube.com/@am39amal?si=R3xZpetGI01gYjOr"
                />
                <FounderCard 
                  image={PHARAOH_IMAGE}
                  name="فرعون"
                  role="كو اونر"
                  url="https://www.youtube.com/@Fr3on999"
                />
              </div>
            </motion.div>
          )}

          {activeSection === 'suggestions' && (
            <motion.div 
              key="suggestions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <SectionHeader title="الاقتراحات" icon={<Lightbulb className="text-red-500" />} />
              
              <div className="glass-card p-8 max-w-2xl mx-auto">
                <div className="flex justify-center mb-8">
                  <img src={LOGO_IMAGE} alt="Avatar" className="w-24 h-24 rounded-full border-2 border-red-600" referrerPolicy="no-referrer" />
                </div>
                
                <form onSubmit={handleSubmitSuggestion} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 mr-2">يوزر الديسكورد</label>
                    <input 
                      type="text" 
                      required
                      value={formData.discordUser}
                      onChange={(e) => setFormData({...formData, discordUser: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                      placeholder="example#1234"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 mr-2">اسم القناة</label>
                    <input 
                      type="text"
                      value={formData.channelName}
                      onChange={(e) => setFormData({...formData, channelName: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                      placeholder="اسم قناتك (اختياري)"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 mr-2">اقتراحك</label>
                    <textarea 
                      required
                      rows={4}
                      value={formData.suggestion}
                      onChange={(e) => setFormData({...formData, suggestion: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors resize-none"
                      placeholder="اكتب اقتراحك هنا..."
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? "جاري الإرسال..." : <><Send size={20} /> ارسال الاقتراح</>}
                  </button>
                </form>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  <MessageCircle className="text-red-500" /> قائمة الاقتراحات
                </h3>
                <div className="grid gap-4">
                  {suggestions.length === 0 ? (
                    <p className="text-gray-500 text-center py-8 glass-card">لا توجد اقتراحات حالياً. كن أول من يقترح!</p>
                  ) : (
                    suggestions.map((s) => (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        key={s.id} 
                        className="glass-card p-6 space-y-3"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-red-500 font-bold block">{s.discordUser}</span>
                            {s.channelName && <span className="text-xs text-gray-500">قناة: {s.channelName}</span>}
                          </div>
                          <span className="text-[10px] text-gray-600">{s.timestamp}</span>
                        </div>
                        <p className="text-gray-300">{s.suggestion}</p>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Rights */}
      <footer className="py-8 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} جميع الحقوق محفوظة لـ <span className="text-red-600 font-bold">VEX</span></p>
      </footer>
    </div>
  );
}

// Helper Components
function NavLink({ children, active, onClick }: { children: React.ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`nav-link pb-1 ${active ? 'active-nav-link' : ''}`}
    >
      {children}
    </button>
  );
}

function MobileNavLink({ children, icon, active, onClick }: { children: React.ReactNode, icon: React.ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-4 text-xl font-bold p-4 rounded-xl transition-all ${active ? 'bg-red-600 text-white' : 'text-gray-400 hover:bg-white/5'}`}
    >
      {icon}
      {children}
    </button>
  );
}

function SectionHeader({ title, icon }: { title: string, icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-12">
      <div className="p-3 bg-red-600/10 rounded-2xl border border-red-600/20">
        {icon}
      </div>
      <h2 className="text-4xl font-black text-white tracking-tight">{title}</h2>
    </div>
  );
}

function RuleCard({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="glass-card p-6 md:p-8 space-y-6">
      <h3 className="text-2xl font-black text-white border-r-4 border-red-600 pr-4">{title}</h3>
      {children}
    </div>
  );
}

function RuleItem({ number, title, content }: { number: string, title: string, content: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 bg-red-600 text-white text-xs font-bold rounded-full flex items-center justify-center">{number}</span>
        <h4 className="font-bold text-white">{title}</h4>
      </div>
      <p className="text-gray-400 text-sm pr-8">{content}</p>
    </div>
  );
}

function GeneralRule({ icon, title, content }: { icon: string, title: string, content: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <h4 className="font-bold text-white">{title}</h4>
      </div>
      <p className="text-gray-400 text-sm pr-10 leading-relaxed">{content}</p>
    </div>
  );
}

function FeatureBox({ icon, text }: { icon: string, text: string }) {
  return (
    <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-center space-y-2">
      <span className="text-3xl block">{icon}</span>
      <span className="text-xs font-bold text-gray-300">{text}</span>
    </div>
  );
}

function SocialLink({ icon, name, url }: { icon: React.ReactNode, name: string, url: string }) {
  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="glass-card p-5 flex items-center justify-between group hover:bg-white/10 transition-all hover:-translate-y-1"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <span className="text-xl font-bold text-white">{name}</span>
      </div>
      <div className="w-10 h-10 rounded-full bg-red-600/10 flex items-center justify-center group-hover:bg-red-600 transition-colors">
        <Send size={18} className="text-red-600 group-hover:text-white -rotate-45" />
      </div>
    </a>
  );
}

function FounderCard({ image, name, role, url }: { image: string, name: string, role: string, url: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass-card p-8 space-y-6 group"
    >
      <div className="relative inline-block">
        <img src={image} alt={name} className="w-40 h-40 rounded-full mx-auto border-4 border-white/10 group-hover:border-red-600 transition-colors" referrerPolicy="no-referrer" />
        <div className="absolute -bottom-2 -right-2 bg-red-600 p-2 rounded-full">
          <Youtube size={20} />
        </div>
      </div>
      <div className="space-y-2">
        <h3 className="text-2xl font-black text-white">{name}</h3>
        <p className="text-red-500 font-bold text-sm uppercase tracking-widest">{role}</p>
      </div>
      <a 
        href={url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-block px-6 py-2 bg-white/5 hover:bg-red-600 text-white rounded-full text-sm font-bold transition-all"
      >
        زيارة القناة
      </a>
    </motion.div>
  );
}
