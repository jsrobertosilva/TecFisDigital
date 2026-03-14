/*
 * Design: Corporate Noir — Navbar fixa com glassmorphism
 * Paleta: Navy #0A1628 | Charcoal #1E293B | Gold #C9A84C | Pearl #F1F0EB
 * Font: Montserrat para labels de navegação
 */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Marketing", href: "#marketing" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0A1628]/90 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-[#C9A84C]/10"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C9A84C] to-[#E8D48B] flex items-center justify-center text-[#0A1628] font-bold text-lg" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            TF
          </div>
          <span className="text-xl font-bold tracking-tight" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            <span className="text-[#F1F0EB]">TecFis</span>
            <span className="gold-text">Digital</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#94A3B8] hover:text-[#C9A84C] transition-colors duration-300 tracking-wide uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/5511991761002"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#C9A84C] to-[#E8D48B] text-[#0A1628] rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-[#C9A84C]/20 transition-all duration-300"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <Phone size={16} />
            Fale Conosco
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-[#F1F0EB] p-2"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0A1628]/95 backdrop-blur-xl border-t border-[#C9A84C]/10"
          >
            <div className="container py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#94A3B8] hover:text-[#C9A84C] transition-colors py-2 uppercase tracking-wide"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://wa.me/5511991761002"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-[#C9A84C] to-[#E8D48B] text-[#0A1628] rounded-lg font-semibold text-sm mt-2"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <Phone size={16} />
                Fale Conosco
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
