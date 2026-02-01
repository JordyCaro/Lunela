import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import { Sparkles, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import productsData from "../data/products.json";

interface CatalogSectionProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

// Products data imported from JSON
const products = productsData;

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
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const filteredProducts = activeCategory === "all"
    ? products
    : products.filter(p => p.category === activeCategory);

  // Reset page when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top of catalog section
    const catalogSection = document.getElementById('catalogo');
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
                  className={`group relative px-4 md:px-6 py-2.5 md:py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 flex items-center gap-2 border-2 ${isActive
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
            {currentProducts.map((product, index) => (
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

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <motion.div
            className="mt-16 flex justify-center items-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.button
              onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`p-2 rounded-full border transition-colors ${currentPage === 1
                ? "border-muted text-muted-foreground cursor-not-allowed opacity-50"
                : "border-primary/30 text-primary hover:bg-primary/10 hover:border-primary"
                }`}
              whileHover={currentPage !== 1 ? { scale: 1.1 } : {}}
              whileTap={currentPage !== 1 ? { scale: 0.95 } : {}}
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">
                Página {currentPage} de {totalPages}
              </span>
            </div>

            <motion.button
              onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className={`p-2 rounded-full border transition-colors ${currentPage === totalPages
                ? "border-muted text-muted-foreground cursor-not-allowed opacity-50"
                : "border-primary/30 text-primary hover:bg-primary/10 hover:border-primary"
                }`}
              whileHover={currentPage !== totalPages ? { scale: 1.1 } : {}}
              whileTap={currentPage !== totalPages ? { scale: 0.95 } : {}}
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </motion.div>
        )}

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
