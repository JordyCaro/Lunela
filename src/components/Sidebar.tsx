import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X, Home, Phone, ShoppingBag, Instagram, Sparkles } from "lucide-react";
import lunelaLogo from "@/assets/lunela-logo.png";
import whatsappLogo from "@/assets/logo-whats.png";

interface SidebarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onSectionClick: (section: string) => void;
}

const categories = [
  { id: "all", label: "Todo", icon: Sparkles },
  { id: "camisetas", label: "Camisetas Dama" },
  { id: "bodys", label: "Bodys" },
  { id: "corsets", label: "Corsets" },
  { id: "hombre", label: "Camisetas Hombre" },
];

const Sidebar = ({ activeCategory, onCategoryChange, onSectionClick }: SidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  // Close sidebar on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  // Prevent body scroll when sidebar is open on mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const sidebarVariants = {
    closed: {
      x: "-100%",
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 30,
        duration: 0.4
      }
    },
    open: {
      x: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 30,
        duration: 0.4
      }
    }
  };

  const navItems = [
    { id: "inicio", icon: Home, label: "Inicio" },
    { id: "catalogo", icon: ShoppingBag, label: "Catálogo" },
    { id: "contacto", icon: Phone, label: "Contacto" },
  ];

  return (
    <>
      {/* Enhanced Toggle Button */}
      <motion.button
        className="fixed top-4 left-4 z-50 p-3 rounded-full bg-gradient-to-br from-[#16222f] to-[#0d151d] backdrop-blur-lg border-2 border-primary/30 shadow-xl hover:shadow-2xl transition-all"
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05, rotate: 5 }}
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={isOpen}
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

      {/* Enhanced Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>

      {/* Enhanced Sidebar with same colors */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="fixed left-0 top-0 h-full w-64 md:w-72 bg-gradient-to-b from-[#16222f] via-[#0d151d] to-[#070a10] border-r border-white/10 z-40 flex flex-col shadow-2xl"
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
              navItems={navItems}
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
  navItems: Array<{ id: string; icon: any; label: string }>;
}

const SidebarContent = ({
  activeCategory,
  onCategoryChange,
  onSectionClick,
  setIsOpen,
  navItems
}: SidebarContentProps) => {
  return (
    <div className="p-6 flex-1 flex flex-col overflow-y-auto">
      {/* Enhanced Logo Area with same logo */}
      <motion.div
        className="mb-6 mt-4 flex flex-col items-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <motion.img
          src={lunelaLogo}
          alt="Lunela Style"
          className="w-28 md:w-32 h-auto drop-shadow-2xl mb-2"
          whileHover={{ scale: 1.05, rotate: 2 }}
          transition={{ type: "spring", stiffness: 300 }}
          style={{ filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.5))' }}
        />
        <motion.p
          className="text-[10px] text-white/80 mt-1 italic font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          By Leonela Caro
        </motion.p>
      </motion.div>

      {/* Enhanced Navigation */}
      <nav className="space-y-2 mb-6">
        {navItems.map((item, index) => (
          <motion.button
            key={item.id}
            onClick={() => {
              onSectionClick(item.id);
              setIsOpen(false);
            }}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm text-white/80 hover:text-primary hover:bg-primary/10 transition-all duration-200 relative group border border-transparent hover:border-primary/20"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            whileHover={{ x: 4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span className="font-medium">{item.label}</span>
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full opacity-0 group-hover:opacity-100"
              layoutId="nav-indicator"
            />
          </motion.button>
        ))}
      </nav>

      {/* Enhanced Categories */}
      <div className="mb-6">
        <motion.h3
          className="text-xs uppercase tracking-wider text-white/50 mb-3 px-4 flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Sparkles className="w-3 h-3 text-primary" />
          Categorías
        </motion.h3>
        <div className="space-y-1">
          {categories.map((cat, index) => {
            const Icon = cat.icon || Sparkles;
            const isActive = activeCategory === cat.id;

            return (
              <motion.button
                key={cat.id}
                onClick={() => {
                  onCategoryChange(cat.id);
                  onSectionClick("catalogo");
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-2.5 rounded-lg text-sm text-left transition-all duration-200 relative group flex items-center gap-2 border
                  ${isActive
                    ? "bg-primary/20 text-primary border-primary/40 shadow-sm"
                    : "text-white/70 hover:text-primary hover:bg-primary/10 border-transparent hover:border-primary/20"
                  }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                whileHover={{ x: 4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isActive && (
                  <motion.div
                    className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full"
                    layoutId="category-indicator"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-white/50 group-hover:text-primary'}`} />
                <span className="font-medium">{cat.label}</span>
                {isActive && (
                  <motion.span
                    className="ml-auto w-2 h-2 rounded-full bg-primary"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Enhanced Social Links */}
      <motion.div
        className="mt-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <h3 className="text-xs uppercase tracking-wider text-white/50 mb-3 px-4 flex items-center gap-2">
          <Sparkles className="w-3 h-3 text-primary" />
          Síguenos
        </h3>
        <div className="flex gap-2 px-4">
          {[
            {
              href: "https://instagram.com/lunelastyle",
              icon: Instagram,
              color: "primary",
              label: "Instagram"
            },
            {
              href: "https://wa.me/573001234567",
              href: "https://wa.me/573001234567",
              icon: null, // Custom icon handling
              image: whatsappLogo,
              color: "secondary",
              label: "WhatsApp"
            },
          ].map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2.5 rounded-full transition-colors border ${social.color === 'primary' ? 'bg-primary/10 hover:bg-primary/20 text-primary border-primary/20' :
                  'bg-secondary/10 hover:bg-secondary/20 text-secondary border-secondary/20'
                  }`}
                whileHover={{ scale: 1.1, y: -2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                aria-label={social.label}
              >
                {Icon ? (
                  <Icon className="w-4 h-4" />
                ) : (
                  <img src={social.image} alt={social.label} className="w-4 h-4 object-contain" />
                )}
              </motion.a>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default Sidebar;
