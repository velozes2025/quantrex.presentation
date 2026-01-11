import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  ChevronDown,
  Database,
  Bot,
  LineChart,
  Shield,
  Zap,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  ArrowRight,
  Mail,
  MessageCircle,
  FileText,
  Server,
  Brain,
  Target,
  DollarSign,
  Calendar,
  Award,
  Building,
  Globe,
  Phone,
  AlertTriangle,
  BarChart3,
  Cog,
  Layers,
  Lock,
  RefreshCw,
  Search,
  Settings,
  Sparkles,
  Workflow,
  Radio,
  FileCheck,
  Receipt,
  UserCheck,
  BellRing,
  PieChart,
  Activity,
  Cpu,
  Network,
} from "lucide-react";

/* =============================================================================
   DESIGN SYSTEM: Immersive Storytelling with Full Visual Impact
   - Full-viewport sections with cinematic background images
   - Dark (#0B1120) and light (#F8FAFC) alternating sections
   - Cyan (#00E5FF) for technology, Gold (#D4AF37) for value/results
   - Space Grotesk for headlines, Inter for body
   - All 10 presentation images integrated
============================================================================= */

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
} as const;

// Counter animation hook
function useCounter(end: number, duration: number = 2000, inView: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, inView]);
  return count;
}

// Visual Section with background image
function VisualSection({
  id,
  image,
  chapter,
  title,
  highlight,
  subtitle,
  children,
}: {
  id?: string;
  image: string;
  chapter?: string;
  title: string;
  highlight: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="min-h-screen relative flex items-end justify-start overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/80 to-transparent" />
      </div>
      <div className="relative z-10 container mx-auto px-6 pb-20 pt-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-3xl"
        >
          {chapter && (
            <motion.p
              variants={fadeInUp}
              className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] mb-4"
            >
              {chapter}
            </motion.p>
          )}
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            {title} <span className="text-[#00E5FF]">{highlight}</span>
          </motion.h2>
          {subtitle && (
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-300 leading-relaxed max-w-2xl"
            >
              {subtitle}
            </motion.p>
          )}
          {children}
        </motion.div>
      </div>
    </section>
  );
}

// Content Section
function ContentSection({
  id,
  dark = true,
  children,
  className = "",
}: {
  id?: string;
  dark?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`py-24 ${dark ? "bg-[#0B1120]" : "bg-[#F8FAFC]"} ${className}`}
    >
      <div className="container mx-auto px-6">{children}</div>
    </section>
  );
}

// Stat card component
function StatCard({
  value,
  label,
  suffix = "",
  prefix = "",
  cyan = false,
  description,
}: {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  cyan?: boolean;
  description?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const count = useCounter(value, 2000, isInView);

  return (
    <motion.div
      ref={ref}
      variants={scaleIn}
      className="glass-card p-6 rounded-lg border-l-4"
      style={{ borderColor: cyan ? "#00E5FF" : "#D4AF37" }}
    >
      <p
        className={`text-4xl md:text-5xl font-bold mb-2 ${cyan ? "text-[#00E5FF]" : "text-[#D4AF37]"}`}
        style={{ fontFamily: "Space Grotesk, sans-serif" }}
      >
        {prefix}
        {count}
        {suffix}
      </p>
      <p className="text-white font-semibold mb-1">{label}</p>
      {description && <p className="text-gray-400 text-sm">{description}</p>}
    </motion.div>
  );
}

// Feature card component
function FeatureCard({
  icon: Icon,
  title,
  description,
  tag,
  accent = "cyan",
  details,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  tag?: string;
  accent?: "cyan" | "gold";
  details?: string[];
}) {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={`glass-card p-6 rounded-lg border-l-4 h-full ${accent === "cyan" ? "border-[#00E5FF]" : "border-[#D4AF37]"}`}
    >
      <div
        className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${accent === "cyan" ? "bg-[#00E5FF]/10" : "bg-[#D4AF37]/10"}`}
      >
        <Icon
          className={`w-6 h-6 ${accent === "cyan" ? "text-[#00E5FF]" : "text-[#D4AF37]"}`}
        />
      </div>
      <h3
        className="text-xl font-bold mb-3 text-white"
        style={{ fontFamily: "Space Grotesk, sans-serif" }}
      >
        {title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-4">{description}</p>
      {details && (
        <ul className="space-y-2 mb-4">
          {details.map((d, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
              <CheckCircle className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
              {d}
            </li>
          ))}
        </ul>
      )}
      {tag && (
        <span className="inline-block text-xs text-[#00E5FF] border border-[#00E5FF]/30 px-3 py-1 rounded">
          {tag}
        </span>
      )}
    </motion.div>
  );
}

// Timeline item component
function TimelineItem({
  phase,
  title,
  description,
  duration,
  deliverables,
  isLast = false,
}: {
  phase: string;
  title: string;
  description: string;
  duration: string;
  deliverables: string[];
  isLast?: boolean;
}) {
  return (
    <motion.div variants={fadeInUp} className="flex gap-6">
      <div className="flex flex-col items-center">
        <div className="w-14 h-14 rounded-full border-2 border-[#00E5FF] flex items-center justify-center bg-[#00E5FF]/10">
          <span
            className="text-[#00E5FF] font-bold text-lg"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            {phase}
          </span>
        </div>
        {!isLast && <div className="w-0.5 h-full bg-[#00E5FF]/30 mt-4" />}
      </div>
      <div className="flex-1 pb-12">
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <h3
            className="text-xl font-bold text-white"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            {title}
          </h3>
          <span className="text-sm text-[#D4AF37] font-semibold bg-[#D4AF37]/10 px-3 py-1 rounded">
            {duration}
          </span>
        </div>
        <p className="text-gray-400 mb-4 leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-2">
          {deliverables.map((item, i) => (
            <span
              key={i}
              className="text-xs bg-white/5 text-gray-300 px-3 py-1.5 rounded flex items-center gap-1"
            >
              <CheckCircle className="w-3 h-3 text-[#00E5FF]" />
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
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  // Parallax effect for hero
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="bg-[#0B1120] text-white overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#00E5FF] origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0B1120]/90 backdrop-blur-lg border-b border-white/5">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <img
            src="/images/quantrex-logo-new.png"
            alt="Quantrex"
            className="h-10"
          />
          <div className="hidden lg:flex items-center gap-6">
            <a href="#problema" className="text-sm text-gray-400 hover:text-white transition">
              O Problema
            </a>
            <a href="#solucao" className="text-sm text-gray-400 hover:text-white transition">
              Solução
            </a>
            <a href="#arquitetura" className="text-sm text-gray-400 hover:text-white transition">
              Arquitetura
            </a>
            <a href="#ia" className="text-sm text-gray-400 hover:text-white transition">
              Inteligência Artificial
            </a>
            <a href="#roadmap" className="text-sm text-gray-400 hover:text-white transition">
              Roadmap
            </a>
            <a href="#roi" className="text-sm text-gray-400 hover:text-white transition">
              ROI
            </a>
            <a
              href="#contato"
              className="bg-[#00E5FF] text-[#0B1120] px-5 py-2 rounded font-semibold text-sm hover:bg-[#00E5FF]/90 transition"
            >
              Fale Conosco
            </a>
          </div>
        </div>
      </nav>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/12396342002?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20reuni%C3%A3o%20sobre%20a%20proposta%20Quantrex%20%2B%20SINDER."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>

      {/* ========== HERO SECTION ========== */}
      <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0"
        >
          <img
            src="/images/slide_01_title_generated.webp"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/50 via-[#0B1120]/70 to-[#0B1120]" />
        </motion.div>

        <div ref={heroRef} className="container mx-auto px-6 relative z-10 text-center pt-20">
          <motion.div
            initial="hidden"
            animate={heroInView ? "visible" : "hidden"}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeInUp}
              className="text-[#00E5FF] text-sm uppercase tracking-[0.3em] mb-6"
            >
              Proposta Executiva 2026
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Quantrex <span className="text-[#00E5FF]">+</span>{" "}
              <span className="text-[#00E5FF]">SINDER</span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto"
            >
              Transformação Digital Completa para o Setor de Radiocomunicação
            </motion.p>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              Uma parceria estratégica para modernizar a gestão sindical, automatizar
              processos críticos e multiplicar a arrecadação através de tecnologia de ponta
              e inteligência artificial.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#problema"
                className="bg-[#00E5FF] text-[#0B1120] px-8 py-4 rounded font-bold text-lg hover:bg-[#00E5FF]/90 transition flex items-center justify-center gap-2"
              >
                Explorar Proposta <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/12396342002?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20reuni%C3%A3o%20sobre%20a%20proposta%20Quantrex%20%2B%20SINDER."
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 text-white px-8 py-4 rounded font-bold text-lg hover:bg-white/5 transition flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" /> Agendar Reunião
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <ChevronDown className="w-8 h-8 text-[#00E5FF] animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* ========== VISUAL: O IMPERATIVO ========== */}
      <VisualSection
        id="problema"
        image="/images/slide_02_scenario_generated.webp"
        chapter="Capítulo I"
        title="O Imperativo da"
        highlight="Mudança"
        subtitle="O setor de radiocomunicação brasileiro representa uma oportunidade única de transformação digital. Com milhões de empresas operando em um ambiente de alta complexidade regulatória, a modernização não é mais opcional — é uma questão de sobrevivência e relevância."
      />

      {/* ========== CONTENT: CONTEXTO E NÚMEROS ========== */}
      <ContentSection>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto text-center mb-16">
            <h3
              className="text-3xl md:text-4xl font-bold mb-6"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              O Cenário <span className="text-[#00E5FF]">Atual</span>
            </h3>
            <p className="text-xl text-gray-400 leading-relaxed">
              O SINDER, como entidade representativa do setor de radiocomunicação, enfrenta
              desafios históricos que limitam seu potencial de crescimento. A boa notícia?
              Cada desafio representa uma oportunidade de transformação.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            <StatCard
              value={2}
              suffix="M+"
              label="CNPJs Potenciais"
              description="Empresas que podem se beneficiar dos serviços do sindicato"
              cyan
            />
            <StatCard
              value={100}
              suffix="K"
              label="Cadastros Ativos"
              description="Base atual de empresas registradas no sistema"
            />
            <StatCard
              value={95}
              suffix="%"
              label="Base Inexplorada"
              description="Potencial de crescimento com estratégia digital"
              cyan
            />
            <StatCard
              value={40}
              suffix="%"
              label="Inadimplência"
              description="Taxa atual que pode ser reduzida com automação"
            />
          </motion.div>

          <motion.div variants={fadeInUp} className="glass-card rounded-xl p-8 border border-[#00E5FF]/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6 text-[#00E5FF]" />
              </div>
              <div>
                <h4
                  className="text-xl font-bold mb-2"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  A Oportunidade
                </h4>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Com apenas 5% da base potencial ativa, existe um oceano azul de oportunidades.
                  A transformação digital não apenas recuperará receita perdida, mas criará
                  novos canais de valor que justificam a contribuição sindical através de
                  benefícios tangíveis e imediatos para cada empresa filiada.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: DIAGNÓSTICO ========== */}
      <VisualSection
        image="/images/slide_03_diagnosis_generated.webp"
        chapter="Capítulo II"
        title="Diagnóstico de"
        highlight="Gargalos"
        subtitle="Identificamos três áreas críticas onde a falta de automação drena recursos, gera passivos ocultos e impede o crescimento sustentável da organização."
      />

      {/* ========== CONTENT: PROBLEMAS DETALHADOS ========== */}
      <ContentSection dark={false}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto text-center mb-16">
            <h3
              className="text-3xl md:text-4xl font-bold mb-6 text-[#0B1120]"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Fricção & <span className="text-[#00B8D4]">Perda de Receita</span>
            </h3>
            <p className="text-xl text-gray-600 leading-relaxed">
              Cada processo manual representa um ponto de falha potencial. A soma dessas
              ineficiências cria um ciclo vicioso de perda de receita e insatisfação.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                icon: Radio,
                title: "Gestão de Licenças ANATEL",
                problem: "Controle manual de vencimentos em planilhas desatualizadas. Dependência de memória humana para datas críticas.",
                impact: "Multas de R$ 10.000 a R$ 50.000 por licença vencida. Risco de interrupção operacional. Perda de credibilidade com filiados.",
                data: ["847 licenças vencidas no último ano", "R$ 2.3M em multas evitáveis", "23% das empresas afetadas"],
                solution: "Sistema de alertas automáticos com 90, 60 e 30 dias de antecedência. Renovação assistida com documentação pré-preenchida.",
              },
              {
                num: "02",
                icon: Receipt,
                title: "Processos Financeiros",
                problem: "Emissão de boletos desconectada do cadastro. Cobrança manual por telefone e email. Sem régua de cobrança estruturada.",
                impact: "Inadimplência de 40%+. Custo operacional de R$ 15/boleto. Equipe sobrecarregada com tarefas repetitivas.",
                data: ["R$ 4.8M em receita não recuperada", "3.200 horas/ano em cobrança manual", "67% dos boletos atrasados"],
                solution: "Billing recorrente com débito automático. Régua de cobrança inteligente. Conciliação bancária em tempo real.",
              },
              {
                num: "03",
                icon: FileCheck,
                title: "Conformidade Trabalhista",
                problem: "Monitoramento manual de CCTs e diários oficiais. Comunicação fragmentada com filiados sobre mudanças.",
                impact: "Passivo trabalhista oculto nas empresas. Insegurança jurídica. Baixa percepção de valor do sindicato.",
                data: ["12 CCTs monitoradas manualmente", "Média de 15 dias para comunicar mudanças", "89% dos filiados desconhecem atualizações"],
                solution: "Monitoramento automático com IA. Alertas personalizados por empresa. Base de conhecimento sempre atualizada.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="bg-white rounded-xl p-8 shadow-lg border border-gray-100"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span
                    className="text-5xl font-bold text-[#00E5FF]/20"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {item.num}
                  </span>
                  <item.icon className="w-8 h-8 text-[#00B8D4]" />
                </div>
                <h4
                  className="text-xl font-bold text-[#0B1120] mb-4"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {item.title}
                </h4>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Problema
                    </p>
                    <p className="text-gray-600 text-sm">{item.problem}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs uppercase tracking-wider text-red-500 mb-2 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> Impacto
                    </p>
                    <p className="text-gray-600 text-sm">{item.impact}</p>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">Dados Atuais</p>
                    <ul className="space-y-1">
                      {item.data.map((d, j) => (
                        <li key={j} className="text-xs text-gray-500 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#00B8D4] mb-2 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Solução Quantrex
                    </p>
                    <p className="text-gray-700 text-sm font-medium">{item.solution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: SOLUÇÃO ========== */}
      <VisualSection
        id="solucao"
        image="/images/slide_04_solution_generated.webp"
        chapter="Capítulo III"
        title="A Solução"
        highlight="Quantrex"
        subtitle="Uma plataforma integrada que transforma a gestão sindical através de automação inteligente, dados unificados e inteligência artificial de última geração."
      />

      {/* ========== CONTENT: MÓDULOS DA SOLUÇÃO ========== */}
      <ContentSection>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto text-center mb-16">
            <h3
              className="text-3xl md:text-4xl font-bold mb-6"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Automação <span className="text-[#00E5FF]">End-to-End</span>
            </h3>
            <p className="text-xl text-gray-400 leading-relaxed">
              Cada módulo foi projetado para eliminar fricção, automatizar decisões
              e gerar valor mensurável desde o primeiro dia de operação.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          >
            <FeatureCard
              icon={Zap}
              title="Automação Financeira"
              description="Sistema completo de billing recorrente com geração automática de cobranças, conciliação bancária em tempo real e régua de cobrança inteligente."
              tag="Faturamento & Cobrança"
              accent="cyan"
              details={[
                "Geração automática de boletos e PIX",
                "Débito automático em conta",
                "Conciliação bancária diária",
                "Régua de cobrança personalizada",
                "Relatórios de inadimplência",
              ]}
            />
            <FeatureCard
              icon={Database}
              title="Data Lake Unificado"
              description="Consolidação de todas as fontes de dados em uma única plataforma com integração nativa com ANATEL, Receita Federal e sistemas legados."
              tag="Gestão de Dados"
              accent="gold"
              details={[
                "Integração com 15+ fontes de dados",
                "Atualização automática diária",
                "Deduplicação inteligente",
                "Histórico completo de alterações",
                "APIs para sistemas externos",
              ]}
            />
            <FeatureCard
              icon={Shield}
              title="Compliance Automatizado"
              description="Monitoramento contínuo de licenças, vencimentos e CCTs com alertas automáticos e gestão de renovações assistida."
              tag="Conformidade"
              accent="cyan"
              details={[
                "Alertas de vencimento automáticos",
                "Monitoramento de diários oficiais",
                "Gestão de documentos digitais",
                "Auditoria de conformidade",
                "Relatórios regulatórios",
              ]}
            />
            <FeatureCard
              icon={Users}
              title="Portal do Associado"
              description="Interface self-service completa para filiados com acesso a documentos, boletos, histórico e solicitações 24/7."
              tag="Experiência Digital"
              accent="gold"
              details={[
                "Login seguro com 2FA",
                "Visualização de boletos e pagamentos",
                "Download de documentos",
                "Abertura de chamados",
                "Atualização cadastral",
              ]}
            />
            <FeatureCard
              icon={LineChart}
              title="Business Intelligence"
              description="Dashboards executivos em tempo real com análise de tendências, previsões e relatórios automatizados para tomada de decisão."
              tag="Analytics"
              accent="cyan"
              details={[
                "Dashboards customizáveis",
                "KPIs em tempo real",
                "Análise de tendências",
                "Previsão de receita",
                "Exportação para Excel/PDF",
              ]}
            />
            <FeatureCard
              icon={Target}
              title="CRM Integrado"
              description="Gestão completa do relacionamento com filiados incluindo histórico de interações, preferências e campanhas segmentadas."
              tag="Relacionamento"
              accent="gold"
              details={[
                "Visão 360° do filiado",
                "Histórico de interações",
                "Segmentação avançada",
                "Campanhas automatizadas",
                "NPS e satisfação",
              ]}
            />
          </motion.div>

          <motion.div variants={fadeInUp} className="glass-card rounded-xl p-8 border border-[#D4AF37]/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <h4
                  className="text-xl font-bold mb-2"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  Proposta de Valor Central
                </h4>
                <p className="text-gray-300 text-lg leading-relaxed italic">
                  "Não vendemos apenas software. Entregamos uma infraestrutura de eficiência
                  que justifica a contribuição sindical através de economia real, serviços
                  tangíveis e proteção regulatória para cada empresa filiada. O ROI é
                  mensurável desde o primeiro mês."
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: ARQUITETURA ========== */}
      <VisualSection
        id="arquitetura"
        image="/images/slide_05_architecture_generated.webp"
        chapter="Capítulo IV"
        title="Arquitetura de"
        highlight="Dados"
        subtitle="Um ecossistema tecnológico robusto que conecta fontes dispersas em uma única fonte de verdade, processando milhões de registros com precisão e velocidade."
      />

      {/* ========== CONTENT: ARQUITETURA TÉCNICA ========== */}
      <ContentSection dark={false}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto text-center mb-16">
            <h3
              className="text-3xl md:text-4xl font-bold mb-6 text-[#0B1120]"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Ecossistema <span className="text-[#00B8D4]">Unificado</span>
            </h3>
            <p className="text-xl text-gray-600 leading-relaxed">
              Arquitetura moderna baseada em microserviços, projetada para escalar
              e evoluir conforme as necessidades do negócio.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                num: "1",
                icon: Search,
                title: "Coleta & Ingestão",
                desc: "Captura automática de dados públicos (ANATEL, Receita Federal, Diários Oficiais) e privados (sistemas legados, planilhas, APIs de parceiros).",
                tag: "Web Scraping & APIs",
                features: ["Crawlers inteligentes", "APIs RESTful", "Importação em lote", "Validação em tempo real"],
              },
              {
                num: "2",
                icon: Cog,
                title: "Processamento",
                desc: "Pipeline de dados com normalização, limpeza, validação e enriquecimento. Identificação automática de duplicatas e inconsistências.",
                tag: "Data Pipeline",
                features: ["ETL automatizado", "Deduplicação ML", "Validação de CNPJ", "Geocodificação"],
              },
              {
                num: "3",
                icon: Brain,
                title: "Inteligência",
                desc: "Camada de analytics com insights acionáveis, alertas proativos, oportunidades identificadas e análise de risco em tempo real.",
                tag: "AI Analytics",
                features: ["Modelos preditivos", "Scoring de risco", "Recomendações", "Anomaly detection"],
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="bg-white rounded-xl p-8 shadow-lg border border-gray-100"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full border-2 border-[#00B8D4] flex items-center justify-center">
                    <span className="text-[#00B8D4] font-bold text-xl">{item.num}</span>
                  </div>
                  <item.icon className="w-6 h-6 text-[#00B8D4]" />
                </div>
                <h4
                  className="text-xl font-bold text-[#0B1120] mb-3"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {item.title}
                </h4>
                <p className="text-gray-600 mb-4">{item.desc}</p>
                <span className="inline-block text-xs text-[#00B8D4] border border-[#00B8D4]/30 px-3 py-1 rounded mb-4">
                  {item.tag}
                </span>
                <ul className="space-y-2">
                  {item.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-500">
                      <CheckCircle className="w-4 h-4 text-[#00B8D4]" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeInUp} className="bg-[#0B1120] rounded-xl p-8 text-white">
            <h4
              className="text-xl font-bold mb-6 text-center"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Infraestrutura & Segurança
            </h4>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <Server className="w-10 h-10 text-[#00E5FF] mx-auto mb-3" />
                <h5 className="font-bold mb-1">Cloud Native</h5>
                <p className="text-xs text-gray-400">AWS/Azure com 99.9% uptime SLA</p>
              </div>
              <div>
                <Lock className="w-10 h-10 text-[#00E5FF] mx-auto mb-3" />
                <h5 className="font-bold mb-1">LGPD Compliant</h5>
                <p className="text-xs text-gray-400">Criptografia end-to-end AES-256</p>
              </div>
              <div>
                <RefreshCw className="w-10 h-10 text-[#00E5FF] mx-auto mb-3" />
                <h5 className="font-bold mb-1">Backup Contínuo</h5>
                <p className="text-xs text-gray-400">Recuperação em menos de 1 hora</p>
              </div>
              <div>
                <Globe className="w-10 h-10 text-[#00E5FF] mx-auto mb-3" />
                <h5 className="font-bold mb-1">APIs Abertas</h5>
                <p className="text-xs text-gray-400">Integração com qualquer sistema</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: IA LEVEL 1 ========== */}
      <VisualSection
        id="ia"
        image="/images/slide_06_level1_generated.webp"
        chapter="Capítulo V"
        title="Inteligência"
        highlight="Artificial"
        subtitle="Agentes cognitivos especializados que automatizam tarefas complexas, tomam decisões baseadas em dados e interagem em linguagem natural com precisão sobre-humana."
      />

      {/* ========== CONTENT: AGENTES DE IA ========== */}
      <ContentSection>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto text-center mb-16">
            <h3
              className="text-3xl md:text-4xl font-bold mb-6"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Agentes <span className="text-[#00E5FF]">Especializados</span>
            </h3>
            <p className="text-xl text-gray-400 leading-relaxed">
              Cada agente é treinado para uma função específica, operando 24/7 com
              consistência e precisão impossíveis de alcançar manualmente.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8 mb-12"
          >
            {[
              {
                icon: MessageCircle,
                title: "Agente de Atendimento",
                desc: "Chatbot avançado com compreensão de contexto e histórico do filiado. Resolve 80% das solicitações sem intervenção humana. Escalação inteligente para casos complexos.",
                tag: "NLP & Conversational AI",
                metrics: [
                  { label: "Redução de tickets", value: "80%" },
                  { label: "Tempo de resposta", value: "< 30s" },
                  { label: "Satisfação", value: "95%" },
                ],
                capabilities: ["Consulta de boletos e pagamentos", "Atualização cadastral", "Dúvidas sobre CCTs", "Agendamento de atendimento", "Segunda via de documentos"],
              },
              {
                icon: FileText,
                title: "Agente Regulatório",
                desc: "Monitoramento automático de diários oficiais, publicações ANATEL e alterações em CCTs. Extração inteligente de informações relevantes com alertas personalizados.",
                tag: "Document Intelligence",
                metrics: [
                  { label: "Cobertura", value: "100%" },
                  { label: "Latência", value: "Real-time" },
                  { label: "Precisão", value: "99.5%" },
                ],
                capabilities: ["Monitoramento de DOU", "Análise de CCTs", "Alertas de vencimento", "Extração de dados", "Resumos executivos"],
              },
              {
                icon: Database,
                title: "Agente de Enriquecimento",
                desc: "Cruzamento automático de bases públicas e privadas para manter cadastros atualizados. Identificação proativa de novas empresas potenciais no setor.",
                tag: "Data Mining",
                metrics: [
                  { label: "CNPJs mapeados", value: "2M+" },
                  { label: "Atualização", value: "Diária" },
                  { label: "Precisão", value: "99%" },
                ],
                capabilities: ["Validação de CNPJ", "Atualização de endereços", "Identificação de sócios", "Score de atividade", "Detecção de fechamento"],
              },
              {
                icon: TrendingUp,
                title: "Agente Preditivo",
                desc: "Modelos de machine learning que identificam padrões comportamentais que precedem desfiliação. Ações preventivas automatizadas para retenção.",
                tag: "Predictive Analytics",
                metrics: [
                  { label: "Redução de churn", value: "30%" },
                  { label: "Antecedência", value: "6 meses" },
                  { label: "ROI", value: "5x" },
                ],
                capabilities: ["Score de risco", "Alertas de churn", "Recomendações de ação", "Análise de comportamento", "Segmentação dinâmica"],
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="glass-card rounded-xl p-8 border border-white/5"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-[#00E5FF]/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-7 h-7 text-[#00E5FF]" />
                  </div>
                  <div>
                    <h4
                      className="text-xl font-bold mb-1"
                      style={{ fontFamily: "Space Grotesk, sans-serif" }}
                    >
                      {item.title}
                    </h4>
                    <span className="text-xs text-[#00E5FF] border border-[#00E5FF]/30 px-2 py-0.5 rounded">
                      {item.tag}
                    </span>
                  </div>
                </div>
                
                <p className="text-gray-400 mb-6 leading-relaxed">{item.desc}</p>
                
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {item.metrics.map((m, j) => (
                    <div key={j} className="text-center">
                      <p className="text-2xl font-bold text-[#00E5FF]">{m.value}</p>
                      <p className="text-xs text-gray-500">{m.label}</p>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-white/5 pt-4">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Capacidades</p>
                  <div className="flex flex-wrap gap-2">
                    {item.capabilities.map((c, j) => (
                      <span key={j} className="text-xs bg-white/5 text-gray-300 px-2 py-1 rounded">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: IA LEVEL 2 ========== */}
      <VisualSection
        image="/images/slide_07_level2_generated.webp"
        chapter="Tecnologia Avançada"
        title="Machine Learning"
        highlight="em Produção"
        subtitle="Modelos treinados com dados reais do setor, otimizados para precisão e velocidade, rodando em infraestrutura de alta disponibilidade."
      />

      {/* ========== VISUAL: ROADMAP ========== */}
      <VisualSection
        id="roadmap"
        image="/images/slide_10_roadmap_generated.webp"
        chapter="Capítulo VI"
        title="Roadmap de"
        highlight="Implementação"
        subtitle="Abordagem estruturada em fases para garantir adoção gradual, minimizar riscos e maximizar resultados em cada etapa do projeto."
      />

      {/* ========== CONTENT: TIMELINE ========== */}
      <ContentSection>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto text-center mb-16">
            <h3
              className="text-3xl md:text-4xl font-bold mb-6"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Cronograma de <span className="text-[#00E5FF]">Execução</span>
            </h3>
            <p className="text-xl text-gray-400 leading-relaxed">
              Metodologia ágil com entregas incrementais, permitindo validação
              contínua e ajustes baseados em feedback real.
            </p>
          </motion.div>

          <motion.div variants={staggerContainer} className="max-w-3xl mx-auto">
            <TimelineItem
              phase="01"
              title="Discovery & Setup"
              duration="Mês 1-2"
              description="Imersão completa no negócio com mapeamento de processos atuais, identificação de quick wins e configuração da infraestrutura base. Integração com sistemas legados e migração segura de dados históricos."
              deliverables={[
                "Diagnóstico completo",
                "Arquitetura definida",
                "Ambiente cloud configurado",
                "Dados migrados e validados",
                "Equipe treinada",
              ]}
            />
            <TimelineItem
              phase="02"
              title="Automação Core"
              duration="Mês 3-4"
              description="Implementação do módulo financeiro com billing recorrente, portal do associado com funcionalidades essenciais e dashboards executivos para acompanhamento em tempo real. Primeiros resultados tangíveis."
              deliverables={[
                "Billing recorrente ativo",
                "Portal do associado online",
                "Dashboards executivos",
                "Régua de cobrança",
                "Relatórios automatizados",
              ]}
            />
            <TimelineItem
              phase="03"
              title="Inteligência & Compliance"
              duration="Mês 5-6"
              description="Ativação dos agentes de IA para atendimento automatizado e análise regulatória. Monitoramento automático de licenças ANATEL e CCTs com alertas personalizados por empresa."
              deliverables={[
                "Chatbot em produção",
                "Monitoramento ANATEL",
                "Alertas automáticos",
                "Análise de CCTs",
                "Relatórios de IA",
              ]}
            />
            <TimelineItem
              phase="04"
              title="Expansão & Otimização"
              duration="Mês 7+"
              description="Refinamento contínuo baseado em dados de uso, expansão de funcionalidades avançadas e campanhas de aquisição de novos filiados utilizando a base enriquecida e insights de IA."
              deliverables={[
                "Modelos preditivos ativos",
                "Campanhas de aquisição",
                "Expansão da base",
                "ROI comprovado",
                "Roadmap v2",
              ]}
              isLast
            />
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: ROI ========== */}
      <VisualSection
        id="roi"
        image="/images/slide_09_roi_generated.webp"
        chapter="Capítulo VII"
        title="Projeção de"
        highlight="ROI"
        subtitle="Projeções conservadoras baseadas em benchmarks do setor e resultados comprovados em implementações similares. O retorno é mensurável e garantido."
      />

      {/* ========== CONTENT: ROI DETALHADO ========== */}
      <ContentSection dark={false}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto text-center mb-16">
            <h3
              className="text-3xl md:text-4xl font-bold mb-6 text-[#0B1120]"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Retorno sobre <span className="text-[#00B8D4]">Investimento</span>
            </h3>
            <p className="text-xl text-gray-600 leading-relaxed">
              Números baseados em cenário conservador. O potencial real pode ser
              significativamente maior com execução otimizada.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                value: "+40%",
                label: "Recuperação de Receita",
                desc: "Redução de inadimplência através de automação de cobrança, régua inteligente e facilitação de pagamento com PIX e débito automático.",
                details: ["De 40% para 24% de inadimplência", "R$ 1.9M recuperados/ano", "Payback em 4 meses"],
                color: "cyan",
              },
              {
                value: "-65%",
                label: "Custo Operacional",
                desc: "Automação de processos manuais, atendimento via IA e eliminação de retrabalho reduzem drasticamente os custos fixos.",
                details: ["3.200 horas/ano economizadas", "Equipe focada em valor", "Zero papel e impressão"],
                color: "gold",
              },
              {
                value: "12x",
                label: "ROI Estimado (Ano 1)",
                desc: "Retorno sobre investimento considerando ganhos de receita, redução de custos e valor intangível de modernização.",
                details: ["Break-even em 90 dias", "Valor presente líquido positivo", "Escalável sem custo adicional"],
                color: "cyan",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="bg-white rounded-xl p-8 shadow-lg border border-gray-100"
              >
                <p
                  className={`text-5xl md:text-6xl font-bold mb-4 ${item.color === "cyan" ? "text-[#00B8D4]" : "text-[#D4AF37]"}`}
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {item.value}
                </p>
                <p className="text-lg font-bold text-[#0B1120] mb-3">{item.label}</p>
                <p className="text-sm text-gray-500 mb-4">{item.desc}</p>
                <ul className="space-y-2">
                  {item.details.map((d, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className={`w-4 h-4 ${item.color === "cyan" ? "text-[#00B8D4]" : "text-[#D4AF37]"}`} />
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeInUp} className="bg-[#0B1120] rounded-xl p-8 text-white">
            <h4
              className="text-xl font-bold mb-6 text-center"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Benefícios Adicionais Não Quantificados
            </h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Clock, text: "Economia de 200+ horas/mês em processos manuais repetitivos" },
                { icon: Users, text: "Capacidade de gestão 10x maior sem aumentar equipe fixa" },
                { icon: Award, text: "Melhoria significativa na percepção de valor pelos filiados" },
                { icon: TrendingUp, text: "Base sólida para crescimento sustentável de longo prazo" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <item.icon className="w-6 h-6 text-[#00E5FF] shrink-0 mt-1" />
                  <p className="text-sm text-gray-300">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== VISUAL: PRÓXIMOS PASSOS ========== */}
      <VisualSection
        id="contato"
        image="/images/slide_08_level3_generated.webp"
        chapter="Conclusão"
        title="Próximos"
        highlight="Passos"
        subtitle="A Quantrex está pronta para iniciar o piloto de automação e demonstrar resultados reais em 90 dias. Vamos transformar o setor juntos?"
      />

      {/* ========== CONTENT: CONTATO ========== */}
      <ContentSection dark={false}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto text-center mb-16">
            <h3
              className="text-3xl md:text-4xl font-bold mb-6 text-[#0B1120]"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Vamos <span className="text-[#00B8D4]">Conversar?</span>
            </h3>
            <p className="text-xl text-gray-600 leading-relaxed">
              Agende uma reunião para discutirmos como a Quantrex pode transformar
              a gestão do SINDER e gerar resultados mensuráveis em tempo recorde.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            <motion.div variants={fadeInUp} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center">
                  <Building className="w-6 h-6 text-[#00B8D4]" />
                </div>
                <div>
                  <h4
                    className="text-xl font-bold text-[#0B1120]"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    Quantrex LLC
                  </h4>
                  <p className="text-sm text-gray-500">Florida, USA</p>
                </div>
              </div>
              <div className="space-y-4">
                <a href="mailto:quantrexllc@gmail.com" className="flex items-center gap-3 text-gray-600 hover:text-[#00B8D4] transition">
                  <Mail className="w-5 h-5 text-gray-400" />
                  quantrexllc@gmail.com
                </a>
                <a href="mailto:guilherme.villares@gmail.com" className="flex items-center gap-3 text-gray-600 hover:text-[#00B8D4] transition">
                  <Mail className="w-5 h-5 text-gray-400" />
                  guilherme.villares@gmail.com
                </a>
                <a href="mailto:guilherme@villares.co.uk" className="flex items-center gap-3 text-gray-600 hover:text-[#00B8D4] transition">
                  <Mail className="w-5 h-5 text-gray-400" />
                  guilherme@villares.co.uk
                </a>
                <a href="tel:+12396342002" className="flex items-center gap-3 text-gray-600 hover:text-[#00B8D4] transition">
                  <Phone className="w-5 h-5 text-gray-400" />
                  +1 (239) 634-2002
                </a>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <h4
                    className="text-xl font-bold text-[#0B1120]"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    SINDER
                  </h4>
                  <p className="text-sm text-gray-500">Brasil</p>
                </div>
              </div>
              <div className="space-y-4">
                <a href="mailto:sinder@sinder.org.br" className="flex items-center gap-3 text-gray-600 hover:text-[#D4AF37] transition">
                  <Mail className="w-5 h-5 text-gray-400" />
                  sinder@sinder.org.br
                </a>
              </div>
              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500 mb-2">Próximo passo sugerido:</p>
                <p className="text-sm text-gray-700 font-medium">
                  Reunião de alinhamento de 30 minutos para apresentação detalhada
                  e definição de escopo do piloto.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div variants={fadeInUp} className="text-center">
            <a
              href="https://wa.me/12396342002?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20reuni%C3%A3o%20sobre%20a%20proposta%20Quantrex%20%2B%20SINDER."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#25D366]/90 transition shadow-lg"
            >
              <MessageCircle className="w-6 h-6" />
              Agendar Reunião via WhatsApp
            </a>
            <p className="text-sm text-gray-500 mt-4">
              Resposta garantida em até 24 horas úteis
            </p>
          </motion.div>
        </motion.div>
      </ContentSection>

      {/* ========== FOOTER ========== */}
      <footer className="bg-[#0B1120] border-t border-white/5 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img src="/images/quantrex-logo-new.png" alt="Quantrex" className="h-10" />
              <div className="h-8 w-px bg-white/10" />
              <p className="text-sm text-gray-500">
                Transformação Digital para o Setor de Radiocomunicação
              </p>
            </div>
            <p className="text-sm text-gray-500">
              © 2026 Quantrex LLC. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
