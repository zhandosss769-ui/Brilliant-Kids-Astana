import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    { src: "/images/photo1.jpeg", alt: "Праздник" },
    { src: "/images/photo2.jpeg", alt: "Логика" },
    { src: "/images/photo3.jpeg", alt: "Хореография" },
    { src: "/images/photo4.jpeg", alt: "Развитие речи" },
    { src: "/images/photo5.jpeg", alt: "Программа" },
    { src: "/images/photo6.jpeg", alt: "Расписание" },
    { src: "/images/photo7.jpeg", alt: "Режим дня" },
    { src: "/images/photo8.jpeg", alt: "Группы" },
    { src: "/images/photo9.jpeg", alt: "Наша миссия" },
    { src: "/images/photo10.jpeg", alt: "Дополнительно" },
    { src: "/images/photo11.jpeg", alt: "Успешные дети" },
    { src: "/images/photo12.jpeg", alt: "Качественное образование" },
    { src: "/images/photo13.jpeg", alt: "Сайт Indigo" },
    { src: "/images/photo14.jpeg", alt: "Дети 1" },
    { src: "/images/photo15.jpeg", alt: "Дети 2" },
    { src: "/images/photo16.jpeg", alt: "Дети 3" },
    { src: "/images/photo17.jpeg", alt: "Осенний праздник" },
    { src: "/images/photo18.jpeg", alt: "Группа на празднике" },
    { src: "/images/photo19.jpeg", alt: "Педагоги и дети" },
    { src: "/images/photo20.jpeg", alt: "Выступление мальчиков" },
    { src: "/images/photo21.jpeg", alt: "Выступление девочек" },
    { src: "/images/photo22.jpeg", alt: "Вручение грамот" },
    { src: "/images/photo23.jpeg", alt: "Общее фото" },
    { src: "/images/photo24.jpeg", alt: "Группа в голубом" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-secondary/30 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-primary mb-6">Наша Галерея</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Взгляните на жизнь нашего садика изнутри. Каждый день у нас наполнен радостью и открытиями.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {images.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
                >
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white font-display text-lg">{img.alt}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
