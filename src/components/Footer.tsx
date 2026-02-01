import { motion } from "framer-motion";
import lunelaLogo from "@/assets/lunela-logo.png";
import whatsappLogo from "@/assets/logo-whats.png";
import { Heart, Instagram, Mail, Phone, MapPin, Sparkles, ShoppingBag, Info } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Lunela Style",
      items: [
        { label: "Sobre Nosotros", href: "#info" },
        { label: "Nuestro Catálogo", href: "#catalogo" },
        { label: "Cómo Funciona", href: "#info" },
        { label: "Política de Envíos", href: "#" },
      ]
    },
    {
      title: "Productos",
      items: [
        { label: "Camisetas Dama", href: "#catalogo" },
        { label: "Bodys", href: "#catalogo" },
        { label: "Corsets", href: "#catalogo" },
        { label: "Camisetas Hombre", href: "#catalogo" },
      ]
    },
    {
      title: "Contacto",
      items: [
        { label: "+57 300 123 4567", href: "https://wa.me/573001234567", icon: Phone },
        { label: "contacto@lunelastyle.com", href: "mailto:contacto@lunelastyle.com", icon: Mail },
        { label: "Colombia", href: "#", icon: MapPin },
        { label: "@lunelastyle", href: "https://instagram.com/lunelastyle", icon: Instagram },
      ]
    }
  ];

  return (
    <footer className="py-8 md:py-10 px-4 border-t border-white/10 bg-gradient-to-b from-[#16222f] via-[#0d151d] to-[#070a10] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-secondary/5 blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-6">
          {/* Brand Column */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="mb-3"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                src={lunelaLogo}
                alt="Lunela Style"
                className="w-24 md:w-32 h-auto drop-shadow-2xl mb-2"
                style={{ filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.5))' }}
              />
            </motion.div>
            <p className="text-[10px] md:text-xs text-white/80 italic font-bold mb-3">
              By Leonela Caro
            </p>
            <p className="text-xs text-white/90 leading-relaxed mb-4">
              Estilo que empodera. Prendas únicas diseñadas para realzar tu personalidad y hacerte sentir increíble.
            </p>

            {/* Social Links */}
            <div className="flex gap-2">
              <motion.a
                href="https://instagram.com/lunelastyle"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors border border-primary/20"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="https://wa.me/573001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-secondary/10 hover:bg-secondary/20 text-secondary transition-colors border border-secondary/20"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                aria-label="WhatsApp"
              >
                <img src={whatsappLogo} alt="WhatsApp" className="w-4 h-4 object-contain brightness-0 invert" />
              </motion.a>
            </div>
          </motion.div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
            >
              <h3 className="text-white font-display text-base mb-3 flex items-center gap-2">
                {section.title === "Lunela Style" && <Sparkles className="w-3.5 h-3.5 text-primary" />}
                {section.title === "Productos" && <ShoppingBag className="w-3.5 h-3.5 text-secondary" />}
                {section.title === "Contacto" && <Info className="w-3.5 h-3.5 text-accent" />}
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  return (
                    <li key={itemIndex}>
                      <motion.a
                        href={item.href}
                        target={item.href.startsWith("http") || item.href.startsWith("mailto") || item.href.startsWith("https") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") || item.href.startsWith("https") ? "noopener noreferrer" : undefined}
                        className="text-xs text-white/70 hover:text-primary transition-colors flex items-center gap-2 group"
                        whileHover={{ x: 4 }}
                      >
                        {Icon && <Icon className="w-3.5 h-3.5 text-primary/60 group-hover:text-primary transition-colors" />}
                        <span>{item.label}</span>
                      </motion.a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-4" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Slogan */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >

          </motion.div>

          {/* Copyright and Developer */}
          <motion.div
            className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-right"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-xs text-white/70">
              © {currentYear} Lunela Style. Todos los derechos reservados.
            </p>
            <span className="hidden md:inline text-white/50">|</span>
            <motion.a
              href="https://nemco-net.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/70 hover:text-primary transition-colors flex items-center gap-1 group"
              whileHover={{ scale: 1.05 }}
            >
              <span>Desarrollado por</span>
              <span className="font-bold text-primary group-hover:underline">Nemco-Net</span>
              <Sparkles className="w-3 h-3 text-primary" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
