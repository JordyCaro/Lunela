import { motion } from "framer-motion";
import { Package, Truck, Clock, Heart } from "lucide-react";

const InfoSection = () => {
  const infoItems = [
    {
      icon: Clock,
      title: "Sobre Pedido",
      description: "Todas nuestras prendas se realizan sobre pedido anticipado para garantizar la mejor calidad y atención al detalle.",
      color: "primary"
    },
    {
      icon: Truck,
      title: "Envíos a Todo Colombia",
      description: "Realizamos envíos a todo el territorio colombiano. Tu prenda llegará a donde estés.",
      color: "secondary"
    },
    {
      icon: Package,
      title: "Talla Única",
      description: "Nuestras prendas están diseñadas en talla única, perfectas para realzar tu figura.",
      color: "accent"
    },
    {
      icon: Heart,
      title: "Hecho con Amor",
      description: "Cada pieza es confeccionada con dedicación y los mejores materiales para ti.",
      color: "primary"
    }
  ];

  const colorClasses: Record<string, { bg: string; icon: string }> = {
    primary: { bg: "bg-primary/20", icon: "text-primary" },
    secondary: { bg: "bg-secondary/20", icon: "text-secondary" },
    accent: { bg: "bg-accent/20", icon: "text-accent" }
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden section-bg-4" id="info">
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-lunela-lilac/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 7, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-lunela-turquoise/10 blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 9, repeat: Infinity }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 block">
            Información
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-gradient-lunela mb-4" style={{ textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}>
            ¿Cómo Funciona?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Conoce más sobre nuestro proceso y cómo puedes obtener tu prenda favorita.
          </p>
        </motion.div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {infoItems.map((item, index) => (
            <motion.div
              key={item.title}
              className="glass-card p-8 rounded-2xl flex items-start gap-5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className={`w-14 h-14 rounded-full ${colorClasses[item.color].bg} flex items-center justify-center flex-shrink-0`}>
                <item.icon className={`w-6 h-6 ${colorClasses[item.color].icon}`} />
              </div>
              <div>
                <h3 className="font-display text-xl text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <a
            href="https://wa.me/573001234567?text=Hola!%20Me%20interesa%20hacer%20un%20pedido"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary via-accent to-secondary text-white font-medium hover:opacity-90 transition-opacity shadow-lg"
          >
            <Package className="w-5 h-5" />
            Haz tu Pedido Ahora
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default InfoSection;