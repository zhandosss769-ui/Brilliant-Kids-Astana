import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    { src: "/images/photo1.jpeg", alt: "Праздник" },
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
              Взгляните на жизнь нашего детского сада изнутри. Каждый день здесь наполнен радостью, открытиями и теплом.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {images.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="aspect-square relative group rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
                >
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                  />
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
