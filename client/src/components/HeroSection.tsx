/*
 * Design: Corporate Noir — Hero Section com background animado e partículas douradas
 * Paleta: Navy #0A1628 | Charcoal #1E293B | Gold #C9A84C | Pearl #F1F0EB
 */
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663073142222/RTiC2TSMFE2KqFF85Ybgc6/hero-bg-3Dy4pjs6pztuuqUaJjq7V5.webp";

const stats = [
  { number: "500+", label: "Empresas Atendidas" },
  { number: "10+", label: "Anos de Experiência" },
  { number: "98%", label: "Clientes Satisfeitos" },
  { number: "24h", label: "Suporte Dedicado" },
];

export default function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/70 via-[#0A1628]/50 to-[#0A1628]" />
        {/* Animated golden particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-[#C9A84C]"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5 + 0.1,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.1, 0.6, 0.1],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: Math.random() * 4 + 3,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="container relative z-10 pt-32 pb-20">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/5 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-[#C9A84C] animate-pulse" />
            <span className="text-sm text-[#C9A84C] font-medium tracking-wide" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Soluções Empresariais Completas
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            <span className="text-[#F1F0EB]">Transformamos</span>
            <br />
            <span className="text-[#F1F0EB]">Desafios em </span>
            <span className="gold-text">Resultados</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-[#94A3B8] max-w-2xl mb-10 leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Da formalização à gestão avançada, da infraestrutura digital ao marketing criativo.
            Oferecemos suporte estratégico em cada etapa da sua jornada empresarial.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <a
              href="https://wa.me/5511991761002"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#C9A84C] to-[#E8D48B] text-[#0A1628] rounded-lg font-bold text-base hover:shadow-xl hover:shadow-[#C9A84C]/25 transition-all duration-300 group"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Solicite uma Consultoria
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#C9A84C]/30 text-[#C9A84C] rounded-lg font-semibold text-base hover:bg-[#C9A84C]/10 transition-all duration-300"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Conheça Nossos Serviços
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10"
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-3xl md:text-4xl font-bold gold-text mb-1">{stat.number}</div>
                <div className="text-sm text-[#94A3B8]" style={{ fontFamily: "'Montserrat', sans-serif" }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={24} className="text-[#C9A84C]/50" />
      </motion.div>
    </section>
  );
}
