/*
 * Design: Corporate Noir — About Section com layout assimétrico
 * Paleta: Navy #0A1628 | Charcoal #1E293B | Gold #C9A84C | Pearl #F1F0EB
 */
import { motion } from "framer-motion";
import { Target, Users, Lightbulb, TrendingUp } from "lucide-react";

const values = [
  {
    icon: <Target size={28} />,
    title: "Precisão",
    description: "Cada detalhe fiscal e digital é tratado com rigor técnico e atenção minuciosa.",
  },
  {
    icon: <Users size={28} />,
    title: "Parceria",
    description: "Mais do que prestadores de serviço, somos parceiros estratégicos do seu crescimento.",
  },
  {
    icon: <Lightbulb size={28} />,
    title: "Inovação",
    description: "Utilizamos as melhores tecnologias e práticas para manter seu negócio à frente.",
  },
  {
    icon: <TrendingUp size={28} />,
    title: "Resultados",
    description: "Nosso foco é transformar desafios em oportunidades concretas de crescimento.",
  },
];

export default function AboutSection() {
  return (
    <section id="sobre" className="relative py-20 md:py-28 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A84C]/3 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C9A84C]/2 rounded-full blur-3xl" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#C9A84C]/20 bg-[#C9A84C]/5 mb-6">
              <span className="text-xs text-[#C9A84C] font-medium tracking-widest uppercase" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Sobre Nós
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F1F0EB] mb-6 leading-tight">
              Sua Jornada de Sucesso{" "}
              <span className="gold-text">Empresarial</span>
            </h2>

            <p className="text-base md:text-lg text-[#94A3B8] leading-relaxed mb-6">
              A <strong className="text-[#F1F0EB]">TecFisDigital</strong> nasceu da convicção de que todo empreendedor merece acesso a soluções completas e de alto nível. Unimos expertise fiscal, tecnologia de ponta e criatividade para oferecer um ecossistema integrado de serviços.
            </p>
            <p className="text-base md:text-lg text-[#94A3B8] leading-relaxed mb-8">
              Da formalização do seu CNPJ à criação de materiais de marketing impactantes, da gestão tributária avançada à construção da sua loja online, estamos ao seu lado em cada etapa. Nosso compromisso é transformar a complexidade burocrática em simplicidade operacional.
            </p>

            <div className="flex items-center gap-6">
              <a
                href="https://wa.me/5511991761002"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#C9A84C] to-[#E8D48B] text-[#0A1628] rounded-lg font-bold text-sm hover:shadow-lg hover:shadow-[#C9A84C]/20 transition-all duration-300"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Fale com um Especialista
              </a>
              <a
                href="mailto:tecfisdigital@gmail.com"
                className="text-sm text-[#C9A84C] hover:text-[#E8D48B] transition-colors font-medium"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                tecfisdigital@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Right: Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-card rounded-xl p-6 hover:border-[#C9A84C]/30 transition-all duration-500 group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#C9A84C]/20 to-[#C9A84C]/5 flex items-center justify-center text-[#C9A84C] mb-4 group-hover:from-[#C9A84C]/30 transition-all duration-500">
                  {value.icon}
                </div>
                <h3 className="text-lg font-bold text-[#F1F0EB] mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  {value.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
