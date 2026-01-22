import { motion } from "framer-motion";
import lunelaLogo from "@/assets/lunela-logo.jpg";

const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-border/50 section-bg-1">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.div
            className="flex flex-col items-center md:items-start"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <img 
              src={lunelaLogo} 
              alt="Lunela Style" 
              className="w-24 h-auto rounded-lg shadow-sm mb-1"
            />
            <p className="text-[10px] text-muted-foreground italic">By Leonela Caro</p>
          </motion.div>

          {/* Slogan */}
          <motion.p
            className="text-sm text-muted-foreground italic"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            "Estilo que empodera"
          </motion.p>

          {/* Copyright */}
          <motion.p
            className="text-xs text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            © 2024 Lunela Style. Todos los derechos reservados.
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;