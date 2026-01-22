import { motion } from "framer-motion";
import lunelaLogo from "@/assets/lunela-logo.jpg";

const LunelaLogo = ({ className = "", showByLine = true }: { className?: string; showByLine?: boolean }) => {
  return (
    <motion.div 
      className={`flex flex-col items-center ${className}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Logo Image */}
      <motion.img
        src={lunelaLogo}
        alt="Lunela Style - Estilo que Empodera"
        className="w-48 md:w-64 lg:w-72 h-auto rounded-2xl shadow-lg"
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* By Leonela Caro */}
      {showByLine && (
        <motion.span 
          className="text-xs md:text-sm tracking-[0.15em] text-muted-foreground mt-3 font-bold italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          By Leonela Caro
        </motion.span>
      )}
    </motion.div>
  );
};

export default LunelaLogo;