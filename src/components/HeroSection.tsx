import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import LunelaLogo from "./LunelaLogo";
import { ArrowDown } from "lucide-react";

interface HeroSectionProps {
  onExplore: () => void;
}

const HeroSection = ({ onExplore }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#16222f] via-[#0d151d] to-[#070a10]"
    >
      {/* Enhanced Animated Background Elements - Behind everything (z-0), positioned to avoid content */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Floating orbs positioned in corners and edges, away from center content */}
        <motion.div
          className="absolute -top-20 -left-20 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-lunela-pink/10 blur-3xl"
          animate={{ 
            x: [0, 30, 0], 
            y: [0, 20, 0],
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-20 -right-20 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-lunela-turquoise/8 blur-3xl"
          animate={{ 
            x: [0, -30, 0], 
            y: [0, -20, 0],
            scale: [1, 1.15, 1],
            opacity: [0.15, 0.3, 0.15]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/4 -right-32 md:-right-40 lg:-right-48 w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full bg-lunela-lilac/8 blur-3xl"
          animate={{ 
            x: [0, -20, 0], 
            y: [0, 30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 -left-32 md:-left-40 lg:-left-48 w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full bg-primary/8 blur-3xl"
          animate={{ 
            x: [0, 20, 0], 
            y: [0, -30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Content with parallax - Above animations (z-10) */}
      <motion.div 
        className="relative z-10 text-center px-4 sm:px-6 md:px-8 lg:px-12 max-w-6xl mx-auto w-full py-8 md:py-12"
        style={{ y, opacity }}
      >
        {/* Logo Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 md:mb-12 lg:mb-16"
        >
          <LunelaLogo className="mb-4 md:mb-6" />
        </motion.div>

        {/* Enhanced Text with Beautiful Styling */}
        <motion.div
          className="mb-8 md:mb-12 lg:mb-16 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Decorative gradient background for text */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 blur-3xl rounded-3xl -z-10" />
          
          {/* Text container with glass effect */}
          <div className="relative px-6 sm:px-8 md:px-12 py-8 sm:py-10 md:py-12 rounded-3xl backdrop-blur-sm bg-gradient-to-b from-white/5 to-transparent border border-white/10">
            <motion.p
              className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-white font-light max-w-4xl mx-auto leading-relaxed md:leading-relaxed relative z-10"
              style={{ 
                textShadow: '0 0 30px rgba(255,255,255,0.3), 0 0 60px rgba(255,255,255,0.2), 0 2px 4px rgba(0,0,0,0.8)',
                WebkitTextStroke: '0.5px rgba(255,255,255,0.5)',
                WebkitTextFillColor: 'white',
                letterSpacing: '0.02em'
              }}
            >
              <span className="inline-block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent font-medium">
                Descubre
              </span>
              {' '}nuestra colección exclusiva de blusas para dama y caballero diseñadas para{' '}
              <span className="inline-block bg-gradient-to-r from-secondary via-primary to-accent bg-clip-text text-transparent font-medium">
                realzar un estilo único
              </span>
              , para los que no le temen a{' '}
              <span className="inline-block bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent font-medium">
                verse demasiado bien
              </span>
              .
            </motion.p>
            
            {/* Decorative sparkles */}
            <motion.div
              className="absolute top-4 left-4 w-2 h-2 rounded-full bg-primary/60 blur-sm"
              animate={{ 
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{ duration: 2, repeat: Infinity, delay: 0 }}
            />
            <motion.div
              className="absolute top-6 right-8 w-1.5 h-1.5 rounded-full bg-secondary/60 blur-sm"
              animate={{ 
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
            />
            <motion.div
              className="absolute bottom-6 left-8 w-1.5 h-1.5 rounded-full bg-accent/60 blur-sm"
              animate={{ 
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 1 }}
            />
            <motion.div
              className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-primary/50 blur-sm"
              animate={{ 
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{ duration: 2.3, repeat: Infinity, delay: 1.5 }}
            />
          </div>
        </motion.div>

        {/* Enhanced Buttons with Borders - Responsive */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 px-4 sm:px-6"
        >
          {/* Primary Button with Strong Border */}
          <motion.button
            onClick={onExplore}
            className="group relative px-8 sm:px-10 md:px-12 py-4 sm:py-5 md:py-6 rounded-full overflow-hidden shadow-2xl border-4 border-white/30 hover:border-white/50 transition-all duration-300 z-10 w-full sm:w-auto"
            whileHover={{ scale: 1.08, y: -4 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary opacity-95 group-hover:opacity-100"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundSize: "200% 200%",
              }}
            />
            <span className="relative z-10 text-sm sm:text-base md:text-lg font-bold tracking-wider uppercase text-white flex items-center justify-center gap-2 sm:gap-3">
              Explorar Catálogo
            </span>
          </motion.button>

          {/* Secondary Button with Strong Border */}
          <motion.a
            href="#info"
            className="group px-6 sm:px-8 md:px-10 py-4 sm:py-5 md:py-6 rounded-full glass-card border-4 border-primary/40 hover:border-primary/70 transition-all duration-300 backdrop-blur-md bg-background/20 shadow-xl z-10 w-full sm:w-auto"
            whileHover={{ scale: 1.08, y: -4 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="text-sm sm:text-base md:text-lg font-bold text-white flex items-center justify-center gap-2 sm:gap-3">
              Conoce Más
              <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-1 transition-transform" />
            </span>
          </motion.a>
        </motion.div>

        {/* Decorative Elements - Positioned in corners, away from content */}
        <motion.div
          className="absolute top-4 left-4 md:top-8 md:left-8 lg:top-12 lg:left-12 hidden md:block z-[5] pointer-events-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-primary/15 bg-primary/3 backdrop-blur-sm" />
        </motion.div>

        <motion.div
          className="absolute top-4 right-4 md:top-8 md:right-8 lg:top-12 lg:right-12 hidden md:block z-[5] pointer-events-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-secondary/15 bg-secondary/3 backdrop-blur-sm" />
        </motion.div>

        <motion.div
          className="absolute bottom-4 left-4 md:bottom-8 md:left-8 lg:bottom-12 lg:left-12 hidden md:block z-[5] pointer-events-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-accent/15 bg-accent/3 backdrop-blur-sm" />
        </motion.div>

        <motion.div
          className="absolute bottom-4 right-4 md:bottom-8 md:right-8 lg:bottom-12 lg:right-12 hidden md:block z-[5] pointer-events-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
        >
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-primary/12 bg-primary/3 backdrop-blur-sm" />
        </motion.div>

      </motion.div>
    </section>
  );
};

export default HeroSection;
