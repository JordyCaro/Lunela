import { motion } from "framer-motion";
import { Package, Truck, Clock, Heart, Sparkles, CheckCircle2 } from "lucide-react";

const InfoSection = () => {
  const infoItems = [
    {
      icon: Clock,
      title: "Sobre Pedido",
      description: "Todas nuestras prendas se realizan sobre pedido anticipado para garantizar la mejor calidad y atención al detalle.",
      color: "primary",
      features: ["Personalización", "Calidad garantizada", "Hecho a medida"]
    },
    {
      icon: Truck,
      title: "Envíos a Todo Colombia",
      description: "Realizamos envíos a todo el territorio colombiano. Tu prenda llegará a donde estés de forma segura y rápida.",
      color: "secondary",
      features: ["Nacional", "Rápido", "Seguro"]
    },
    {
      icon: Package,
      title: "Talla Única",
      description: "Nuestras prendas están diseñadas en talla única, perfectas para realzar tu figura y adaptarse a diferentes cuerpos.",
      color: "accent",
      features: ["Versátil", "Cómodo", "Estiloso"]
    },
    {
      icon: Heart,
      title: "Hecho con Amor",
      description: "Cada pieza es confeccionada con dedicación y los mejores materiales para ti. Calidad y pasión en cada detalle.",
      color: "primary",
      features: ["Artesanal", "Premium", "Exclusivo"]
    }
  ];

  const colorClasses: Record<string, { bg: string; icon: string; border: string }> = {
    primary: { bg: "bg-primary/20", icon: "text-primary", border: "border-primary/30" },
    secondary: { bg: "bg-secondary/20", icon: "text-secondary", border: "border-secondary/30" },
    accent: { bg: "bg-accent/20", icon: "text-accent", border: "border-accent/30" }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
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
  };

  return (
    <section className="py-20 md:py-28 px-4 relative overflow-hidden section-bg-4" id="info">
      {/* Enhanced Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 md:w-80 md:h-80 rounded-full bg-lunela-lilac/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 md:w-96 md:h-96 rounded-full bg-lunela-turquoise/10 blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2], x: [0, -20, 0], y: [0, 20, 0] }}
          transition={{ duration: 9, repeat: Infinity }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Enhanced Section Header */}
        <motion.div
          className="text-center mb-16 md:mb-20"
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
            Información
            <Sparkles className="w-3 h-3" />
          </motion.span>
          <motion.h2 
            className="font-display text-3xl md:text-5xl lg:text-6xl text-gradient-lunela mb-4" 
            style={{ textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            ¿Cómo Funciona?
          </motion.h2>
          <motion.p 
            className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Conoce más sobre nuestro proceso y cómo puedes obtener tu prenda favorita.
          </motion.p>
        </motion.div>

        {/* Enhanced Info Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {infoItems.map((item, index) => {
            const Icon = item.icon;
            const colors = colorClasses[item.color];
            
            return (
              <motion.div
                key={item.title}
                className="glass-card p-8 rounded-2xl flex flex-col gap-5 border-2 hover:border-primary/30 transition-all duration-300 relative overflow-hidden group"
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Gradient overlay on hover */}
                <motion.div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    item.color === 'primary' ? 'bg-gradient-to-br from-primary/20 to-primary/10' :
                    item.color === 'secondary' ? 'bg-gradient-to-br from-secondary/20 to-secondary/10' :
                    'bg-gradient-to-br from-accent/20 to-accent/10'
                  }`}
                />

                <div className="flex items-start gap-5 relative z-10">
                  <motion.div
                    className={`w-16 h-16 rounded-full ${colors.bg} flex items-center justify-center flex-shrink-0 border-2 ${colors.border} group-hover:scale-110 transition-transform`}
                    whileHover={{ rotate: 5 }}
                  >
                    <Icon className={`w-7 h-7 ${colors.icon}`} />
                  </motion.div>
                  
                  <div className="flex-1">
                    <h3 className="font-display text-xl md:text-2xl text-foreground mb-3 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-4 text-sm md:text-base">
                      {item.description}
                    </p>
                    
                    {/* Features list */}
                    <div className="flex flex-wrap gap-2">
                      {item.features.map((feature, idx) => (
                        <motion.span
                          key={idx}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-background/50 border border-border"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + idx * 0.1 }}
                        >
                          <CheckCircle2 className={`w-3 h-3 ${colors.icon}`} />
                          {feature}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Enhanced Call to Action */}
        <motion.div
          className="text-center mt-12 md:mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <motion.a
            href="https://wa.me/573001234567?text=Hola!%20Me%20interesa%20hacer%20un%20pedido"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary via-accent to-secondary text-white font-medium hover:opacity-90 transition-opacity shadow-xl hover:shadow-2xl"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Package className="w-5 h-5" />
            Haz tu Pedido Ahora
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default InfoSection;
