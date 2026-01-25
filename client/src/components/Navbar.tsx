import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X, Instagram, Phone, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Главная" },
    { href: "/about", label: "О нас" },
    { href: "/gallery", label: "Галерея" },
    { href: "/contact", label: "Контакты" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-primary/10 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 overflow-hidden rounded-full border-2 border-primary group-hover:scale-105 transition-transform duration-300">
              <img 
                src="/images/logo.png" 
                alt="Brilliant Kids Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display text-2xl font-bold text-primary group-hover:text-primary/80 transition-colors">
              Brilliant Kids
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "font-medium text-lg transition-colors duration-200 hover:text-primary",
                  location === link.href 
                    ? "text-primary font-bold border-b-2 border-primary" 
                    : "text-gray-600"
                )}
              >
                {link.label}
              </Link>
            ))}
            
            <a 
              href="https://wa.me/77777511711" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 shadow-md hover:shadow-lg transition-all">
                <Phone className="w-4 h-4 mr-2" />
                Связаться
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-primary hover:bg-primary/5 transition-colors"
          >
            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-4 py-3 rounded-lg text-lg font-medium transition-colors",
                  location === link.href 
                    ? "bg-primary/5 text-primary" 
                    : "text-gray-600 hover:bg-gray-50"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 px-4 flex gap-4">
              <a href="https://instagram.com/brilliantkids.astana" target="_blank" rel="noopener noreferrer" className="p-2 bg-pink-100 rounded-full text-pink-600">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://wa.me/77777511711" target="_blank" rel="noopener noreferrer" className="p-2 bg-green-100 rounded-full text-green-600">
                <Phone className="w-6 h-6" />
              </a>
              <a href="https://2gis.kz/astana/geo/70000001088863043" target="_blank" rel="noopener noreferrer" className="p-2 bg-blue-100 rounded-full text-blue-600">
                <MapPin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
