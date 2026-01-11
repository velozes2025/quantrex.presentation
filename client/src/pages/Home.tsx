import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import AnimatedCounter from "../components/AnimatedCounter";

// PHOSPHOR ICONS - Thin/Light weight for High-End Enterprise aesthetic
// NO SPARKLES - Only technical/business icons
import {
  CaretDown as ChevronDownIcon,
  ArrowRight as ArrowRightIcon,
  ChartLineUp,
  ShieldCheck,
  Database,
  Gear,
  Robot,
  Brain,
  MagnifyingGlass,
  ChartBar,
  Users,
  CurrencyDollar,
  Clock,
  CheckCircle,
  Warning,
  Lightning,
  Globe,
  Lock,
  CloudArrowUp,
  Cpu,
  ChatCircle,
  FileText,
  Bell,
  Handshake,
} from "@phosphor-icons/react";

/* =============================================================================
   DESIGN SYSTEM: Presidential Level - Dark Premium
   - NO SPARKLES OR DECORATIVE ICONS
   - Images: width 100%, height auto, NO CROPPING on mobile
   - Deep charcoal/black backgrounds
   - Gold (#D4AF37) and Cyan (#00E5FF) accents only
   - Sober, executive, clean
============================================================================= */

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

// Animated counter for statistics
function AnimatedCounter({
  end,
  duration = 2,
  prefix = "",
  suffix = "",
  label,
  decimals = 0,
}: {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(decimals > 0 ? parseFloat(start.toFixed(decimals)) : Math.floor(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, end, duration, decimals]);

  return (
    <div ref={ref} className="text-center">
      <p
        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#D4AF37]"
        style={{ fontFamily: "Space Grotesk, sans-serif" }}
      >
        {prefix}
        {decimals > 0 ? count.toFixed(decimals) : count.toLocaleString()}
        {suffix}
      </p>
      <p className="text-[10px] sm:text-xs text-gray-500 mt-2 uppercase tracking-wider">{label}</p>
    </div>
  );
}

// Visual Section - FULL IMAGE, NO CROPPING
// Mobile: image displays at full width with auto height
function VisualSection({
  id,
  image,
  chapter,
  title,
  highlight,
}: {
  id?: string;
  image: string;
  chapter: string;
  title: string;
  highlight: string;
}) {
  return (
    <section id={id} className="relative bg-[#0a0a0a]">
      {/* Image container - FULL IMAGE, NO CROPPING */}
      <div className="relative w-full">
        <img
          src={image}
          alt={`${title} ${highlight}`}
          className="w-full h-auto object-contain"
          style={{ maxHeight: "70vh" }}
        />
        {/* Gradient overlay at bottom only for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
      </div>
      
      {/* Content below image */}
      <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-16 py-6 sm:py-8 -mt-16 sm:-mt-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#D4AF37] text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-2">
            {chapter}
          </p>
          <h2
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            {title} <span className="text-[#00E5FF]">{highlight}</span>
          </h2>
        </div>
      </div>
    </section>
  );
}

// Content Section - Dark premium background
function ContentSection({ children }: { children: React.ReactNode }) {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16 bg-gradient-to-b from-[#0a0a0a] to-[#0d0d0d]">
      <div className="max-w-5xl mx-auto">{children}</div>
    </section>
  );
}

// Editorial Divider - thin line, no decorations
function Divider({ gold = false }: { gold?: boolean }) {
  return <div className={`border-t ${gold ? "border-[#D4AF37]/30" : "border-gray-800/50"} my-8 sm:my-10 md:my-12`} />;
}

// Timeline item - clean, no decorations
function TimelineItem({
  phase,
  title,
  description,
  duration,
  deliverables,
  roi,
  isLast = false,
}: {
  phase: string;
  title: string;
  description: string;
  duration: string;
  deliverables: string[];
  roi?: string;
  isLast?: boolean;
}) {
  return (
    <motion.div variants={fadeInUp} className="relative pl-8 sm:pl-12 pb-8 sm:pb-10">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-3 sm:left-5 top-8 bottom-0 w-px bg-[#D4AF37]/30" />
      )}
      
      {/* Phase number */}
      <div className="absolute left-0 top-0 w-6 h-6 sm:w-10 sm:h-10 rounded-full border border-[#D4AF37] flex items-center justify-center bg-[#0a0a0a]">
        <span className="text-[#D4AF37] font-bold text-[10px] sm:text-xs">{phase}</span>
      </div>
      
      {/* Content */}
      <div className="border-b border-gray-800/50 pb-6 sm:pb-8">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 mb-3">
          <h3
            className="text-base sm:text-lg font-bold text-white"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            {title}
          </h3>
          <span className="text-xs sm:text-sm text-[#D4AF37]">{duration}</span>
        </div>
        <p className="text-gray-400 text-sm mb-4 leading-relaxed">{description}</p>
        {roi && (
          <p className="text-[#00E5FF] text-xs sm:text-sm mb-4">{roi}</p>
        )}
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {deliverables.map((item, i) => (
            <span key={i} className="flex items-center gap-1.5 text-[10px] sm:text-xs text-gray-500">
              <CheckCircle weight="thin" className="w-3 h-3 text-[#D4AF37]" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -30]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* ========== HEADER - Full Branding ========== */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <img
              src="/images/quantrex-logo.png"
              alt="Quantrex"
              className="h-8 sm:h-10 md:h-12 w-auto"
            />
            <div className="hidden sm:block border-l border-gray-700/50 pl-2 sm:pl-3">
              <span className="text-[#D4AF37] text-[9px] sm:text-[10px] uppercase tracking-[0.15em]">
                The New Corporate Era
              </span>
            </div>
          </div>
          <span className="text-[9px] sm:text-[10px] text-gray-600 uppercase tracking-wider">
            Proposta Executiva 2026
          </span>
        </div>
      </header>

      {/* ========== HERO - FULL IMAGE, NO CROPPING ========== */}
      <section className="relative bg-[#0a0a0a] pt-14 sm:pt-16">
        {/* Image - FULL, NO CROPPING */}
        <motion.div style={{ y: heroY }} className="relative w-full">
          <img
            src="/images/slide_01_title_generated.webp"
            alt="Quantrex + SINDER"
            className="w-full h-auto object-contain"
            style={{ maxHeight: "80vh" }}
          />
          {/* Gradient overlay at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-transparent" />
        </motion.div>
        
        {/* Content below image */}
        <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-16 py-8 sm:py-10 -mt-20 sm:-mt-28">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Quantrex <span className="text-[#D4AF37]">+</span> SINDER
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-xl leading-relaxed mb-4 sm:mb-6">
                Transformação Digital para o Setor de Radiocomunicação
              </p>
              <ChevronDownIcon weight="thin" className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4AF37] animate-bounce" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== TABLE OF CONTENTS ========== */}
      <section className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-[#0a0a0a] to-[#0d0d0d] border-b border-gray-800/30">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#D4AF37] text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-4 sm:mb-6">Sumário</p>
          <nav className="space-y-2 sm:space-y-3">
            {[
              { num: "01", title: "Contexto e Cenário", href: "#contexto" },
              { num: "02", title: "Diagnóstico Estratégico", href: "#diagnostico" },
              { num: "03", title: "Ecossistema de Transformação", href: "#solucao" },
              { num: "04", title: "Arquitetura Técnica", href: "#arquitetura" },
              { num: "05", title: "Camada de Inteligência", href: "#ia" },
              { num: "06", title: "Cronograma de Implementação", href: "#roadmap" },
              { num: "07", title: "Análise de Retorno", href: "#roi" },
              { num: "08", title: "Próximos Passos", href: "#contato" },
            ].map((item) => (
              <a
                key={item.num}
                href={item.href}
                className="flex items-center gap-3 sm:gap-4 group py-1.5"
              >
                <span className="text-[#D4AF37] text-xs sm:text-sm font-medium w-5 sm:w-6">{item.num}</span>
                <span className="text-gray-500 group-hover:text-white transition text-sm sm:text-base">{item.title}</span>
                <span className="flex-1 border-b border-dotted border-gray-800/50"></span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ========== CONTEXTO - Data from PDF ========== */}
      <ContentSection>
        <motion.div
          id="contexto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp}>
            <p className="text-[#D4AF37] text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-3 sm:mb-4">Capítulo I</p>
            <h2
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Contexto e Cenário
            </h2>
          </motion.div>
          
          <Divider gold />
          
          <motion.div variants={fadeInUp} className="mb-8 sm:mb-10">
            <h3 className="text-base sm:text-lg font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              Perfil da Organização
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              O SINDER é o <strong className="text-white">Sindicato Nacional das Empresas de Radiocomunicação no Brasil</strong>, 
              representando empresas do setor de telecomunicações e radiocomunicação. A organização oferece aos seus membros 
              serviços críticos que incluem CCT (Convenção Coletiva de Trabalho), plano de saúde via NIPOMED, 
              conectividade corporativa via MIWIRE, painéis de dados setoriais e cadastro de membros.
            </p>
            
            {/* Services Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 text-gray-500 font-normal text-xs uppercase tracking-wider">Serviço</th>
                    <th className="text-left py-3 text-gray-500 font-normal text-xs uppercase tracking-wider">Status Atual</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">CCT (Convenção Coletiva)</td>
                    <td className="py-3 text-[#D4AF37]">Arquivo de PDFs estático, sem busca inteligente</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">NIPOMED (Plano de Saúde)</td>
                    <td className="py-3 text-[#D4AF37]">Sistema fechado, sem integração</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">MIWIRE (Conectividade)</td>
                    <td className="py-3 text-[#D4AF37]">Sistema fechado, parceria B2B</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">Cadastro de Membros</td>
                    <td className="py-3 text-[#D4AF37]">Processo manual via WhatsApp</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
          
          <Divider />
          
          <motion.div variants={fadeInUp}>
            <h3 className="text-base sm:text-lg font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              O Imperativo da Transformação
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A análise profunda do ecossistema SINDER, incluindo seus parceiros de benefícios (NIPOMED, MIWIRE) 
              e o ambiente regulatório (ANATEL), revela uma <strong className="text-white">oportunidade de mercado clara</strong>. 
              A infraestrutura fechada dos parceiros, as reclamações públicas de usuários e a ausência de concorrentes 
              especializados criam o cenário ideal para uma transformação digital completa.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              <strong className="text-[#00E5FF]">Conclusão Principal:</strong> A proposta é <strong className="text-white">100% viável e necessária</strong>. 
              Não há concorrentes especializados no setor de radiocomunicação, e o ROI é comprovável com payback em menos de 12 meses.
            </p>
          </motion.div>
          
          <Divider />
          
          <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 py-6 sm:py-8">
            <AnimatedCounter end={100} suffix="%" label="Viabilidade" />
            <AnimatedCounter end={10} suffix=" dias*" label="Payback" />
            <AnimatedCounter end={0} label="Concorrentes Especializados" />
            <AnimatedCounter end={787} suffix="%" label="ROI em 3 Anos" />
          </motion.div>
          
          <motion.p variants={fadeInUp} className="text-[10px] text-gray-600 text-center mt-2">
            *Após fase de implementação (meses 1-2)
          </motion.p>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: DIAGNÓSTICO ========== */}
      <VisualSection
        id="diagnostico"
        image="/images/slide_03_diagnosis_generated.webp"
        chapter="Capítulo II"
        title="Diagnóstico"
        highlight="Estratégico"
      />

      {/* ========== DIAGNÓSTICO - Revenue Leakage Focus ========== */}
      <ContentSection>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-8 sm:mb-10">
            <h3
              className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Mapeamento de Vulnerabilidades
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-3xl">
              Nossa análise identificou vetores de risco interconectados que drenam recursos, 
              comprometem a governança e limitam a capacidade de geração de valor para os associados.
            </p>
          </motion.div>
          
          <Divider />
          
          {/* REVENUE LEAKAGE - Main Focus */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8 border-b border-gray-800/50">
            <div className="flex items-start gap-3 mb-4">
              <CurrencyDollar weight="thin" className="w-5 h-5 text-[#D4AF37] mt-0.5" />
              <div>
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#D4AF37] mb-1">Vetor Crítico</p>
                <h4 className="text-base sm:text-lg font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                  Revenue Leakage — Vazamento de Receita
                </h4>
              </div>
            </div>
            <div className="pl-0 sm:pl-8">
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#D4AF37] mb-4">R$ 1.9M/ano</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                O cenário atual apresenta um problema financeiro crítico: <strong className="text-white">existem usuários usufruindo 
                dos serviços sem efetuar pagamento</strong>. Este não é um problema de "calote" — é um 
                <strong className="text-white"> Revenue Leakage sistêmico</strong> causado pela ausência de controles automatizados.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                O sistema atual falha em capturar essa receita por três razões estruturais: (1) cadastro manual via WhatsApp 
                sem validação automática, (2) gestão de benefícios desconectada dos sistemas de cobrança, e (3) ausência de 
                régua de cobrança automatizada com múltiplos canais.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="border-l-2 border-[#D4AF37] pl-4">
                  <p className="text-xs text-gray-600 uppercase tracking-wider mb-1">Ativos Não Monetizados</p>
                  <p className="text-sm text-gray-400">Membros ativos sem contribuição regular identificada</p>
                </div>
                <div className="border-l-2 border-[#D4AF37] pl-4">
                  <p className="text-xs text-gray-600 uppercase tracking-wider mb-1">Impacto Projetado</p>
                  <p className="text-sm text-gray-400">Recuperação de 60-70% do vazamento com automação</p>
                </div>
              </div>
              <p className="text-[#00E5FF] text-sm">
                A solução Quantrex vai estancar essa sangria financeira através de automação end-to-end.
              </p>
            </div>
          </motion.div>
          
          {/* Problema 1: Cadastro Manual */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8 border-b border-gray-800/50">
            <div className="flex items-start gap-3 mb-4">
              <ChatCircle weight="thin" className="w-5 h-5 text-[#D4AF37] mt-0.5" />
              <div>
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#D4AF37] mb-1">Problema Identificado</p>
                <h4 className="text-base sm:text-lg font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                  Cadastro Manual via WhatsApp
                </h4>
              </div>
            </div>
            <div className="pl-0 sm:pl-8">
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                <strong className="text-white">Evidência:</strong> Site do SINDER direciona para WhatsApp para filiação. 
                Processo lento, sem validação automática, alto risco de erros e perda de leads.
              </p>
              <p className="text-gray-500 text-xs">
                Impacto: Conversão de leads comprometida, dados inconsistentes, impossibilidade de escala.
              </p>
            </div>
          </motion.div>
          
          {/* Problema 2: Gestão Desconectada */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8 border-b border-gray-800/50">
            <div className="flex items-start gap-3 mb-4">
              <Database weight="thin" className="w-5 h-5 text-[#D4AF37] mt-0.5" />
              <div>
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#D4AF37] mb-1">Problema Identificado</p>
                <h4 className="text-base sm:text-lg font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                  Gestão de Benefícios Desconectada
                </h4>
              </div>
            </div>
            <div className="pl-0 sm:pl-8">
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                <strong className="text-white">Evidência:</strong> NIPOMED e MIWIRE operam como sistemas fechados (confirmado via análise técnica). 
                Membros não conseguem verificar benefícios em tempo real.
              </p>
              <p className="text-gray-500 text-xs mb-4">
                Impacto: Fricção no acesso a benefícios, insatisfação de membros, aumento de churn.
              </p>
              <div className="bg-[#0d0d0d] p-4 rounded border border-gray-800/50">
                <p className="text-xs text-gray-600 uppercase tracking-wider mb-2">Reclamações Documentadas (Reclame Aqui)</p>
                <p className="text-gray-500 text-xs italic mb-2">
                  "Preciso urgente da lista de clinicas para consultorio e exames da rede nipomed para poder fazer uso eu solicitei mas nao obtive"
                </p>
                <p className="text-gray-500 text-xs italic">
                  "Faz 5 dias que estou tentando fazer contato com a nipomed. Eles não dão bola. Pra eles cliente é um problema."
                </p>
              </div>
            </div>
          </motion.div>
          
          {/* Problema 3: Compliance ANATEL */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8 border-b border-gray-800/50">
            <div className="flex items-start gap-3 mb-4">
              <ShieldCheck weight="thin" className="w-5 h-5 text-[#D4AF37] mt-0.5" />
              <div>
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#D4AF37] mb-1">Problema Identificado</p>
                <h4 className="text-base sm:text-lg font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                  Compliance ANATEL Manual
                </h4>
              </div>
            </div>
            <div className="pl-0 sm:pl-8">
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                <strong className="text-white">Evidência:</strong> Processos de licenciamento envolvem 10 fases no Sistema Mosaico/SEI. 
                Monitoramento manual de prazos com alto risco de multas por perda de deadlines.
              </p>
              <p className="text-gray-500 text-xs">
                Impacto: Multas de R$ 10.000 a R$ 50.000 por ocorrência, exposição regulatória.
              </p>
            </div>
          </motion.div>
          
          {/* Problema 4: Documentos Estáticos */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8 border-b border-gray-800/50">
            <div className="flex items-start gap-3 mb-4">
              <FileText weight="thin" className="w-5 h-5 text-[#D4AF37] mt-0.5" />
              <div>
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#D4AF37] mb-1">Problema Identificado</p>
                <h4 className="text-base sm:text-lg font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                  Documentos CCT Estáticos
                </h4>
              </div>
            </div>
            <div className="pl-0 sm:pl-8">
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                <strong className="text-white">Evidência:</strong> Arquivo de PDFs desde 2014 sem busca inteligente. 
                Dificuldade para encontrar cláusulas específicas, perda de tempo em pesquisas manuais.
              </p>
              <p className="text-gray-500 text-xs">
                Impacto: 20h/mês gastas em buscas manuais, risco de interpretações incorretas.
              </p>
            </div>
          </motion.div>
          
          <Divider />
          
          {/* Custos Atuais - From PDF */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8">
            <h4 className="text-base sm:text-lg font-bold mb-6" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              Custos Atuais Estimados (Processos Manuais)
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 text-gray-500 font-normal text-xs uppercase tracking-wider">Processo</th>
                    <th className="text-right py-3 text-gray-500 font-normal text-xs uppercase tracking-wider">Horas/Mês</th>
                    <th className="text-right py-3 text-gray-500 font-normal text-xs uppercase tracking-wider">Custo (R$)</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">Atendimento a membros</td>
                    <td className="py-3 text-right">80h</td>
                    <td className="py-3 text-right">R$ 4.000</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">Gestão de benefícios</td>
                    <td className="py-3 text-right">40h</td>
                    <td className="py-3 text-right">R$ 2.000</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">Busca em documentos CCT</td>
                    <td className="py-3 text-right">20h</td>
                    <td className="py-3 text-right">R$ 1.000</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">Compliance ANATEL</td>
                    <td className="py-3 text-right">30h</td>
                    <td className="py-3 text-right">R$ 1.500</td>
                  </tr>
                  <tr className="border-t border-[#D4AF37]/30">
                    <td className="py-3 font-bold text-white">Total</td>
                    <td className="py-3 text-right font-bold text-white">170h</td>
                    <td className="py-3 text-right font-bold text-[#D4AF37]">R$ 8.500/mês</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: SOLUÇÃO ========== */}
      <VisualSection
        id="solucao"
        image="/images/slide_04_solution_generated.webp"
        chapter="Capítulo III"
        title="Ecossistema de"
        highlight="Transformação"
      />

      {/* ========== SOLUÇÃO - From PDF ========== */}
      <ContentSection>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-8 sm:mb-10">
            <p className="text-[#D4AF37] text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-3 sm:mb-4">Proposta de Valor</p>
            <h3
              className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Quantrex Telecom Hub
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-3xl">
              A solução proposta é um <strong className="text-white">Hub Unificado</strong> que conecta todos os sistemas 
              e processos do SINDER em uma única plataforma, eliminando o Revenue Leakage e automatizando operações críticas.
            </p>
          </motion.div>
          
          <Divider gold />
          
          {/* Components */}
          <motion.div variants={fadeInUp} className="space-y-6 sm:space-y-8">
            <div className="py-4 sm:py-6 border-b border-gray-800/50">
              <div className="flex items-start gap-3 mb-3">
                <Robot weight="thin" className="w-5 h-5 text-[#00E5FF] mt-0.5" />
                <div>
                  <h4 className="text-base font-bold text-white">Oliver AI — Chatbot Inteligente</h4>
                  <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                    Atendimento 24/7 com processamento de linguagem natural. Resolve 70% das solicitações 
                    sem intervenção humana, reduzindo carga operacional em R$ 2.800/mês.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="py-4 sm:py-6 border-b border-gray-800/50">
              <div className="flex items-start gap-3 mb-3">
                <Users weight="thin" className="w-5 h-5 text-[#00E5FF] mt-0.5" />
                <div>
                  <h4 className="text-base font-bold text-white">Portal do Membro — Self-Service</h4>
                  <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                    Cadastro automatizado com validação em tempo real. Elimina o processo manual via WhatsApp 
                    e garante captura de 100% dos dados necessários para cobrança.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="py-4 sm:py-6 border-b border-gray-800/50">
              <div className="flex items-start gap-3 mb-3">
                <FileText weight="thin" className="w-5 h-5 text-[#00E5FF] mt-0.5" />
                <div>
                  <h4 className="text-base font-bold text-white">Document Engine — Busca Inteligente</h4>
                  <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                    IA treinada com todos os documentos CCT desde 2014. Busca semântica que encontra 
                    cláusulas específicas em segundos, reduzindo 90% do tempo de pesquisa.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="py-4 sm:py-6 border-b border-gray-800/50">
              <div className="flex items-start gap-3 mb-3">
                <Bell weight="thin" className="w-5 h-5 text-[#00E5FF] mt-0.5" />
                <div>
                  <h4 className="text-base font-bold text-white">Compliance Command Center — ANATEL</h4>
                  <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                    Monitoramento automático de prazos regulatórios com alertas antecipados. 
                    Eliminação de multas por perda de deadlines, economia de R$ 500K+/ano.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="py-4 sm:py-6 border-b border-gray-800/50">
              <div className="flex items-start gap-3 mb-3">
                <Handshake weight="thin" className="w-5 h-5 text-[#00E5FF] mt-0.5" />
                <div>
                  <h4 className="text-base font-bold text-white">Benefits Hub — Integração NIPOMED/MIWIRE</h4>
                  <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                    RPA (Robotic Process Automation) para integração com sistemas fechados dos parceiros. 
                    Membros verificam benefícios em tempo real, reduzindo 60% do tempo administrativo.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="py-4 sm:py-6 border-b border-gray-800/50">
              <div className="flex items-start gap-3 mb-3">
                <ChartBar weight="thin" className="w-5 h-5 text-[#00E5FF] mt-0.5" />
                <div>
                  <h4 className="text-base font-bold text-white">Analytics Dashboard — Relatórios em Tempo Real</h4>
                  <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                    Visibilidade completa de métricas operacionais, financeiras e de engajamento. 
                    Identificação proativa de Revenue Leakage e oportunidades de captação.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <Divider />
          
          {/* Gap Analysis */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8">
            <h4 className="text-base sm:text-lg font-bold mb-6" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              Gap Analysis: O Que os Concorrentes NÃO Oferecem
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 text-gray-500 font-normal text-xs uppercase tracking-wider">Funcionalidade</th>
                    <th className="text-center py-3 text-gray-500 font-normal text-xs uppercase tracking-wider">Concorrentes</th>
                    <th className="text-center py-3 text-gray-500 font-normal text-xs uppercase tracking-wider">Quantrex</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">Automação ANATEL</td>
                    <td className="py-3 text-center text-gray-600">—</td>
                    <td className="py-3 text-center text-[#00E5FF]">RPA para prazos</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">Integração NIPOMED</td>
                    <td className="py-3 text-center text-gray-600">—</td>
                    <td className="py-3 text-center text-[#00E5FF]">Middleware/RPA</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">Integração MIWIRE</td>
                    <td className="py-3 text-center text-gray-600">—</td>
                    <td className="py-3 text-center text-[#00E5FF]">Orquestração APIs</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">BPO (Humano + IA)</td>
                    <td className="py-3 text-center text-gray-600">—</td>
                    <td className="py-3 text-center text-[#00E5FF]">Modelo híbrido</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-3">Foco em Telecom</td>
                    <td className="py-3 text-center text-gray-600">—</td>
                    <td className="py-3 text-center text-[#00E5FF]">Especializado</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-gray-500 text-xs mt-4">
              O mercado é dominado por soluções genéricas. A Quantrex seria a única opção especializada para o setor de radiocomunicação.
            </p>
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: ARQUITETURA ========== */}
      <VisualSection
        id="arquitetura"
        image="/images/slide_05_architecture_generated.webp"
        chapter="Capítulo IV"
        title="Arquitetura"
        highlight="Técnica"
      />

      {/* ========== ARQUITETURA ========== */}
      <ContentSection>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-8 sm:mb-10">
            <h3
              className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Fluxos de Automação
            </h3>
          </motion.div>
          
          <Divider />
          
          {/* Flow 1 */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8 border-b border-gray-800/50">
            <h4 className="text-base font-bold text-white mb-4">Fluxo 1: Member Onboarding Automation</h4>
            <div className="bg-[#0d0d0d] p-4 rounded border border-gray-800/50 overflow-x-auto">
              <p className="text-xs sm:text-sm text-[#00E5FF] font-mono whitespace-nowrap">
                [WhatsApp/Web Form] → [Data Validation] → [CRM Entry] → [Welcome Email] → [Benefits Activation]
              </p>
            </div>
            <p className="text-gray-500 text-xs mt-3">
              Elimina processo manual, garante dados completos para cobrança, ativa benefícios automaticamente.
            </p>
          </motion.div>
          
          {/* Flow 2 */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8 border-b border-gray-800/50">
            <h4 className="text-base font-bold text-white mb-4">Fluxo 2: ANATEL License Renewal</h4>
            <div className="bg-[#0d0d0d] p-4 rounded border border-gray-800/50 overflow-x-auto">
              <p className="text-xs sm:text-sm text-[#00E5FF] font-mono whitespace-nowrap">
                [Deadline Alert] → [Document Preparation] → [Mosaico/SEI Submission] → [Status Tracking] → [Completion Notification]
              </p>
            </div>
            <p className="text-gray-500 text-xs mt-3">
              Monitoramento proativo de prazos, eliminação de multas por perda de deadlines.
            </p>
          </motion.div>
          
          {/* Flow 3 */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8 border-b border-gray-800/50">
            <h4 className="text-base font-bold text-white mb-4">Fluxo 3: Benefit Verification (NIPOMED)</h4>
            <div className="bg-[#0d0d0d] p-4 rounded border border-gray-800/50 overflow-x-auto">
              <p className="text-xs sm:text-sm text-[#00E5FF] font-mono whitespace-nowrap">
                [Member Request] → [RPA Bot Login] → [Provider Lookup] → [Eligibility Check] → [Instant Response]
              </p>
            </div>
            <p className="text-gray-500 text-xs mt-3">
              Resposta instantânea para membros, sem necessidade de contato manual com NIPOMED.
            </p>
          </motion.div>
          
          <Divider />
          
          <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 py-6 sm:py-8">
            <div className="text-center">
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-white">99.9%</p>
              <p className="text-[10px] sm:text-xs text-gray-600 uppercase tracking-wider mt-1">Uptime SLA</p>
            </div>
            <div className="text-center">
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-white">AES-256</p>
              <p className="text-[10px] sm:text-xs text-gray-600 uppercase tracking-wider mt-1">Criptografia</p>
            </div>
            <div className="text-center">
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-white">LGPD</p>
              <p className="text-[10px] sm:text-xs text-gray-600 uppercase tracking-wider mt-1">Compliant</p>
            </div>
            <div className="text-center">
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-white">24/7</p>
              <p className="text-[10px] sm:text-xs text-gray-600 uppercase tracking-wider mt-1">Monitoramento</p>
            </div>
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: IA ========== */}
      <VisualSection
        id="ia"
        image="/images/slide_06_level1_generated.webp"
        chapter="Capítulo V"
        title="Camada de"
        highlight="Inteligência"
      />

      {/* ========== IA ========== */}
      <ContentSection>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-8 sm:mb-10">
            <p className="text-[#D4AF37] text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-3 sm:mb-4">Automação Inteligente</p>
            <h3
              className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Agentes Especializados
            </h3>
          </motion.div>
          
          <Divider gold />
          
          {/* Oliver AI */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8 border-b border-gray-800/50">
            <div className="flex items-start gap-3 mb-4">
              <Robot weight="thin" className="w-5 h-5 text-[#00E5FF] mt-0.5" />
              <div className="flex-1">
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#00E5FF] mb-1">NLP</p>
                <h4 className="text-base font-bold text-white">Oliver AI — Atendimento</h4>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 pl-0 sm:pl-8">
              Chatbot avançado com processamento de linguagem natural que resolve 70% das solicitações 
              sem intervenção humana, com tempo de resposta inferior a 30 segundos.
            </p>
            <div className="grid grid-cols-3 gap-4 pl-0 sm:pl-8">
              <div className="text-center">
                <p className="text-lg font-bold text-[#D4AF37]">70%</p>
                <p className="text-[10px] text-gray-600">Redução Tickets</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-[#D4AF37]">&lt; 30s</p>
                <p className="text-[10px] text-gray-600">Tempo Resposta</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-[#D4AF37]">R$ 2.8K</p>
                <p className="text-[10px] text-gray-600">Economia/Mês</p>
              </div>
            </div>
          </motion.div>
          
          {/* Document Engine */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8 border-b border-gray-800/50">
            <div className="flex items-start gap-3 mb-4">
              <Brain weight="thin" className="w-5 h-5 text-[#00E5FF] mt-0.5" />
              <div className="flex-1">
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#00E5FF] mb-1">Document AI</p>
                <h4 className="text-base font-bold text-white">Document Engine — Busca Semântica</h4>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 pl-0 sm:pl-8">
              IA treinada com todos os documentos CCT desde 2014. Busca semântica que encontra 
              cláusulas específicas em segundos, com extração inteligente de informações relevantes.
            </p>
            <div className="grid grid-cols-3 gap-4 pl-0 sm:pl-8">
              <div className="text-center">
                <p className="text-lg font-bold text-[#D4AF37]">90%</p>
                <p className="text-[10px] text-gray-600">Redução Tempo</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-[#D4AF37]">10+ anos</p>
                <p className="text-[10px] text-gray-600">Documentos</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-[#D4AF37]">R$ 900</p>
                <p className="text-[10px] text-gray-600">Economia/Mês</p>
              </div>
            </div>
          </motion.div>
          
          {/* RPA Benefits */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8 border-b border-gray-800/50">
            <div className="flex items-start gap-3 mb-4">
              <Gear weight="thin" className="w-5 h-5 text-[#00E5FF] mt-0.5" />
              <div className="flex-1">
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#00E5FF] mb-1">RPA</p>
                <h4 className="text-base font-bold text-white">Benefits Hub — Integração Automatizada</h4>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 pl-0 sm:pl-8">
              Robotic Process Automation para integração com sistemas fechados NIPOMED e MIWIRE. 
              Verificação de benefícios em tempo real sem necessidade de contato manual.
            </p>
            <div className="grid grid-cols-3 gap-4 pl-0 sm:pl-8">
              <div className="text-center">
                <p className="text-lg font-bold text-[#D4AF37]">60%</p>
                <p className="text-[10px] text-gray-600">Redução Admin</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-[#D4AF37]">Real-time</p>
                <p className="text-[10px] text-gray-600">Verificação</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-[#D4AF37]">R$ 1.2K</p>
                <p className="text-[10px] text-gray-600">Economia/Mês</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: ROADMAP ========== */}
      <VisualSection
        id="roadmap"
        image="/images/slide_10_roadmap_generated.webp"
        chapter="Capítulo VI"
        title="Cronograma de"
        highlight="Implementação"
      />

      {/* ========== ROADMAP - From PDF ========== */}
      <ContentSection>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-8 sm:mb-10">
            <p className="text-[#D4AF37] text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-3 sm:mb-4">Plano de Execução</p>
            <h3
              className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Timeline de Implementação
            </h3>
          </motion.div>
          
          <Divider gold />
          
          <TimelineItem
            phase="1"
            title="Fundação"
            duration="Mês 1-3"
            description="Implementação do Oliver AI (chatbot), Portal de Membros com cadastro automatizado e integração básica com CRM."
            roi="70% redução de carga operacional"
            deliverables={["Oliver AI", "Portal de Membros", "Integração CRM"]}
          />
          
          <TimelineItem
            phase="2"
            title="Operações"
            duration="Mês 4-6"
            description="Benefits Hub com RPA para NIPOMED, Document Engine para CCTs e Dashboard de analytics."
            roi="60% redução de tempo administrativo"
            deliverables={["Benefits Hub", "Document Engine", "Analytics Dashboard"]}
          />
          
          <TimelineItem
            phase="3"
            title="Compliance"
            duration="Mês 7-9"
            description="ANATEL Command Center com alertas automáticos de prazos e relatórios de conformidade."
            roi="Eliminação de multas regulatórias"
            deliverables={["ANATEL Command", "Alertas Automáticos", "Relatórios"]}
          />
          
          <TimelineItem
            phase="4"
            title="Escala"
            duration="Mês 10-12"
            description="Expansão para outros benefícios, integrações adicionais e otimização contínua com IA."
            roi="Modelo operacional sustentável"
            deliverables={["Expansão", "Integrações", "Otimização IA"]}
            isLast
          />
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: ROI ========== */}
      <VisualSection
        id="roi"
        image="/images/slide_09_roi_generated.webp"
        chapter="Capítulo VII"
        title="Análise de"
        highlight="Retorno"
      />

      {/* ========== ROI - From PDF ========== */}
      <ContentSection>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-8 sm:mb-10">
            <h3
              className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Modelo Comercial em Duas Fases
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Estrutura de investimento progressiva que minimiza o risco inicial e alinha os incentivos 
              entre Quantrex e SINDER através de um modelo de success fee.
            </p>
          </motion.div>
          
          <Divider />
          
          {/* FASE 1 */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8">
            <h4 className="text-base sm:text-lg font-bold mb-4 text-[#D4AF37]" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              FASE 1: Prova de Valor (Primeiros 6 meses)
            </h4>
            <div className="grid sm:grid-cols-2 gap-6 mb-6">
              <div className="border-l-2 border-[#D4AF37] pl-4">
                <p className="text-xs text-gray-600 uppercase tracking-wider mb-1">Investimento Inicial</p>
                <p className="text-2xl sm:text-3xl font-bold text-[#D4AF37]">R$ 50.000</p>
              </div>
              <div className="border-l-2 border-gray-700 pl-4">
                <p className="text-xs text-gray-600 uppercase tracking-wider mb-1">Fee Mensal Fixo</p>
                <p className="text-2xl sm:text-3xl font-bold text-white">R$ 8.000</p>
              </div>
            </div>
            <div className="border-l-2 border-[#00E5FF] pl-4 mb-6">
              <p className="text-xs text-gray-600 uppercase tracking-wider mb-1">Success Bonus</p>
              <p className="text-xl font-bold text-[#00E5FF]">10% da receita recuperada</p>
            </div>
            
            {/* Meses 1-2: Implementação */}
            <div className="bg-[#0d0d0d] border border-gray-800 p-4 sm:p-6 mb-4">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-4">Meses 1-2 (Fase de Implementação)</p>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Fee base</span>
                  <span className="text-white">R$ 8.000</span>
                </div>
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Receita recuperada</span>
                  <span className="text-[#00E5FF]">R$ 50.000</span>
                </div>
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Success bonus (10%)</span>
                  <span className="text-white">R$ 5.000</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-white font-bold">Total Quantrex</span>
                  <span className="text-[#D4AF37] font-bold">R$ 13.000/mês</span>
                </div>
                <div className="flex justify-between border-t border-[#00E5FF]/30 pt-3">
                  <span className="text-[#00E5FF] font-bold">Ganho Líquido SINDER</span>
                  <span className="text-[#00E5FF] font-bold">R$ 37.000/mês</span>
                </div>
              </div>
            </div>
            
            {/* Meses 3-6: Plena Operação */}
            <div className="bg-[#0d0d0d] border border-[#D4AF37]/30 p-4 sm:p-6">
              <p className="text-xs text-[#D4AF37] uppercase tracking-wider mb-4">Meses 3-6 (Plena Operação)</p>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Fee base</span>
                  <span className="text-white">R$ 8.000</span>
                </div>
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Receita recuperada</span>
                  <span className="text-[#00E5FF]">R$ 150.000</span>
                </div>
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Success bonus (10%)</span>
                  <span className="text-white">R$ 15.000</span>
                </div>
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Economia operacional</span>
                  <span className="text-white">R$ 25.000</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-white font-bold">Total Quantrex</span>
                  <span className="text-[#D4AF37] font-bold">R$ 23.000/mês</span>
                </div>
                <div className="flex justify-between border-t border-[#00E5FF]/30 pt-3">
                  <span className="text-[#00E5FF] font-bold">Ganho Total SINDER</span>
                  <span className="text-[#00E5FF] font-bold">R$ 152.000/mês</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          <Divider />
          
          {/* FASE 2 */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8">
            <h4 className="text-base sm:text-lg font-bold mb-4 text-[#D4AF37]" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              FASE 2: Escala (Após 6 meses)
            </h4>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="border-l-2 border-[#D4AF37] pl-4">
                <p className="text-xs text-gray-600 uppercase tracking-wider mb-1">Fee Mensal Fixo</p>
                <p className="text-2xl sm:text-3xl font-bold text-[#D4AF37]">R$ 15.000</p>
              </div>
              <div className="border-l-2 border-gray-700 pl-4">
                <p className="text-xs text-gray-600 uppercase tracking-wider mb-1">Success Fee</p>
                <p className="text-xl font-bold text-gray-500">Não aplicável</p>
                <p className="text-xs text-gray-600 mt-1">Valor já provado na Fase 1</p>
              </div>
            </div>
          </motion.div>
          
          <Divider />
          
          {/* Projeção 3 Anos */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8">
            <h4 className="text-base sm:text-lg font-bold mb-6" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              Projeção Financeira (3 Anos)
            </h4>
            
            {/* Investimento Quantrex */}
            <div className="mb-8">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-4">Investimento Total Quantrex</p>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Setup inicial</span>
                  <span className="text-white">R$ 50.000</span>
                </div>
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Meses 1-2 (implementação): R$ 13k × 2</span>
                  <span className="text-white">R$ 26.000</span>
                </div>
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Meses 3-6 (plena operação): R$ 23k × 4</span>
                  <span className="text-white">R$ 92.000</span>
                </div>
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Meses 7-12 (escala): R$ 15k × 6</span>
                  <span className="text-white">R$ 90.000</span>
                </div>
                <div className="flex justify-between border-b border-[#D4AF37]/30 pb-2 pt-2">
                  <span className="text-white font-bold">Subtotal Ano 1</span>
                  <span className="text-[#D4AF37] font-bold">R$ 258.000</span>
                </div>
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Anos 2-3: R$ 15k × 24 meses</span>
                  <span className="text-white">R$ 360.000</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-white font-bold">INVESTIMENTO TOTAL 3 ANOS</span>
                  <span className="text-[#D4AF37] font-bold">R$ 618.000</span>
                </div>
              </div>
            </div>
            
            {/* Ganho SINDER */}
            <div className="bg-[#0d0d0d] border border-[#00E5FF]/30 p-4 sm:p-6">
              <p className="text-xs text-[#00E5FF] uppercase tracking-wider mb-4">Ganho Líquido SINDER</p>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Meses 1-2: R$ 37k × 2</span>
                  <span className="text-[#00E5FF]">R$ 74.000</span>
                </div>
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Meses 3-6: R$ 152k × 4</span>
                  <span className="text-[#00E5FF]">R$ 608.000</span>
                </div>
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Meses 7-12: R$ 160k × 6</span>
                  <span className="text-[#00E5FF]">R$ 960.000</span>
                </div>
                <div className="flex justify-between border-b border-[#00E5FF]/30 pb-2 pt-2">
                  <span className="text-[#00E5FF] font-bold">Subtotal Ano 1</span>
                  <span className="text-[#00E5FF] font-bold">R$ 1.642.000</span>
                </div>
                <div className="flex justify-between border-b border-gray-800/50 pb-2">
                  <span className="text-gray-400">Anos 2-3: R$ 160k × 24 meses</span>
                  <span className="text-[#00E5FF]">R$ 3.840.000</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-[#00E5FF] font-bold">GANHO TOTAL 3 ANOS</span>
                  <span className="text-[#00E5FF] font-bold text-2xl">R$ 5.482.000</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          <Divider />
          
          {/* Indicadores Finais */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              <div className="text-center">
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[#D4AF37]">787%</p>
                <p className="text-[10px] sm:text-xs text-gray-600 uppercase tracking-wider mt-1">ROI em 3 Anos</p>
              </div>
              <div className="text-center">
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[#D4AF37]">10 dias</p>
                <p className="text-[10px] sm:text-xs text-gray-600 uppercase tracking-wider mt-1">Payback</p>
              </div>
              <div className="text-center">
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[#00E5FF]">R$ 5.48M</p>
                <p className="text-[10px] sm:text-xs text-gray-600 uppercase tracking-wider mt-1">Ganho SINDER (3 anos)</p>
              </div>
              <div className="text-center">
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[#00E5FF]">8.87x</p>
                <p className="text-[10px] sm:text-xs text-gray-600 uppercase tracking-wider mt-1">Múltiplo de Retorno</p>
              </div>
            </div>
          </motion.div>
          
          <Divider />
          
          {/* Garantia de Resultado */}
          <motion.div variants={fadeInUp} className="py-6 sm:py-8">
            <h4 className="text-base sm:text-lg font-bold mb-4 text-[#D4AF37]" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              Garantia de Resultado
            </h4>
            <div className="bg-[#0d0d0d] border border-[#D4AF37]/30 p-4 sm:p-6">
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                <strong className="text-white">Compromisso Quantrex:</strong> Se nos primeiros 90 dias a solução não recuperar 
                pelo menos R$ 100.000/mês em receita, devolvemos 100% do investimento inicial.
              </p>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Por que podemos garantir?</p>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>• Revenue Leakage é factual e mensurável</li>
                <li>• Automações têm impacto imediato e comprovado</li>
                <li>• Tecnologia já validada em outros setores</li>
                <li>• Time com +15 anos de experiência em transformação digital</li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: CONTATO ========== */}
      <VisualSection
        id="contato"
        image="/images/slide_08_level3_generated.webp"
        chapter="Capítulo VIII"
        title="Próximos"
        highlight="Passos"
      />

      {/* ========== CONTATO ========== */}
      <ContentSection>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-8 sm:mb-10">
            <p className="text-[#D4AF37] text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-3 sm:mb-4">Ação Recomendada</p>
            <h3
              className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Iniciando a Parceria
            </h3>
          </motion.div>
          
          <Divider gold />
          
          <motion.div variants={fadeInUp} className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-8">
            <div>
              <h4 className="text-base font-bold mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                Quantrex LLC
              </h4>
              <ul className="space-y-3">
                <li className="border-b border-gray-800/50 pb-2 text-gray-400 text-sm">quantrexllc@gmail.com</li>
                <li className="border-b border-gray-800/50 pb-2 text-gray-400 text-sm">guilherme.villares@gmail.com</li>
                <li className="border-b border-gray-800/50 pb-2 text-gray-400 text-sm">guilherme@villares.co.uk</li>
                <li className="border-b border-gray-800/50 pb-2 text-gray-400 text-sm">+1 (239) 634-2002</li>
              </ul>
            </div>
            <div>
              <h4 className="text-base font-bold mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                SINDER
              </h4>
              <ul className="space-y-3">
                <li className="border-b border-gray-800/50 pb-2 text-gray-400 text-sm">sinder@sinder.org.br</li>
              </ul>
            </div>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="py-6">
            <a
              href="https://wa.me/12396342002?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20reuni%C3%A3o%20sobre%20a%20proposta%20Quantrex%20%2B%20SINDER."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-white transition text-sm"
            >
              Agendar Reunião via WhatsApp <ArrowRightIcon weight="thin" className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== FOOTER ========== */}
      <footer className="py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-8 bg-[#050505] border-t border-gray-800/30">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/quantrex-logo.png"
              alt="Quantrex"
              className="h-6 sm:h-8 w-auto opacity-60"
            />
            <span className="text-[#D4AF37]/50 text-[9px] sm:text-[10px] uppercase tracking-[0.15em]">
              The New Corporate Era
            </span>
          </div>
          <div className="text-center md:text-right">
            <p className="text-[9px] sm:text-[10px] text-gray-700 uppercase tracking-wider mb-1">
              Documento Confidencial
            </p>
            <p className="text-[9px] sm:text-[10px] text-gray-700">
              © 2026 Quantrex LLC. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
