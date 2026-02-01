import { motion } from "framer-motion";
import { Instagram, Mail, MapPin, Sparkles } from "lucide-react";
import whatsappLogo from "@/assets/logo-whats.png";

const ContactSection = () => {
  const contactMethods = [
    {
      icon: null,
      image: whatsappLogo,
      title: "WhatsApp",
      description: "+57 300 123 4567",
      href: "https://wa.me/573001234567",
      color: "primary",
      gradient: "from-primary to-accent"
    },
    {
      icon: Instagram,
      title: "Instagram",
      description: "@lunelastyle",
      href: "https://instagram.com/lunelastyle",
      color: "secondary",
      gradient: "from-secondary to-primary"
    },
    {
      icon: Mail,
      title: "Email",
      description: "contacto@lunelastyle.com",
      href: "mailto:contacto@lunelastyle.com",
      color: "accent",
      gradient: "from-accent to-secondary"
    },
    {
      icon: MapPin,
      title: "Ubicación",
      description: "Colombia",
      href: "#",
      color: "primary",
      gradient: "from-primary to-secondary"
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
  };

  return (
    <section className="py-20 md:py-28 px-4 relative overflow-hidden section-bg-3" id="contacto">
      {/* Enhanced Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 md:w-[500px] md:h-[500px] rounded-full bg-lunela-pink/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], rotate: [0, 180, 360] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-80 h-80 md:w-[400px] md:h-[400px] rounded-full bg-lunela-turquoise/10 blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3], rotate: [360, 180, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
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
            Contacto
            <Sparkles className="w-3 h-3" />
          </motion.span>
          <motion.h2
            className="font-display text-3xl md:text-5xl lg:text-6xl text-gradient-lunela mb-4"
            style={{ textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            Hablemos
          </motion.h2>
          <motion.p
            className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            ¿Te interesa alguna prenda? ¿Tienes preguntas?
            Estamos aquí para ayudarte. Contáctanos por cualquiera de nuestros canales.
          </motion.p>
        </motion.div>

        {/* Enhanced Contact Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <motion.a
                key={method.title}
                href={method.href}
                target={method.href.startsWith("http") ? "_blank" : undefined}
                rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group glass-card p-6 rounded-2xl flex flex-col items-center text-center hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Gradient background on hover */}
                <motion.div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${method.gradient === 'from-primary to-accent' ? 'bg-gradient-to-br from-primary to-accent' :
                      method.gradient === 'from-secondary to-primary' ? 'bg-gradient-to-br from-secondary to-primary' :
                        method.gradient === 'from-accent to-secondary' ? 'bg-gradient-to-br from-accent to-secondary' :
                          'bg-gradient-to-br from-primary to-secondary'
                    }`}
                />

                <motion.div
                  className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors relative z-10 ${method.color === 'primary' ? 'bg-primary/20 group-hover:bg-primary/30' :
                      method.color === 'secondary' ? 'bg-secondary/20 group-hover:bg-secondary/30' :
                        'bg-accent/20 group-hover:bg-accent/30'
                    }`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className={`w-7 h-7 flex items-center justify-center`}>
                    {Icon ? (
                      <Icon className={`w-full h-full ${method.color === 'primary' ? 'text-primary' :
                          method.color === 'secondary' ? 'text-secondary' :
                            'text-accent'
                        }`} />
                    ) : (
                      <img src={method.image} alt={method.title} className="w-full h-full object-contain" />
                    )}
                  </div>
                </motion.div>

                <h3 className="font-display text-lg text-foreground mb-2 relative z-10 group-hover:text-primary transition-colors">
                  {method.title}
                </h3>
                <p className="text-sm text-muted-foreground relative z-10 group-hover:text-foreground transition-colors">
                  {method.description}
                </p>

                {/* Hover indicator */}
                <motion.div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity ${method.gradient === 'from-primary to-accent' ? 'from-primary to-accent' :
                      method.gradient === 'from-secondary to-primary' ? 'from-secondary to-primary' :
                        method.gradient === 'from-accent to-secondary' ? 'from-accent to-secondary' :
                          'from-primary to-secondary'
                    }`}
                />
              </motion.a>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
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
            <img src={whatsappLogo} alt="WhatsApp" className="w-6 h-6 object-contain" />
            Iniciar Conversación
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
