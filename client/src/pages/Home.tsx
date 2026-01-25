import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight, Star, Heart, Shield, Sparkles } from "lucide-react";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-primary">
          {/* Background overlay image */}
          <div className="absolute inset-0 z-0 opacity-40">
             <img 
               src="/images/photo5.jpeg" 
               alt="Happy children" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary"></div>
          </div>

          <div className="container relative z-10 px-4 text-center">
            <motion.div
              initial="initial"
              animate="animate"
              variants={fadeIn}
              className="max-w-4xl mx-auto space-y-6"
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white text-shadow-lg mb-4">
                Brilliant Kids
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-2xl mx-auto drop-shadow-md">
                Детский сад нового поколения в Астане
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 rounded-full font-bold shadow-xl transition-transform hover:-translate-y-1">
                    Записаться
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full font-bold bg-transparent">
                    Узнать больше
                  </Button>
                </Link>
              </div>

              {/* Circles Section */}
              <div className="flex justify-center gap-4 md:gap-8 pt-12 overflow-x-auto pb-4">
                {[
                  { src: "/images/photo14.jpeg", alt: "Child 1" },
                  { src: "/images/photo15.jpeg", alt: "Child 2" },
                  { src: "/images/photo16.jpeg", alt: "Child 3" }
                ].map((child, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.2 }}
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl shrink-0"
                  >
                    <img src={child.src} alt={child.alt} className="w-full h-full object-cover" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Decorative wave at bottom */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 320" className="w-full h-auto text-background fill-current">
              <path fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            </svg>
          </div>
        </section>

        {/* Features Preview */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display text-primary">Почему мы?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Мы создаем идеальные условия для роста и развития вашего малыша
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Heart className="w-10 h-10 text-primary" />,
                  title: "С любовью к детям",
                  desc: "Наши воспитатели — это не просто педагоги, а настоящие друзья для ваших детей."
                },
                {
                  icon: <Shield className="w-10 h-10 text-primary" />,
                  title: "Безопасность",
                  desc: "Закрытая территория, видеонаблюдение и строгий контроль доступа."
                },
                {
                  icon: <Sparkles className="w-10 h-10 text-primary" />,
                  title: "Развитие",
                  desc: "Увлекательные занятия, творчество, спорт и подготовка к школе."
                }
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="bg-white p-8 rounded-3xl shadow-lg border border-primary/5 hover:border-primary/20 hover:shadow-xl transition-all group"
                >
                  <div className="mb-6 p-4 bg-primary/5 rounded-2xl inline-block group-hover:bg-primary/10 transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 font-display text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Teaser */}
        <section className="py-20 bg-secondary/30 relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display text-primary">Наша программа</h2>
                <p className="text-lg text-gray-600">
                  Увлекательные занятия и продуманный режим дня
                </p>
              </div>
              <Link href="/gallery">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-6">
                  Смотреть все фото <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { title: "Логика", img: "/images/photo2.jpeg" },
                { title: "Хореография", img: "/images/photo3.jpeg" },
                { title: "Развитие речи", img: "/images/photo4.jpeg" },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-primary/5 group">
                  <div className="h-64 overflow-hidden">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-2xl font-bold text-primary">{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <img src="/images/photo5.jpeg" alt="Programme" className="rounded-2xl shadow-md w-full" />
              <img src="/images/photo6.jpeg" alt="Programme" className="rounded-2xl shadow-md w-full" />
              <img src="/images/photo7.jpeg" alt="Programme" className="rounded-2xl shadow-md w-full" />
            </div>
          </div>
        </section>

        {/* Info Boxes */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[8, 9, 10, 11, 12, 13].map((num) => (
                  <div key={num} className="rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <img src={`/images/photo${num}.jpeg`} alt={`Info ${num}`} className="w-full h-auto" />
                  </div>
                ))}
             </div>
          </div>
        </section>

        {/* Gallery Teaser - Original Grid Style */}
        <section className="py-20 bg-secondary/10 relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display text-primary">Яркие моменты</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[500px]">
              <div className="col-span-2 row-span-2 relative rounded-3xl overflow-hidden shadow-lg group">
                <img src="/images/photo17.jpeg" alt="Kids playing" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="relative rounded-3xl overflow-hidden shadow-lg group">
                <img src="/images/photo18.jpeg" alt="Activities" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="relative rounded-3xl overflow-hidden shadow-lg group">
                <img src="/images/photo19.jpeg" alt="Classroom" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="col-span-2 relative rounded-3xl overflow-hidden shadow-lg group">
                <img src="/images/photo23.jpeg" alt="Learning" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
