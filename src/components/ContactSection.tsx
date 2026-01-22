import { motion } from "framer-motion";
import { MessageCircle, Instagram } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="py-20 px-4 relative overflow-hidden section-bg-3" id="contacto">
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 rounded-full bg-lunela-pink/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-lunela-turquoise/10 blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 block">
            Contacto
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-gradient-lunela mb-4" style={{ textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}>
            Hablemos
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            ¿Te interesa alguna prenda? ¿Tienes preguntas? 
            Estamos aquí para ayudarte.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* WhatsApp Card */}
          <motion.a
            href="https://wa.me/573001234567"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-6 rounded-2xl flex items-center gap-4 hover:border-primary/50 transition-colors group"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
          >
            <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
              <MessageCircle className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-display text-lg text-foreground mb-1">WhatsApp</h3>
              <p className="text-sm text-muted-foreground">+57 300 123 4567</p>
            </div>
          </motion.a>

          {/* Instagram Card */}
          <motion.a
            href="https://instagram.com/lunelastyle"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-6 rounded-2xl flex items-center gap-4 hover:border-secondary/50 transition-colors group"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
          >
            <div className="w-14 h-14 rounded-full bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/30 transition-colors">
              <Instagram className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <h3 className="font-display text-lg text-foreground mb-1">Instagram</h3>
              <p className="text-sm text-muted-foreground">@lunelastyle</p>
            </div>
          </motion.a>

          {/* Facebook Card */}
          <motion.a
            href="https://facebook.com/lunelastyle"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-6 rounded-2xl flex items-center gap-4 hover:border-accent/50 transition-colors group"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4 }}
          >
            <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
              <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </div>
            <div>
              <h3 className="font-display text-lg text-foreground mb-1">Facebook</h3>
              <p className="text-sm text-muted-foreground">Lunela Style</p>
            </div>
          </motion.a>

          {/* TikTok Card */}
          <motion.a
            href="https://tiktok.com/@lunelastyle"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-6 rounded-2xl flex items-center gap-4 hover:border-primary/50 transition-colors group"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4 }}
          >
            <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
              <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
              </svg>
            </div>
            <div>
              <h3 className="font-display text-lg text-foreground mb-1">TikTok</h3>
              <p className="text-sm text-muted-foreground">@lunelastyle</p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;