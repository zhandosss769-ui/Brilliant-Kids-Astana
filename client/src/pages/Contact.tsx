import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { MapPin, Phone, Instagram, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-primary text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Контакты</h1>
            <p className="text-xl max-w-2xl mx-auto text-white/90">
              Мы всегда рады видеть вас и ваших детей!
            </p>
          </div>
        </section>

        <section className="py-20 -mt-10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Contact Information Cards */}
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Address */}
                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Адрес</h3>
                    <p className="text-gray-600">
                      г. Астана,<br/>
                      ул. Ахмет Байтурсынулы, 5
                    </p>
                    <a 
                      href="https://2gis.kz/astana/geo/70000001088863043" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary font-medium mt-3 inline-block hover:underline"
                    >
                      Показать на 2GIS →
                    </a>
                  </div>

                  {/* Phone */}
                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                      <Phone className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Телефон / WhatsApp</h3>
                    <p className="text-gray-600">
                      Всегда на связи
                    </p>
                    <a 
                      href="https://wa.me/77777511711" 
                      target="_blank"
                      rel="noopener noreferrer" 
                      className="text-green-600 font-bold mt-3 inline-block hover:underline text-lg"
                    >
                      +7 777 751 1711
                    </a>
                  </div>

                  {/* Social */}
                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                    <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                      <Instagram className="w-6 h-6 text-pink-600" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Instagram</h3>
                    <p className="text-gray-600">
                      Следите за новостями
                    </p>
                    <a 
                      href="https://www.instagram.com/brilliantkids.astana?igsh=a2pjeDM2Y2hvcWZk" 
                      target="_blank"
                      rel="noopener noreferrer" 
                      className="text-pink-600 font-medium mt-3 inline-block hover:underline"
                    >
                      @brilliantkids.astana
                    </a>
                  </div>

                  {/* Working Hours (Implied) */}
                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                      <Clock className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Режим работы</h3>
                    <p className="text-gray-600">
                      Пн - Пт: 08:00 - 19:00<br/>
                      Сб - Вс: Выходной
                    </p>
                  </div>
                </div>

                {/* Map Embed */}
                <div className="bg-white p-2 rounded-2xl shadow-lg border border-gray-100 h-64 overflow-hidden">
                   <iframe 
                     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2503.799797815254!2d71.4589!3d51.1319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x424581362e578c79%3A0x6b7770802c6383e!2sAkhmet%20Baitursynuly%20St%205%2C%20Astana%20020000%2C%20Kazakhstan!5e0!3m2!1sen!2sus!4v1709664000000!5m2!1sen!2sus" 
                     width="100%" 
                     height="100%" 
                     style={{ border: 0 }} 
                     allowFullScreen={false} 
                     loading="lazy" 
                     referrerPolicy="no-referrer-when-downgrade"
                     title="Google Map"
                   ></iframe>
                </div>
              </div>

              {/* Form */}
              <ContactForm />

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
