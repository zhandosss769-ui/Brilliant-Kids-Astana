import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Check } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-grow">
        {/* Header */}
        <section className="bg-primary text-white py-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Brilliant Kids — детский сад нового поколения в Highvill Astana</h1>
            <p className="text-xl max-w-3xl mx-auto text-white/90">
              Brilliant Kids — это современный детский сад, где гармонично сочетаются забота, безопасность и эффективное развитие ребёнка. Мы создали пространство, в котором дети растут счастливыми, уверенными в себе и любознательными.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-16 items-start">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="w-full md:w-1/2 relative sticky top-24"
              >
                <div className="space-y-6">
                  <div className="relative rounded-[2rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                    <img src="/images/programme_updated_final.jpeg" alt="Programme Schedule" className="w-full h-auto" />
                  </div>
                  <div className="relative rounded-[2rem] overflow-hidden shadow-2xl -rotate-2 hover:rotate-0 transition-transform duration-500">
                    <img src="/images/programme_updated.jpeg" alt="Updated Programme Schedule" className="w-full h-auto" />
                  </div>
                </div>
                <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block border border-primary/10">
                  <p className="font-display text-primary text-xl font-bold">Наш детский сад расположен в Highvill Astana — одном из самых безопасных и чистых ЖК города.</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="w-full md:w-1/2 space-y-12"
              >
                <div className="space-y-6">
                  <h2 className="text-4xl font-bold font-display text-primary">
                    Что ждёт вашего ребёнка в Brilliant Kids
                  </h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Мы предлагаем продуманную программу развития, направленную на раскрытие потенциала каждого ребёнка:
                  </p>
                  <ul className="grid grid-cols-1 gap-4">
                    {[
                      { icon: "🍎", text: "5-разовое сбалансированное питание" },
                      { icon: "🌿", text: "Прогулка на свежем воздухе 2 раза в день" },
                      { icon: "🎶", text: "Музыкальные занятия и развитие логического мышления" },
                      { icon: "🧠", text: "Развивающие занятия и подготовка к школе" },
                      { icon: "🇬🇧", text: "Английский язык с носителем языка" },
                      { icon: "🌍", text: "Обучение на трёх языках: казахском, русском и английском" },
                      { icon: "✨", text: "Обучение по «Гарвардской методике», направленной на развитие мышления, самостоятельности, эмоционального интеллекта и лидерских качеств" },
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 bg-secondary/10 p-4 rounded-xl border border-primary/5">
                        <span className="text-2xl shrink-0">{item.icon}</span>
                        <span className="text-lg text-gray-700">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  <h2 className="text-4xl font-bold font-display text-primary">
                    Особенности Гарвардского подхода в Brilliant Kids
                  </h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Мы делаем акцент на развитии личности ребёнка:
                  </p>
                  <ul className="space-y-3">
                    {[
                      "формирование критического и творческого мышления",
                      "развитие уверенности и инициативности",
                      "обучение через игру, диалог и исследование",
                      "развитие коммуникативных и социальных навыков",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-primary shrink-0" />
                        <span className="text-lg text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-primary/5 p-8 rounded-[2rem] border border-primary/10 space-y-4">
                  <h2 className="text-3xl font-bold font-display text-primary">Наша миссия</h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Мы помогаем детям раскрывать способности, формировать уверенность в себе, самостоятельность и любовь к обучению. В Brilliant Kids каждый ребёнок получает внимание, поддержку и комфортную среду для развития.
                  </p>
                </div>

                <div className="text-center pt-8">
                  <h3 className="text-2xl font-bold font-display text-primary mb-4">Приглашаем вас в Brilliant Kids</h3>
                  <p className="text-lg text-gray-600 mb-8">
                    Запишитесь на экскурсию и познакомьтесь с нашим детским садом лично. Мы с радостью покажем вам условия, программу и ответим на все вопросы.
                  </p>
                  <Link href="/contact">
                    <Button size="lg" className="rounded-full px-12 py-6 text-xl shadow-xl hover-elevate">
                      Записаться на экскурсию
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold font-display text-primary mb-4">Стоимость</h2>
              <p className="text-gray-600">Прозрачные условия без скрытых платежей</p>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Standard Plan */}
              <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-transparent hover:border-primary/10 transition-all">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Стандартный</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-primary">150 000 ₸</span>
                    <span className="text-gray-500">/ месяц</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Полный день пребывания</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>5-разовое сбалансированное питание</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Все развивающие занятия включены</span>
                  </li>
                </ul>
                <div className="pt-6 border-t border-gray-100">
                   <p className="text-sm text-gray-500 text-center">Депозит: 55 000 ₸ (вносится один раз)</p>
                </div>
              </div>

              {/* Voucher Plan */}
              <div className="bg-primary text-white rounded-3xl p-8 shadow-xl relative overflow-hidden transform md:-translate-y-4">
                <div className="absolute top-4 right-4 bg-white/20 px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
                  Выгодно
                </div>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">С ваучером</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">115 000 ₸</span>
                    <span className="text-white/80">/ месяц</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-white/90">
                    <div className="bg-white/20 p-1 rounded-full"><Check className="w-3 h-3" /></div>
                    <span>Государственная дотация</span>
                  </li>
                  <li className="flex items-start gap-3 text-white/90">
                    <div className="bg-white/20 p-1 rounded-full"><Check className="w-3 h-3" /></div>
                    <span>Полный пакет услуг</span>
                  </li>
                  <li className="flex items-start gap-3 text-white/90">
                    <div className="bg-white/20 p-1 rounded-full"><Check className="w-3 h-3" /></div>
                    <span>Те же условия, выгоднее цена</span>
                  </li>
                </ul>
                <div className="pt-6 border-t border-white/20">
                   <p className="text-sm text-white/60 text-center">Депозит: 55 000 ₸ (вносится один раз)</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
