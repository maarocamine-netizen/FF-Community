import { useEffect, useRef, useState } from 'react'
import './App.css'
import { 
  Shield, 
  Crown, 
  Users, 
  MessageSquare, 
  Lock, 
  TrendingUp, 
  CheckCircle, 
  Star,
  ChevronDown,
  Menu,
  X,
  Zap,
  Award,
  Globe,
  Gamepad2,
  Target,
  Trophy,
  Sparkles,
  ChevronLeft
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden" dir="rtl">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'glass-dark border-b border-gold/20' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                <Crown className="w-6 h-6 text-black" />
              </div>
              <span className="font-display text-xl font-bold text-gradient-gold">FF Community Hub</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('features')} className="text-sm text-gray-300 hover:text-gold transition-colors">المميزات</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-sm text-gray-300 hover:text-gold transition-colors">كيفية العمل</button>
              <button onClick={() => scrollToSection('testimonials')} className="text-sm text-gray-300 hover:text-gold transition-colors">الشهادات</button>
              <button onClick={() => scrollToSection('pricing')} className="text-sm text-gray-300 hover:text-gold transition-colors">الأسعار</button>
              <button onClick={() => scrollToSection('faq')} className="text-sm text-gray-300 hover:text-gold transition-colors">الأسئلة الشائعة</button>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black">
                تسجيل الدخول
              </Button>
              <Button className="bg-gold text-black hover:bg-gold-light">
                انضم الآن
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-dark border-t border-gold/20">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('features')} className="block w-full text-right py-2 text-gray-300 hover:text-gold">المميزات</button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-right py-2 text-gray-300 hover:text-gold">كيفية العمل</button>
              <button onClick={() => scrollToSection('testimonials')} className="block w-full text-right py-2 text-gray-300 hover:text-gold">الشهادات</button>
              <button onClick={() => scrollToSection('pricing')} className="block w-full text-right py-2 text-gray-300 hover:text-gold">الأسعار</button>
              <button onClick={() => scrollToSection('faq')} className="block w-full text-right py-2 text-gray-300 hover:text-gold">الأسئلة الشائعة</button>
              <div className="pt-4 space-y-2">
                <Button variant="outline" className="w-full border-gold text-gold">
                  تسجيل الدخول
                </Button>
                <Button className="w-full bg-gold text-black">
                  انضم الآن
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img 
            src="/images/hero-bg.jpg" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        </div>

        {/* Floating Avatars */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-20 h-20 md:w-32 md:h-32 animate-float opacity-80">
            <img src="/images/avatar-1.png" alt="Avatar" className="w-full h-full object-contain" />
          </div>
          <div className="absolute top-1/3 right-1/4 w-16 h-16 md:w-24 md:h-24 animate-float-delayed opacity-70">
            <img src="/images/avatar-2.png" alt="Avatar" className="w-full h-full object-contain" />
          </div>
          <div className="absolute bottom-1/3 left-1/3 w-14 h-14 md:w-20 md:h-20 animate-float opacity-60">
            <img src="/images/avatar-3.png" alt="Avatar" className="w-full h-full object-contain" />
          </div>
          <div className="absolute bottom-1/4 right-1/3 w-18 h-18 md:w-28 md:h-28 animate-float-delayed opacity-75">
            <img src="/images/avatar-4.png" alt="Avatar" className="w-full h-full object-contain" />
          </div>
          <div className="absolute top-1/2 right-1/5 w-12 h-12 md:w-16 md:h-16 animate-float opacity-50">
            <img src="/images/avatar-5.png" alt="Avatar" className="w-full h-full object-contain" />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="mb-6">
            <Badge className="bg-gold/20 text-gold border-gold/40 px-4 py-1.5 text-sm">
              <Sparkles className="w-4 h-4 ml-2" />
              المنصة المتكاملة للعشائر التنافسية
            </Badge>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="text-gradient-gold">FF Community</span>
            <br />
            <span className="text-white">Hub</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-4 font-display">
            الثقة هي عملة المجتمعات الاحترافية
          </p>
          
          <p className="text-base md:text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            حول فريقك من مجموعة لاعبين إلى قوة موحدة قادرة على المنافسة على أعلى المستويات. 
            منصة متكاملة للإدارة والتفاعل مصممة حصريًا للعشائر التنافسية.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gold text-black hover:bg-gold-light text-lg px-8 py-6 shadow-gold-lg animate-pulse-gold"
              onClick={() => scrollToSection('features')}
            >
              اكتشف المنصة
              <ChevronDown className="mr-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-gold text-gold hover:bg-gold/10 text-lg px-8 py-6"
            >
              شاهد العرض التوضيحي
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient-gold">10K+</div>
              <div className="text-sm text-gray-400 mt-1">عضو نشط</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient-gold">500+</div>
              <div className="text-sm text-gray-400 mt-1">عشيرة</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient-gold">98%</div>
              <div className="text-sm text-gray-400 mt-1">نسبة الرضا</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-gold" />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-gold/20 text-gold border-gold/40 mb-4">
              <Star className="w-4 h-4 ml-2" />
              المميزات الرئيسية
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              لماذا تختار <span className="text-gradient-gold">FF Community Hub</span>؟
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              منصة شاملة تجمع بين الأمان والتميز لتوفير تجربة فريدة للعشائر التنافسية
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <Card className="glass-card group hover:border-gold/50 transition-all duration-500 hover:shadow-gold">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <Shield className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-4">هوية موثوقة</h3>
                <p className="text-gray-400 leading-relaxed">
                  نظام ربط الهويات الفريد الذي يربط كل عضو بهويته الموثقة بشكل دائم. 
                  الهوية الواحدة والحساب الواحد يجعلان الانتحال مستحيلاً.
                </p>
                <ul className="mt-6 space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    ربط مشفر لبيانات الاعتماد
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    سجلات إنجازات دائمة
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    تجنيد آمن وموثوق
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="glass-card group hover:border-gold/50 transition-all duration-500 hover:shadow-gold">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <Crown className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-4">نظام VIP حصري</h3>
                <p className="text-gray-400 leading-relaxed">
                  برنامج VIP يمثل قمة الاعتراف المجتمعي، مخصص للأعضاء المؤسسين والمساهمين الاستثنائيين 
                  مع لمسات بصرية مميزة.
                </p>
                <ul className="mt-6 space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    تأثيرات توهج متحركة
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    بطاقات حصرية وشارات مميزة
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    أولوية الظهور في البحث
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="glass-card group hover:border-gold/50 transition-all duration-500 hover:shadow-gold">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <Users className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-4">إدارة متكاملة</h3>
                <p className="text-gray-400 leading-relaxed">
                  مجموعة أدوات قيادة احترافية توفر قدرات حوكمة شاملة دون تعقيد مفرط 
                  لإدارة العشيرة بكفاءة.
                </p>
                <ul className="mt-6 space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    سير عمل مراجعة الطلبات
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    لوحات متابعة الأداء
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    إدارة الأذونات القائمة على الأدوار
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="glass-card group hover:border-gold/50 transition-all duration-500 hover:shadow-gold">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <Lock className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-4">تواصل آمن</h3>
                <p className="text-gray-400 leading-relaxed">
                  حماية البيانات والخصوصية بأعلى معايير الأمان. تشفير شامل لجميع المعلومات 
                  الشخصية والسجلات التنافسية.
                </p>
                <ul className="mt-6 space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    تشفير شامل للبيانات
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    بروتوكولات أمنية صارمة
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    التحكم الكامل للعضو في بياناته
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tiered Access System */}
      <section className="py-24 relative bg-gradient-to-b from-black via-gold/5 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-gold/20 text-gold border-gold/40 mb-4">
              <Lock className="w-4 h-4 ml-2" />
              نظام الدخول المتدرج
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              ليس كل من يطرق الباب <span className="text-gradient-gold">يُسمح له بالدخول</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              آلية تحكم متطورة تضمن سلامة المجتمع من أول تفاعل
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Tier 1 */}
            <div className="relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gray-700 text-white">المستوى 1</Badge>
              </div>
              <Card className="glass-card h-full pt-8">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center mx-auto mb-6">
                    <Globe className="w-10 h-10 text-gray-400" />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-4">البوابة العامة</h3>
                  <div className="mb-4">
                    <span className="text-gold font-bold">مستوى الوصول:</span>
                    <p className="text-gray-400 text-sm mt-1">تصفح ملفات العشائر المحدودة</p>
                  </div>
                  <div className="mb-6">
                    <span className="text-gold font-bold">التحقق المطلوب:</span>
                    <p className="text-gray-400 text-sm mt-1">إنشاء حساب أساسي</p>
                  </div>
                  <ul className="text-right space-y-2 text-sm text-gray-400">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-gray-500" />
                      عرض الملفات العامة
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-gray-500" />
                      تصفح العشائر
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Tier 2 */}
            <div className="relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gold text-black">المستوى 2</Badge>
              </div>
              <Card className="glass-card h-full pt-8 border-gold/50">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-6">
                    <Shield className="w-10 h-10 text-gold" />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-4">العضوية المعلقة</h3>
                  <div className="mb-4">
                    <span className="text-gold font-bold">مستوى الوصول:</span>
                    <p className="text-gray-400 text-sm mt-1">الوصول إلى بوابة التقديم</p>
                  </div>
                  <div className="mb-6">
                    <span className="text-gold font-bold">التحقق المطلوب:</span>
                    <p className="text-gray-400 text-sm mt-1">ربط الهوية الموثق</p>
                  </div>
                  <ul className="text-right space-y-2 text-sm text-gray-400">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-gold" />
                      تقديم طلب انضمام
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-gold" />
                      التواصل مع القادة
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-gold" />
                      عرض الإحصائيات
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Tier 3 */}
            <div className="relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gold text-black">المستوى 3</Badge>
              </div>
              <Card className="glass-card h-full pt-8 vip-glow">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-gold flex items-center justify-center mx-auto mb-6">
                    <Crown className="w-10 h-10 text-black" />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-4">عضو كامل</h3>
                  <div className="mb-4">
                    <span className="text-gold font-bold">مستوى الوصول:</span>
                    <p className="text-gray-400 text-sm mt-1">الوصول الكامل للمنصة</p>
                  </div>
                  <div className="mb-6">
                    <span className="text-gold font-bold">التحقق المطلوب:</span>
                    <p className="text-gray-400 text-sm mt-1">موافقة القائد + هوية موثقة</p>
                  </div>
                  <ul className="text-right space-y-2 text-sm text-gray-400">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-gold" />
                      الوصول للمحتوى الحصري
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-gold" />
                      المشاركة في البطولات
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-gold" />
                      التواصل المباشر مع الفريق
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-gold" />
                      الوصول للاستراتيجيات
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-gold/20 text-gold border-gold/40 mb-4">
              <Zap className="w-4 h-4 ml-2" />
              كيفية العمل
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              ابدأ رحلتك في <span className="text-gradient-gold">ثلاث خطوات</span>
            </h2>
          </div>

          <div className="space-y-16">
            {/* Step 1 */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <img 
                  src="/images/step-1.jpg" 
                  alt="Identity Verification" 
                  className="rounded-2xl shadow-gold-lg w-full"
                />
              </div>
              <div className="order-1 md:order-2">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-black font-bold text-xl">
                    1
                  </div>
                  <Badge className="bg-gold/20 text-gold">الخطوة الأولى</Badge>
                </div>
                <h3 className="font-display text-3xl font-bold mb-4">ربط الهوية</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  قم بربط حسابك بالمنصة من خلال نظام التحقق الآمن. كل عضو يرتبط بشكل مشفر 
                  ببيانات اعتماده، مما يجعل الانتحال مستحيلاً ويضمن أص الهوية.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-gray-300">
                    <Shield className="w-5 h-5 text-gold" />
                    تحقق آمن وموثوق
                  </li>
                  <li className="flex items-center gap-3 text-gray-300">
                    <Shield className="w-5 h-5 text-gold" />
                    حماية ضد الانتحال
                  </li>
                  <li className="flex items-center gap-3 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-gold" />
                    هوية موثقة دائماً
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-black font-bold text-xl">
                    2
                  </div>
                  <Badge className="bg-gold/20 text-gold">الخطوة الثانية</Badge>
                </div>
                <h3 className="font-display text-3xl font-bold mb-4">الانضمام للعشيرة</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  تقدم بطلب الانضمام للعشيرة التي تختارها. يمكن لقادة العشائر التحقق من 
                  المستويات الفعلية والسجلات الحقيقية للأعضاء المحتملين قبل قبولهم.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-gray-300">
                    <Users className="w-5 h-5 text-gold" />
                    اختيار العشيرة المناسبة
                  </li>
                  <li className="flex items-center gap-3 text-gray-300">
                    <Target className="w-5 h-5 text-gold" />
                    مراجعة شاملة للطلب
                  </li>
                  <li className="flex items-center gap-3 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-gold" />
                    قبول موثق وآمن
                  </li>
                </ul>
              </div>
              <div>
                <img 
                  src="/images/step-2.jpg" 
                  alt="Join Clan" 
                  className="rounded-2xl shadow-gold-lg w-full"
                />
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <img 
                  src="/images/step-3.jpg" 
                  alt="Enjoy Benefits" 
                  className="rounded-2xl shadow-gold-lg w-full"
                />
              </div>
              <div className="order-1 md:order-2">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-black font-bold text-xl">
                    3
                  </div>
                  <Badge className="bg-gold/20 text-gold">الخطوة الثالثة</Badge>
                </div>
                <h3 className="font-display text-3xl font-bold mb-4">التمتع بالمزايا</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  ابدأ رحلتك التنافسية مع الوصول الكامل لجميع مميزات المنصة. استفد من 
                  الأدوات الإدارية، والتواصل الآمن، والاعتراف المجتمعي.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-gray-300">
                    <Trophy className="w-5 h-5 text-gold" />
                    المشاركة في البطولات
                  </li>
                  <li className="flex items-center gap-3 text-gray-300">
                    <MessageSquare className="w-5 h-5 text-gold" />
                    تواصل مباشر مع الفريق
                  </li>
                  <li className="flex items-center gap-3 text-gray-300">
                    <Award className="w-5 h-5 text-gold" />
                    كسب السمعة والمكانة
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Member Directory Preview */}
      <section className="py-24 relative bg-gradient-to-b from-black via-gold/5 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-gold/20 text-gold border-gold/40 mb-4">
                <Users className="w-4 h-4 ml-2" />
                الدليل الديناميكي للأعضاء
              </Badge>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                قلب المنصة النابض: <span className="text-gradient-gold">دليل الأعضاء الحيّ</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                عرض بصري للتسلسل الهرمي المجتمعي وإنجازات الأفراد. يتضمن ملفات الأعضاء 
                العاديين والنظام الحصري للعضوية المميزة (VIP).
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Gamepad2 className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">إحصائيات الألعاب الموثقة</h4>
                    <p className="text-sm text-gray-400">سجل المباريات والإنجازات مرتبط بالهوية الموثقة</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Crown className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">نظام VIP مميز</h4>
                    <p className="text-sm text-gray-400">لمحات بصرية مضيئة وبطاقات حصرية للأعضاء المميزين</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">إمكانيات التراسل المباشر</h4>
                    <p className="text-sm text-gray-400">تواصل فوري مع أعضاء الفريق والقادة</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="/images/member-directory.jpg" 
                alt="Member Directory" 
                className="rounded-2xl shadow-gold-lg w-full"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/20 rounded-full blur-3xl" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-gold/20 text-gold border-gold/40 mb-4">
              <MessageSquare className="w-4 h-4 ml-2" />
              الشهادات
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              ماذا يقول <span className="text-gradient-gold">قادة العشائر</span>؟
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <Card className="glass-card">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src="/images/testimonial-1.jpg" 
                    alt="Leader" 
                    className="w-16 h-16 rounded-full object-cover border-2 border-gold"
                  />
                  <div>
                    <h4 className="font-bold">أحمد الشمري</h4>
                    <p className="text-sm text-gold">قائد عشيرة النسور</p>
                  </div>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  "FF Community Hub غيّر طريقة إدارتي لعشيرتي. نظام الهوية الموثق سهّل 
                  علينا تجنيد اللاعبين الموثوقين وتجنب المشاكل."
                </p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 2 */}
            <Card className="glass-card vip-glow">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src="/images/testimonial-2.jpg" 
                    alt="Leader" 
                    className="w-16 h-16 rounded-full object-cover border-2 border-gold"
                  />
                  <div>
                    <h4 className="font-bold">سارة القحطاني</h4>
                    <p className="text-sm text-gold">قائدة عشيرة الفينيق</p>
                  </div>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  "الأدوات الإدارية رائعة! أستطيع متابعة أداء جميع الأعضاء وإدارة البطولات 
                  بسهولة. المنصة توفر لنا كل ما نحتاجه."
                </p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 3 */}
            <Card className="glass-card">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src="/images/testimonial-3.jpg" 
                    alt="Leader" 
                    className="w-16 h-16 rounded-full object-cover border-2 border-gold"
                  />
                  <div>
                    <h4 className="font-bold">خالد العتيبي</h4>
                    <p className="text-sm text-gold">قائد عشيرة الصقور</p>
                  </div>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  "نظام VIP يعطي قيمة حقيقية للاعبين المتميزين. رأينا زيادة كبيرة في 
                  مشاركة الأعضاء بعد تطبيق المنصة."
                </p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 relative bg-gradient-to-b from-black via-gold/5 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-gold/20 text-gold border-gold/40 mb-4">
              <TrendingUp className="w-4 h-4 ml-2" />
              خطط الأسعار
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              اختر <span className="text-gradient-gold">خطتك</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              خطط مرنة تناسب جميع احتياجات العشائر، من الفرق الصغيرة إلى المنظمات الكبيرة
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Basic Plan */}
            <Card className="glass-card">
              <CardContent className="p-8 text-center">
                <h3 className="font-display text-xl font-bold mb-2">العضوية الأساسية</h3>
                <p className="text-gray-400 text-sm mb-6">مناسبة للفرق الصغيرة</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gold">مجاني</span>
                </div>
                <ul className="text-right space-y-3 mb-8">
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    حتى 20 عضو
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    نظام الهوية الموثق
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    الدليل الأساسي
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    التواصل الأساسي
                  </li>
                </ul>
                <Button variant="outline" className="w-full border-gold text-gold hover:bg-gold hover:text-black">
                  ابدأ الآن
                </Button>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="glass-card scale-105 border-gold/50 vip-glow">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gold text-black">الأكثر شعبية</Badge>
              </div>
              <CardContent className="p-8 text-center">
                <h3 className="font-display text-xl font-bold mb-2">العضوية المتقدمة</h3>
                <p className="text-gray-400 text-sm mb-6">للفرق المتنامية</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gold">$29</span>
                  <span className="text-gray-400">/شهر</span>
                </div>
                <ul className="text-right space-y-3 mb-8">
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    حتى 100 عضو
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    جميع مميزات الأساسية
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    أدوات الإدارة المتقدمة
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    التحليلات والتقارير
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    دعم فني 24/7
                  </li>
                </ul>
                <Button className="w-full bg-gold text-black hover:bg-gold-light">
                  اختر الخطة
                </Button>
              </CardContent>
            </Card>

            {/* VIP Plan */}
            <Card className="glass-card">
              <CardContent className="p-8 text-center">
                <h3 className="font-display text-xl font-bold mb-2">العضوية المميزة</h3>
                <p className="text-gray-400 text-sm mb-6">للمنظمات الاحترافية</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gold">$99</span>
                  <span className="text-gray-400">/شهر</span>
                </div>
                <ul className="text-right space-y-3 mb-8">
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    أعضاء غير محدودين
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    جميع مميزات المتقدمة
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    نظام VIP كامل
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    API مخصص
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    مدير حساب مخصص
                  </li>
                </ul>
                <Button variant="outline" className="w-full border-gold text-gold hover:bg-gold hover:text-black">
                  تواصل معنا
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-gold/20 text-gold border-gold/40 mb-4">
              <TrendingUp className="w-4 h-4 ml-2" />
              مؤشرات النجاح
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              نتائج <span className="text-gradient-gold">تتحدث</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-6 glass-card rounded-2xl">
              <div className="text-4xl md:text-5xl font-bold text-gradient-gold mb-2">85%+</div>
              <p className="text-gray-400 text-sm">معدل الاحتفاظ بالأعضاء</p>
            </div>
            <div className="text-center p-6 glass-card rounded-2xl">
              <div className="text-4xl md:text-5xl font-bold text-gradient-gold mb-2">60%</div>
              <p className="text-gray-400 text-sm">تقليل وقت الإدارة</p>
            </div>
            <div className="text-center p-6 glass-card rounded-2xl">
              <div className="text-4xl md:text-5xl font-bold text-gradient-gold mb-2">4+</div>
              <p className="text-gray-400 text-sm">تفاعلات يومية لكل عضو</p>
            </div>
            <div className="text-center p-6 glass-card rounded-2xl">
              <div className="text-4xl md:text-5xl font-bold text-gradient-gold mb-2">90%</div>
              <p className="text-gray-400 text-sm">بقاء المجندين بعد 90 يوم</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 relative bg-gradient-to-b from-black via-gold/5 to-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-gold/20 text-gold border-gold/40 mb-4">
              <MessageSquare className="w-4 h-4 ml-2" />
              الأسئلة الشائعة
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              الأسئلة <span className="text-gradient-gold">الشائعة</span>
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="glass-card border-none rounded-lg px-6">
              <AccordionTrigger className="text-right hover:text-gold">
                كيف يعمل نظام الهوية الموثق؟
              </AccordionTrigger>
              <AccordionContent className="text-gray-400">
                يربط نظام الهوية كل عضو ببيانات اعتماده بشكل مشفر، مما يجعل الانتحال مستحيلاً. 
                بمجرد ربط الهوية، تصبح سجلات الإنجازات والمباريات أصولاً دائمة مرتبطة بهوية موثقة.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="glass-card border-none rounded-lg px-6">
              <AccordionTrigger className="text-right hover:text-gold">
                ما هي مميزات نظام VIP؟
              </AccordionTrigger>
              <AccordionContent className="text-gray-400">
                يتضمن نظام VIP لمحات بصرية مضيئة، بطاقات حصرية، شارات مميزة، أولوية الظهور في البحث، 
                وخيارات تخصيص موسعة. يُكتسب الوضع من خلال التميز التنافسي أو المساهمة المجتمعية.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="glass-card border-none rounded-lg px-6">
              <AccordionTrigger className="text-right hover:text-gold">
                كيف تتم حماية البيانات؟
              </AccordionTrigger>
              <AccordionContent className="text-gray-400">
                نستخدم تشفير شامل لجميع المعلومات الشخصية والسجلات التنافسية، مع بروتوكولات أمنية 
                صارمة تضمن عدم وصول البيانات لأطراف خارجية. نلتزم بأعلى معايير حماية البيانات العالمية.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="glass-card border-none rounded-lg px-6">
              <AccordionTrigger className="text-right hover:text-gold">
                هل يمكنني نقل عشيرتي بالكامل للمنصة؟
              </AccordionTrigger>
              <AccordionContent className="text-gray-400">
                نعم! نوفر أدوات ترحيل سهلة لنقل جميع أعضاء عشيرتك مع الحفاظ على البيانات والإنجازات. 
                فريق الدعم لدينا جاهز لمساعدتك في عملية الترحيل.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="glass-card border-none rounded-lg px-6">
              <AccordionTrigger className="text-right hover:text-gold">
                ما هي طرق الدفع المتاحة؟
              </AccordionTrigger>
              <AccordionContent className="text-gray-400">
                ندعم多种 طرق الدفع تشمل البطاقات الائتمانية، PayPal، والتحويلات البنكية. 
                للخطط السنوية، نوفر خصومات تصل إلى 20%.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/10 rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            ابدأ <span className="text-gradient-gold">رحلتك</span> الآن
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            انضم إلى آلاف اللاعبين والعشائر الذين يثقون بـ FF Community Hub لبناء مجتمعاتهم التنافسية
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gold text-black hover:bg-gold-light text-lg px-10 py-6 shadow-gold-lg"
            >
              انضم للمجتمع
              <ChevronLeft className="mr-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-gold text-gold hover:bg-gold/10 text-lg px-10 py-6"
            >
              تواصل مع المبيعات
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                  <Crown className="w-6 h-6 text-black" />
                </div>
                <span className="font-display text-xl font-bold text-gradient-gold">FF Community Hub</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                حيث تكون الهوية مؤكدة، والمكانة مكتسبة، والنصر مشترك. 
                منصة متكاملة لبناء مجتمعات ألعاب تنافسية قوية وموحدة.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center hover:bg-gold/20 transition-colors">
                  <Globe className="w-5 h-5 text-gold" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center hover:bg-gold/20 transition-colors">
                  <MessageSquare className="w-5 h-5 text-gold" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center hover:bg-gold/20 transition-colors">
                  <Gamepad2 className="w-5 h-5 text-gold" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('features')} className="text-gray-400 hover:text-gold transition-colors">المميزات</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="text-gray-400 hover:text-gold transition-colors">كيفية العمل</button></li>
                <li><button onClick={() => scrollToSection('pricing')} className="text-gray-400 hover:text-gold transition-colors">الأسعار</button></li>
                <li><button onClick={() => scrollToSection('faq')} className="text-gray-400 hover:text-gold transition-colors">الأسئلة الشائعة</button></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2">
                <li className="text-gray-400">support@ffcommunity.com</li>
                <li className="text-gray-400">+966 123 456 789</li>
                <li className="text-gray-400">الرياض، المملكة العربية السعودية</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gold/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2024 FF Community Hub. جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-gold text-sm transition-colors">سياسة الخصوصية</a>
              <a href="#" className="text-gray-500 hover:text-gold text-sm transition-colors">شروط الاستخدام</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
