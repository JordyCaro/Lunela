import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Menu, X, Home, Phone, ShoppingBag, Instagram } from "lucide-react";
import lunelaLogo from "@/assets/lunela-logo.jpg";

interface SidebarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onSectionClick: (section: string) => void;
}

const categories = [
  { id: "all", label: "Todo" },
  { id: "camisetas", label: "Camisetas Dama" },
  { id: "bodys", label: "Bodys" },
  { id: "corsets", label: "Corsets" },
  { id: "hombre", label: "Camisetas Hombre" },
];

const Sidebar = ({ activeCategory, onCategoryChange, onSectionClick }: SidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const sidebarVariants = {
    closed: { x: "-100%", transition: { type: "spring" as const, stiffness: 300, damping: 30 } },
    open: { x: 0, transition: { type: "spring" as const, stiffness: 300, damping: 30 } }
  };

  return (
    <>
      {/* Toggle Button - Always visible */}
      <motion.button
        className="fixed top-4 left-4 z-50 p-3 rounded-full bg-sidebar/90 backdrop-blur-lg border border-sidebar-border shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-5 h-5 text-primary" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu className="w-5 h-5 text-primary" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar - Animated for both mobile and desktop */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="fixed left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border z-40 flex flex-col"
            variants={sidebarVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <SidebarContent 
              activeCategory={activeCategory}
              onCategoryChange={onCategoryChange}
              onSectionClick={onSectionClick}
              setIsOpen={setIsOpen}
            />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

interface SidebarContentProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onSectionClick: (section: string) => void;
  setIsOpen: (open: boolean) => void;
}

const SidebarContent = ({ activeCategory, onCategoryChange, onSectionClick, setIsOpen }: SidebarContentProps) => {
  return (
    <div className="p-6 flex-1 flex flex-col">
      {/* Logo Area */}
      <div className="mb-8 mt-4 flex flex-col items-center">
        <img 
          src={lunelaLogo} 
          alt="Lunela Style" 
          className="w-32 h-auto rounded-xl shadow-md mb-2"
        />
        <p className="text-[10px] text-sidebar-foreground/80 mt-1 italic font-bold">By Leonela Caro</p>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 mb-8">
        {[
          { id: "inicio", icon: Home, label: "Inicio" },
          { id: "catalogo", icon: ShoppingBag, label: "Catálogo" },
          { id: "contacto", icon: Phone, label: "Contacto" },
        ].map((item) => (
          <motion.button
            key={item.id}
            onClick={() => { onSectionClick(item.id); setIsOpen(false); }}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm text-sidebar-foreground/80 hover:text-primary hover:bg-sidebar-accent transition-all duration-200"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </motion.button>
        ))}
      </nav>

      {/* Categories */}
      <div className="mb-8">
        <h3 className="text-xs uppercase tracking-wider text-sidebar-foreground/50 mb-4 px-4">
          Categorías
        </h3>
        <div className="space-y-1">
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => { onCategoryChange(cat.id); onSectionClick("catalogo"); setIsOpen(false); }}
              className={`w-full px-4 py-2.5 rounded-lg text-sm text-left transition-all duration-200
                ${activeCategory === cat.id 
                  ? "bg-primary/20 text-primary border-l-2 border-primary" 
                  : "text-sidebar-foreground/70 hover:text-primary hover:bg-sidebar-accent"
                }`}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Social Links */}
      <div className="mt-auto">
        <h3 className="text-xs uppercase tracking-wider text-sidebar-foreground/50 mb-4 px-4">
          Síguenos
        </h3>
        <div className="flex gap-3 px-4">
          <a
            href="https://instagram.com/lunelastyle"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-sidebar-accent/50 hover:bg-primary/20 hover:text-primary transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href="https://tiktok.com/@lunelastyle"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-sidebar-accent/50 hover:bg-secondary/20 hover:text-secondary transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
            </svg>
          </a>
          <a
            href="https://facebook.com/lunelastyle"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-sidebar-accent/50 hover:bg-accent/20 hover:text-accent transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;