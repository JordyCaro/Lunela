import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "./ProductCard";
import { Sparkles, ShoppingBag } from "lucide-react";

interface CatalogSectionProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

// Sample products data
const products = [
  // Camisetas Dama
  { id: 1, name: "Camiseta Luna Creciente", material: "Algodón 100%", category: "camisetas", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop" },
  { id: 2, name: "Camiseta Estrella Pastel", material: "Algodón Premium", category: "camisetas", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&h=800&fit=crop" },
  { id: 3, name: "Camiseta Aurora", material: "Jersey Suave", category: "camisetas", image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600&h=800&fit=crop" },
  
  // Bodys
  { id: 4, name: "Body Celestial", material: "Licra Premium", category: "bodys", image: "https://images.unsplash.com/photo-1617331721458-bd3bd3f9c7f8?w=600&h=800&fit=crop" },
  { id: 5, name: "Body Elegance", material: "Nylon Stretch", category: "bodys", image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&h=800&fit=crop" },
  { id: 6, name: "Body Nocturno", material: "Microfibra", category: "bodys", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop" },
  
  // Corsets
  { id: 7, name: "Corset Victorian Dream", material: "Satín con ballenas", category: "corsets", image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&h=800&fit=crop" },
  { id: 8, name: "Corset Moonlight", material: "Brocado Premium", category: "corsets", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop" },
  { id: 9, name: "Corset Empoderada", material: "Malla con estructura", category: "corsets", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&h=800&fit=crop" },
  
  // Camisetas Hombre
  { id: 10, name: "Camiseta Urban Night", material: "Algodón 100%", category: "hombre", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop" },
  { id: 11, name: "Camiseta Cosmos", material: "Algodón Pima", category: "hombre", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=800&fit=crop" },
  { id: 12, name: "Camiseta Eclipse", material: "Jersey Premium", category: "hombre", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=800&fit=crop" },
];

const categoryTitles: Record<string, string> = {
  all: "Toda la Colección",
  camisetas: "Camisetas para Dama",
  bodys: "Bodys",
  corsets: "Corsets",
  hombre: "Camisetas para Hombre",
};

const categories = [
  { id: "all", label: "Todo", icon: Sparkles },
  { id: "camisetas", label: "Dama", icon: ShoppingBag },
  { id: "bodys", label: "Bodys", icon: ShoppingBag },
  { id: "corsets", label: "Corsets", icon: ShoppingBag },
  { id: "hombre", label: "Hombre", icon: ShoppingBag },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    transition: {
      duration: 0.3,
    },
  },
};

const CatalogSection = ({ activeCategory, onCategoryChange }: CatalogSectionProps) => {
  const filteredProducts = activeCategory === "all" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section className="py-20 md:py-28 px-4 section-bg-2 relative overflow-hidden" id="catalogo">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 30, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full bg-secondary/5 blur-3xl"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -20, 0],
            y: [0, 20, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Enhanced Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span 
            className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 block flex items-center justify-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="w-3 h-3" />
            Catálogo
            <Sparkles className="w-3 h-3" />
          </motion.span>
          <motion.h2 
            className="font-display text-3xl md:text-5xl lg:text-6xl text-gradient-lunela mb-4" 
            style={{ textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            {categoryTitles[activeCategory]}
          </motion.h2>
          <motion.p 
            className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Cada prenda es confeccionada con amor y dedicación. 
            Todos los productos son sobre pedido para garantizar la mejor calidad.
          </motion.p>
          
          {/* Category Filter Buttons */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-6"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {categories.map((category, index) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              
              return (
                <motion.button
                  key={category.id}
                  onClick={() => onCategoryChange(category.id)}
                  className={`group relative px-4 md:px-6 py-2.5 md:py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 flex items-center gap-2 border-2 ${
                    isActive
                      ? "bg-gradient-to-r from-primary via-accent to-secondary text-white border-transparent shadow-lg"
                      : "bg-background/50 backdrop-blur-sm text-foreground border-primary/30 hover:border-primary/60 hover:bg-primary/10"
                  }`}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.05, type: "spring", stiffness: 300 }}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-primary'}`} />
                  <span>{category.label}</span>
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-white/20"
                      layoutId="category-filter-active"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
          
          {/* Product count badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-foreground"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            {filteredProducts.length} {filteredProducts.length === 1 ? 'producto disponible' : 'productos disponibles'}
          </motion.div>
        </motion.div>

        {/* Enhanced Products Grid with AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                variants={itemVariants}
                layout
              >
                <ProductCard
                  image={product.image}
                  name={product.name}
                  material={product.material}
                  category={categoryTitles[product.category]}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Enhanced Empty State */}
        {filteredProducts.length === 0 && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted/50 flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-10 h-10 text-muted-foreground" />
            </motion.div>
            <p className="text-muted-foreground text-lg">
              No hay productos en esta categoría por el momento.
            </p>
            <p className="text-muted-foreground/70 text-sm mt-2">
              Pronto agregaremos más productos increíbles.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default CatalogSection;
