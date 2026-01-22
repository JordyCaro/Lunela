import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

interface ProductCardProps {
  image: string;
  name: string;
  material: string;
  category: string;
}

const ProductCard = ({ image, name, material, category }: ProductCardProps) => {
  const whatsappMessage = encodeURIComponent(
    `¡Hola! Me interesa el producto "${name}" de la categoría ${category}. ¿Podrían darme más información?`
  );
  const whatsappLink = `https://wa.me/573001234567?text=${whatsappMessage}`;

  return (
    <motion.div
      className="group relative glass-card rounded-2xl overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
        
        {/* Hover Overlay */}
        <motion.div
          className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Consultar
          </a>
        </motion.div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-display text-lg text-foreground mb-2">{name}</h3>
        
        <div className="space-y-1.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary/60" />
            <span>Talla única</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary/60" />
            <span>Material: {material}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent/60" />
            <span>Sobre pedido</span>
          </div>
        </div>

        {/* Mobile WhatsApp Button */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors lg:hidden"
        >
          <MessageCircle className="w-4 h-4" />
          Consultar por WhatsApp
        </a>
      </div>
    </motion.div>
  );
};

export default ProductCard;
