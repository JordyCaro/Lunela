import { motion } from "framer-motion";
import lunelaLogo from "@/assets/lunela-logo.png";

const LunelaLogo = ({ className = "", showByLine = true }: { className?: string; showByLine?: boolean }) => {
  return (
    <motion.div 
      className={`flex flex-col items-center ${className}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Logo Image - Reduced size with transparent background */}
      <motion.img
        src={lunelaLogo}
        alt="Lunela Style - Estilo que Empodera"
        className="w-64 md:w-80 lg:w-96 xl:w-[400px] h-auto drop-shadow-2xl"
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ filter: 'drop-shadow(0 25px 50px rgba(0,0,0,0.5))' }}
      />
      
      {/* By Leonela Caro - Closer to logo */}
      {showByLine && (
        <motion.span 
          className="text-sm md:text-base lg:text-lg tracking-[0.15em] text-white/90 mt-2 md:mt-3 font-bold italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
        >
          By Leonela Caro
        </motion.span>
      )}
    </motion.div>
  );
};

export default LunelaLogo;
