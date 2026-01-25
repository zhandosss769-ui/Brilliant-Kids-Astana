import { motion } from "framer-motion";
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
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">О нашем садике</h1>
            <p className="text-xl max-w-2xl mx-auto text-white/90">
              Место, где каждый ребенок чувствует себя как дома
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="w-full md:w-1/2 relative"
              >
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img src="/images/photo6.jpeg" alt="Caregivers" className="w-full h-auto" />
                </div>
                <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
                  <p className="font-display text-primary text-xl font-bold">"Мы любим детей!"</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="w-full md:w-1/2 space-y-8"
              >
                <div>
                  <h2 className="text-4xl font-bold font-display text-primary mb-6">
                    О нас
                  </h2>
                  <div className="text-lg text-gray-700 leading-relaxed border-l-4 border-primary/20 pl-6 space-y-4">
                    <p>
                      Brilliant Kids — детский сад нового поколения, расположенный в самом безопасном и чистом ЖК города — Highvill Astana!
                    </p>
                    <p>
                      Наших деток ждёт увлекательное и продуманное расписание:
                    </p>
                    <ul className="list-none space-y-2">
                      <li>* 5-разовое сбалансированное питание 🍎</li>
                      <li>* прогулки на свежем воздухе 2 раза в день 🌿</li>
                      <li>* занятия музыкой и развитием логики 🎶🧠</li>
                      <li>* английский язык с носителем языка 🇬🇧</li>
                      <li>* обучение по Гарвардской методике, направленной на развитие мышления, самостоятельности и лидерских качеств ✨</li>
                    </ul>
                    <p>
                      Brilliant Kids — это пространство, где дети растут счастливыми, уверенными и любознательными 💛
                    </p>
                    <p className="font-bold text-primary italic">
                      Присоединяйтесь к нам 😉
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {["Индивидуальный подход", "Здоровое питание", "Безопасная среда", "Творческое развитие"].map((item) => (
                    <div key={item} className="flex items-center gap-3 bg-secondary/20 p-4 rounded-xl">
                      <div className="bg-primary/10 p-2 rounded-full">
                         <Check className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-medium text-gray-800">{item}</span>
                    </div>
                  ))}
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
