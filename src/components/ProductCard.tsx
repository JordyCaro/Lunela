import { motion } from "framer-motion";
import { MessageCircle, Heart, Eye } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  image: string;
  name: string;
  material: string;
  category: string;
}

const ProductCard = ({ image, name, material, category }: ProductCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const whatsappMessage = encodeURIComponent(
    `¡Hola! Me interesa el producto "${name}" de la categoría ${category}. ¿Podrían darme más información?`
  );
  const whatsappLink = `https://wa.me/573001234567?text=${whatsappMessage}`;

  return (
    <motion.div
      className="group relative glass-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      {/* Image Container with improved loading */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted/20">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </div>
        )}
        <motion.img
          src={image}
          alt={name}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        
        {/* Enhanced Hover Overlay */}
        <motion.div
          className="absolute inset-0 bg-background/90 backdrop-blur-md flex flex-col items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={false}
        >
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium text-sm shadow-lg"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <MessageCircle className="w-4 h-4" />
            Consultar por WhatsApp
          </motion.a>
          
          <motion.button
            onClick={() => setIsLiked(!isLiked)}
            className="p-3 rounded-full glass-card border border-primary/30 hover:border-primary/60 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Heart 
              className={`w-5 h-5 transition-colors ${
                isLiked ? 'fill-primary text-primary' : 'text-foreground/60'
              }`}
            />
          </motion.button>
        </motion.div>

        {/* Category Badge */}
        <motion.div
          className="absolute top-4 left-4 px-3 py-1 rounded-full bg-background/80 backdrop-blur-sm text-xs font-medium text-foreground"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          {category}
        </motion.div>

        {/* Quick View Indicator */}
        <motion.div
          className="absolute top-4 right-4 p-2 rounded-full bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <Eye className="w-4 h-4 text-foreground/70" />
        </motion.div>
      </div>

      {/* Enhanced Info Section */}
      <div className="p-5">
        <motion.h3 
          className="font-display text-lg md:text-xl text-foreground mb-3 group-hover:text-primary transition-colors"
          layout
        >
          {name}
        </motion.h3>
        
        <div className="space-y-2 text-xs md:text-sm text-muted-foreground">
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <span className="w-2 h-2 rounded-full bg-primary/60 animate-pulse" />
            <span>Talla única</span>
          </motion.div>
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <span className="w-2 h-2 rounded-full bg-secondary/60 animate-pulse" style={{ animationDelay: '0.2s' }} />
            <span>Material: {material}</span>
          </motion.div>
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <span className="w-2 h-2 rounded-full bg-accent/60 animate-pulse" style={{ animationDelay: '0.4s' }} />
            <span>Sobre pedido</span>
          </motion.div>
        </div>

        {/* Mobile WhatsApp Button - Enhanced */}
        <motion.a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 text-primary text-sm font-medium hover:from-primary/20 hover:to-accent/20 transition-all border border-primary/20 hover:border-primary/40 lg:hidden"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <MessageCircle className="w-4 h-4" />
          Consultar por WhatsApp
        </motion.a>
      </div>
    </motion.div>
  );
};

export default ProductCard;
