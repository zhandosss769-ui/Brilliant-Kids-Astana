import { Instagram, MapPin, Mail, Phone } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full p-1 flex items-center justify-center overflow-hidden">
                <img src="/images/logo.png" alt="Logo" className="w-full h-full object-cover rounded-full" />
              </div>
              <h3 className="font-display text-2xl font-bold">Brilliant Kids</h3>
            </div>
            <p className="text-white/80 leading-relaxed font-body">
              Создаем атмосферу уюта и безопасности для гармоничного развития вашего ребенка в Астане.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl font-bold mb-6 border-b border-white/20 pb-2 inline-block">
              Навигация
            </h4>
            <ul className="space-y-3">
              <li><Link href="/" className="hover:text-white/70 transition-colors">Главная</Link></li>
              <li><Link href="/about" className="hover:text-white/70 transition-colors">О нас</Link></li>
              <li><Link href="/gallery" className="hover:text-white/70 transition-colors">Галерея</Link></li>
              <li><Link href="/contact" className="hover:text-white/70 transition-colors">Контакты</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-xl font-bold mb-6 border-b border-white/20 pb-2 inline-block">
              Контакты
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-6 h-6 shrink-0 mt-1 opacity-80" />
                <span>
                  г. Астана,<br/>
                  ул. Ахмет Байтурсынулы, 5
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 shrink-0 opacity-80" />
                <a href="tel:+77777511711" className="hover:underline">+7 777 751 1711</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0 opacity-80" />
                <a href="mailto:brillantkids889@gmail.com" className="hover:underline">brillantkids889@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-5 h-5 shrink-0 opacity-80" />
                <a 
                  href="https://www.instagram.com/brilliantkids.astana?igsh=a2pjeDM2Y2hvcWZk" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  @brilliantkids.astana
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center text-white/50 text-sm">
          <p>© {new Date().getFullYear()} Brilliant Kids Astana. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
