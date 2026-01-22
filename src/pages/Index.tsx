import { useState, useRef, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion, useScroll, useSpring } from "framer-motion";
import Sidebar from "@/components/Sidebar";
import HeroSection from "@/components/HeroSection";
import CatalogSection from "@/components/CatalogSection";
import InfoSection from "@/components/InfoSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const catalogRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll progress for progress bar
  const { scrollYProgress } = useScroll({
    container: containerRef,
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Smooth scroll function with offset
  const scrollToSection = (section: string) => {
    let targetRef: HTMLDivElement | null = null;
    let offset = 80; // Offset for fixed elements

    switch (section) {
      case "catalogo":
        targetRef = catalogRef.current;
        break;
      case "contacto":
        targetRef = contactRef.current;
        break;
      case "inicio":
        targetRef = heroRef.current;
        offset = 0;
        break;
      case "info":
        targetRef = infoRef.current;
        break;
    }

    if (targetRef) {
      const elementPosition = targetRef.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleExplore = () => {
    scrollToSection("catalogo");
  };

  // Add smooth scroll behavior to CSS
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Lunela Style | Estilo que Empodera - Blusas para Dama y Caballero</title>
        <meta 
          name="description" 
          content="Descubre la moda que te empodera. Blusas, bodys y corsets exclusivos para dama y caballero. Prendas únicas hechas sobre pedido con los mejores materiales. Envíos a todo Colombia." 
        />
        <meta name="keywords" content="moda, blusas, camisetas, bodys, corsets, ropa femenina, ropa masculina, estilo, empoderamiento, Colombia" />
      </Helmet>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-secondary origin-left z-50"
        style={{ scaleX }}
      />

      <div ref={containerRef} className="min-h-screen bg-background flex overflow-x-hidden">
        {/* Sidebar */}
        <Sidebar 
          activeCategory={activeCategory} 
          onCategoryChange={setActiveCategory}
          onSectionClick={scrollToSection}
        />

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          {/* Hero Section */}
          <div ref={heroRef}>
            <HeroSection onExplore={handleExplore} />
          </div>

          {/* Catalog Section */}
          <div ref={catalogRef}>
            <CatalogSection activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
          </div>

          {/* Info Section */}
          <div ref={infoRef}>
            <InfoSection />
          </div>

          {/* Contact Section */}
          <div ref={contactRef}>
            <ContactSection />
          </div>

          {/* Footer */}
          <Footer />
        </main>
      </div>
    </>
  );
};

export default Index;
