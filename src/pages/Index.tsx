import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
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

  const scrollToSection = (section: string) => {
    if (section === "catalogo" && catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (section === "contacto" && contactRef.current) {
      contactRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (section === "inicio" && heroRef.current) {
      heroRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (section === "info" && infoRef.current) {
      infoRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleExplore = () => {
    scrollToSection("catalogo");
  };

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

      <div className="min-h-screen bg-background flex">
        {/* Sidebar */}
        <Sidebar 
          activeCategory={activeCategory} 
          onCategoryChange={setActiveCategory}
          onSectionClick={scrollToSection}
        />

        {/* Main Content */}
        <main className="flex-1 lg:ml-64">
          {/* Hero Section */}
          <div ref={heroRef}>
            <HeroSection onExplore={handleExplore} />
          </div>

          {/* Catalog Section */}
          <div ref={catalogRef}>
            <CatalogSection activeCategory={activeCategory} />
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