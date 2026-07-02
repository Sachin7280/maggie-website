import { useState, useEffect, RefObject } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export function Header({ containerRef }: { containerRef?: RefObject<HTMLDivElement | null> }) {
  const { activeTheme } = useTheme();
  const content = activeTheme.content;
  const { scrollYProgress } = useScroll({
    container: containerRef
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    const handleScroll = () => {
      if (container.scrollTop > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [containerRef]);

  const navItems = content.navItems;

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-maggie-yellow to-maggie-orange origin-left z-[110]"
        style={{ scaleX }}
      />

      <header
        className={`absolute top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? "py-4 bg-black/60 backdrop-blur-xl border-b border-white/5 shadow-2xl"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="w-full px-6 md:px-16 lg:px-24 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            key={content.brandName}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span className="text-2xl font-bold tracking-tighter text-maggie-yellow bg-clip-text">
              {content.brandName}
            </span>
            <span className="text-[9px] border border-maggie-orange/40 text-maggie-orange px-1.5 py-0.5 rounded font-mono uppercase tracking-widest hidden sm:inline">
              {content.brandTagline}
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item, i) => (
              <motion.button
                key={item.name + content.brandName}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onClick={() => handleScrollTo(item.href)}
                className="text-white/60 hover:text-maggie-yellow text-sm uppercase tracking-widest transition-colors font-medium relative py-1 group cursor-none"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-maggie-yellow transition-all duration-300 group-hover:w-full" />
              </motion.button>
            ))}
          </nav>

          {/* Action Button */}
          <div className="flex items-center gap-4">
            <motion.button
              key={content.heroCTA}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-maggie-yellow text-black px-6 py-2.5 rounded-full font-semibold hover:bg-maggie-orange hover:text-white hover:scale-105 transition-all text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(254,203,0,0.2)] cursor-none"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{content.ctaButton || "Order Now"}</span>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white hover:text-maggie-yellow transition-colors p-2 cursor-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-2xl border-b border-white/10 py-6 px-8 flex flex-col gap-4 shadow-2xl z-50 md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleScrollTo(item.href)}
                className="text-left text-white/80 hover:text-maggie-yellow text-lg uppercase tracking-wider font-medium py-2 border-b border-white/5 transition-colors cursor-none"
              >
                {item.name}
              </button>
            ))}
          </motion.div>
        )}
      </header>
    </>
  );
}
