import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

interface CatalogSectionProps {
  activeCategory: string;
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

const CatalogSection = ({ activeCategory }: CatalogSectionProps) => {
  const filteredProducts = activeCategory === "all" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section className="py-20 px-4 section-bg-2" id="catalogo">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 block">
            Catálogo
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-gradient-lunela mb-4" style={{ textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}>
            {categoryTitles[activeCategory]}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Cada prenda es confeccionada con amor y dedicación. 
            Todos los productos son sobre pedido para garantizar la mejor calidad.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard
                image={product.image}
                name={product.name}
                material={product.material}
                category={categoryTitles[product.category]}
              />
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-muted-foreground">
              No hay productos en esta categoría por el momento.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default CatalogSection;