/*
 * Design: Corporate Noir — Seções de Serviços com cards glass e animações
 * Paleta: Navy #0A1628 | Charcoal #1E293B | Gold #C9A84C | Pearl #F1F0EB
 */
import { motion } from "framer-motion";
import {
  FileText, Building2, Scale, Calculator, ShieldCheck,
  CreditCard, Award, Globe, Mail, Monitor, ShoppingCart,
  Palette, Megaphone, PenTool, Camera, BarChart3, Smartphone
} from "lucide-react";

const FISCAL_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663073142222/RTiC2TSMFE2KqFF85Ybgc6/fiscal-services-BCwnCQjuakrGBuh8nCAM5o.webp";
const DIGITAL_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663073142222/RTiC2TSMFE2KqFF85Ybgc6/digital-services-Yy8d8fEA8HTewK6kCFWPTF.webp";
const ECOMMERCE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663073142222/RTiC2TSMFE2KqFF85Ybgc6/ecommerce-magento-N6whzaTrwHuj3Z95skxvgc.webp";
const MARKETING_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663073142222/RTiC2TSMFE2KqFF85Ybgc6/marketing-creative-WFDi8G4TXyeDVupHyGB48A.webp";

interface ServiceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const fiscalServices: ServiceCard[] = [
  { icon: <FileText size={24} />, title: "Emissão de Notas Fiscais", description: "NFSe e DANFE para todos os regimes tributários, com agilidade e conformidade." },
  { icon: <Building2 size={24} />, title: "Abertura de CNPJ", description: "Formalização empresarial para MEI e demais regimes, com segurança e rapidez." },
  { icon: <Scale size={24} />, title: "Regimes Tributários", description: "MEI, Simples Nacional, Lucro Real e Lucro Presumido com gestão estratégica." },
  { icon: <Calculator size={24} />, title: "Cálculo e Entrega de Obrigações", description: "DAS, DCTF, DEFIS e demais obrigações fiscais entregues no prazo." },
  { icon: <ShieldCheck size={24} />, title: "Regularização de Pendências", description: "Resolução de débitos fiscais e regularização junto à Receita Federal." },
  { icon: <CreditCard size={24} />, title: "Parcelamento de Débitos", description: "Negociação e parcelamento de dívidas tributárias com as melhores condições." },
];

const digitalServices: ServiceCard[] = [
  { icon: <Award size={24} />, title: "Certificado Digital", description: "Solicitação e gestão de certificados digitais e-CPF e e-CNPJ." },
  { icon: <Globe size={24} />, title: "Conta Gov.br", description: "Criação e upgrade para níveis Prata e Ouro com acesso completo." },
  { icon: <Mail size={24} />, title: "E-mail Profissional", description: "E-mails personalizados com seu domínio (ex: nome@suaempresa.com.br)." },
  { icon: <Monitor size={24} />, title: "Pacote Office e Outlook", description: "Instalação, configuração e integração completa do Microsoft Office." },
  { icon: <PenTool size={24} />, title: "Assinatura de E-mail", description: "Design profissional de assinaturas que reforçam sua identidade visual." },
  { icon: <Smartphone size={24} />, title: "Suporte Técnico", description: "Assistência contínua para manter sua infraestrutura digital operante." },
];

const ecommerceServices: ServiceCard[] = [
  { icon: <ShoppingCart size={24} />, title: "Lojas Online (Magento)", description: "Desenvolvimento de e-commerce robustos na plataforma utilizada por Nike, Ford e Samsung." },
  { icon: <CreditCard size={24} />, title: "Integração de Pagamentos", description: "Conexão com as principais soluções de pagamento do mercado brasileiro." },
  { icon: <BarChart3 size={24} />, title: "Otimização para Vendas", description: "Recursos avançados para aumentar a conversão e o ticket médio." },
];

const marketingServices: ServiceCard[] = [
  { icon: <Palette size={24} />, title: "Identidade Visual", description: "Criação de logos, paletas de cores e manuais de marca completos." },
  { icon: <Megaphone size={24} />, title: "Social Media", description: "Gestão de redes sociais com conteúdo estratégico e engajamento." },
  { icon: <Camera size={24} />, title: "Material de Marketing", description: "Stories, posts, banners, infográficos e materiais impressos de alta qualidade." },
  { icon: <PenTool size={24} />, title: "Design Gráfico", description: "Artes profissionais para todas as plataformas e necessidades." },
];

function ServiceCardComponent({ card, index }: { card: ServiceCard; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card rounded-xl p-6 hover:border-[#C9A84C]/40 hover:shadow-lg hover:shadow-[#C9A84C]/5 transition-all duration-500 group"
    >
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#C9A84C]/20 to-[#C9A84C]/5 flex items-center justify-center text-[#C9A84C] mb-4 group-hover:from-[#C9A84C]/30 group-hover:to-[#C9A84C]/10 transition-all duration-500">
        {card.icon}
      </div>
      <h3 className="text-lg font-semibold text-[#F1F0EB] mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
        {card.title}
      </h3>
      <p className="text-sm text-[#94A3B8] leading-relaxed">
        {card.description}
      </p>
    </motion.div>
  );
}

function ServiceBlock({
  id,
  badge,
  title,
  subtitle,
  description,
  services,
  image,
  imageAlt,
  reversed,
}: {
  id?: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  services: ServiceCard[];
  image: string;
  imageAlt: string;
  reversed?: boolean;
}) {
  return (
    <div id={id} className="py-20 md:py-28">
      {/* Section Header */}
      <div className={`flex flex-col ${reversed ? "lg:flex-row-reverse" : "lg:flex-row"} gap-12 lg:gap-16 items-center mb-16`}>
        <motion.div
          initial={{ opacity: 0, x: reversed ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex-1"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#C9A84C]/20 bg-[#C9A84C]/5 mb-4">
            <span className="text-xs text-[#C9A84C] font-medium tracking-widest uppercase" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              {badge}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F1F0EB] mb-3 leading-tight">
            {title} <span className="gold-text">{subtitle}</span>
          </h2>
          <p className="text-base md:text-lg text-[#94A3B8] leading-relaxed max-w-xl">
            {description}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: reversed ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex-1 w-full"
        >
          <div className="relative rounded-2xl overflow-hidden gold-glow">
            <img
              src={image}
              alt={imageAlt}
              className="w-full h-64 md:h-80 object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/60 to-transparent" />
          </div>
        </motion.div>
      </div>

      {/* Service Cards Grid */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${services.length > 3 ? "lg:grid-cols-3" : "lg:grid-cols-3"} gap-5`}>
        {services.map((card, i) => (
          <ServiceCardComponent key={i} card={card} index={i} />
        ))}
      </div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section id="servicos" className="relative">
      <div className="container">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center pt-20 pb-8"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F1F0EB] mb-4">
            Nossos <span className="gold-text">Serviços</span>
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Soluções completas que abrangem desde a gestão fiscal até a presença digital e o marketing criativo do seu negócio.
          </p>
        </motion.div>

        <div className="section-divider" />

        {/* Fiscal Services */}
        <ServiceBlock
          badge="Gestão Fiscal e Tributária"
          title="Otimize sua"
          subtitle="Carga Tributária"
          description="Oferecemos suporte completo para a gestão fiscal do seu negócio, desde a emissão de notas fiscais até a regularização de pendências, abrangendo todos os regimes tributários."
          services={fiscalServices}
          image={FISCAL_IMG}
          imageAlt="Serviços Fiscais e Tributários"
        />

        <div className="section-divider" />

        {/* Digital Services */}
        <ServiceBlock
          badge="Infraestrutura Digital"
          title="Eleve sua Presença"
          subtitle="Digital"
          description="Configuramos toda a infraestrutura digital que sua empresa precisa para operar com profissionalismo e segurança no ambiente online."
          services={digitalServices}
          image={DIGITAL_IMG}
          imageAlt="Serviços Digitais"
          reversed
        />

        <div className="section-divider" />

        {/* E-commerce Services */}
        <ServiceBlock
          badge="E-commerce Magento"
          title="Sua Loja Online de"
          subtitle="Alta Performance"
          description="Desenvolvemos lojas online na plataforma Magento, a mesma tecnologia por trás de gigantes como Nike, Ford e Samsung. Escalabilidade e robustez para o seu negócio."
          services={ecommerceServices}
          image={ECOMMERCE_IMG}
          imageAlt="E-commerce Magento"
        />

        <div className="section-divider" />

        {/* Marketing Services */}
        <ServiceBlock
          id="marketing"
          badge="Marketing Criativo"
          title="Materiais que"
          subtitle="Vendem"
          description="Criamos materiais de marketing de alto impacto que posicionam sua marca como referência no mercado. Stories, posts, banners, infográficos e muito mais."
          services={marketingServices}
          image={MARKETING_IMG}
          imageAlt="Marketing Criativo"
          reversed
        />
      </div>
    </section>
  );
}
