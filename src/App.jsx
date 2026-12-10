import React from "react";
import { motion } from "framer-motion";
import logoReobote from "./assets/logos/logo_horizontal_original.png";
import dashboardMain from "./assets/images/mock_sales_intelligence.webp";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Database,
  LineChart,
  Mail,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Workflow,
} from "lucide-react";

const WHATSAPP_NUMBER = "5511941166964";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá, quero falar com a Reobote sobre integração, dashboard ou tecnologia para operação."
)}`;
const EMAIL = "comercial@reobote.dev.br";

const metrics = [
  ["R$ 1,28M", "Venda líquida"],
  ["62,7%", "Margem estimada"],
  ["8.942", "Pedidos integrados"],
  ["74 dias", "Cobertura estoque"],
];

const specialties = [
  {
    icon: Workflow,
    title: "Integração ERP",
    text: "Sincronização entre ERP, estoque, pedidos, clientes e faturamento.",
  },
  {
    icon: ShoppingBag,
    title: "Shopify Enterprise",
    text: "Arquitetura, implantação e operação para marcas em crescimento.",
  },
  {
    icon: BarChart3,
    title: "Dashboards Gerenciais",
    text: "KPIs executivos, vendas, margem, estoque, logística e performance.",
  },
  {
    icon: Boxes,
    title: "Automação Operacional",
    text: "Padronização de processos e redução de retrabalho entre sistemas.",
  },
];

const solutions = [
  {
    title: "Millennium + Shopify",
    text: "Integração robusta entre ERP Millennium e Shopify para pedidos, produtos, clientes, estoque e faturamento.",
  },
  {
    title: "Dashboard Reobote",
    text: "BI operacional conectado ao Millennium para transformar dados em decisão executiva.",
  },
  {
    title: "Consultoria Operacional",
    text: "Diagnóstico, estruturação e otimização de fluxos para varejo, atacado, showroom e omnichannel.",
  },
  {
    title: "Soluções Customizadas",
    text: "Middlewares, APIs, sincronizadores, automações e painéis administrativos sob medida.",
  },
];

const architecture = [
  "ERP Millennium",
  "Shopify",
  "Middleware Reobote",
  "Dashboards",
  "Operação",
  "Dados em tempo real",
];

function Button({ children, href, variant = "primary", className = "" }) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-violet-300/40";
  const style =
    variant === "primary"
      ? "bg-violet-400 text-slate-950 hover:bg-violet-300 shadow-lg shadow-violet-500/20"
      : "border border-white/15 bg-white/[0.03] text-white hover:bg-white/10";

  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer" : undefined}
      className={`${base} ${style} ${className}`}
    >
      {children}
    </a>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-violet-200/90">
      <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
      {children}
    </div>
  );
}

function Glow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[38%] top-[-180px] h-[560px] w-[820px] rounded-full bg-violet-500/25 blur-[130px]" />
      <div className="absolute right-[-220px] top-[380px] h-[460px] w-[560px] rounded-full bg-blue-700/20 blur-[140px]" />
    </div>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#05070b] text-white antialiased">
      <section id="topo" className="relative border-b border-white/10">
        <Glow />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center gap-16 px-6 py-6 lg:px-8">
          <a href="#topo" className="flex items-center" aria-label="Reobote">
            <img
              src={logoReobote}
              alt="Reobote"
              className="h-20 w-auto object-contain brightness-0 invert"
            />
          </a>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#solucoes" className="transition hover:text-white">Soluções</a>
            <a href="#dashboard" className="transition hover:text-white">Dashboard</a>
            <a href="#arquitetura" className="transition hover:text-white">Arquitetura</a>
            <a href="#contato" className="transition hover:text-white">Contato</a>
          </nav>

          <Button href={WHATSAPP_URL} className="ml-auto hidden sm:inline-flex">
            Agendar diagnóstico
          </Button>
        </header>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-14 px-6 pb-24 pt-14 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:pb-32 lg:pt-20">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <SectionLabel>ERP Millennium · Shopify · BI Operacional</SectionLabel>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.94] tracking-[-0.06em] md:text-7xl lg:text-8xl">
              Integração, dados e operação em tempo real para varejo sério.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              A Reobote conecta ERP, e-commerce e operação em uma estrutura única para reduzir falhas, aumentar controle e acelerar escala.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href={WHATSAPP_URL}>
                Falar no WhatsApp
                <MessageCircle className="ml-2 h-4 w-4" />
              </Button>
              <Button href={`mailto:${EMAIL}`} variant="secondary">
                Enviar e-mail
                <Mail className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="mt-12 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
              {metrics.map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur">
                  <div className="text-xl font-semibold tracking-tight">{value}</div>
                  <div className="mt-1 text-xs text-slate-400">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-violet-400/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-4 shadow-2xl shadow-violet-950/40 backdrop-blur-xl">
              <img
                src={dashboardMain}
                alt="Dashboard Reobote com dados demonstrativos de vendas por hora"
                className="w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="solucoes" className="border-b border-white/10 py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <SectionLabel>Especialidades</SectionLabel>
            <h2 className="text-4xl font-semibold leading-[0.98] tracking-[-0.05em] md:text-6xl">
              A Reobote entrega operação funcionando.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Integrações frágeis custam venda, margem e tempo. Nosso foco é estruturar operações críticas com domínio técnico e visão operacional.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {specialties.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 transition hover:border-violet-300/30">
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-300/10 text-violet-200">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="dashboard" className="border-b border-white/10 py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <div>
            <SectionLabel>Dashboard Reobote</SectionLabel>
            <h2 className="text-4xl font-semibold leading-[0.98] tracking-[-0.05em] md:text-6xl">
              Visibilidade operacional para tomada de decisão em tempo real.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              O Dashboard Reobote transforma dados do Millennium em indicadores executivos e operacionais para vendas, estoque, margem, logística e performance comercial.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Estoque e cobertura", "Vendas por hora", "Metas e performance", "CRM e clientes"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5 text-slate-300">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-4 shadow-2xl shadow-violet-950/20">
            <img
              src={dashboardMain}
              alt="Dashboard de inteligência de vendas por hora"
              className="w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <SectionLabel>Soluções</SectionLabel>
              <h2 className="max-w-4xl text-4xl font-semibold leading-[0.98] tracking-[-0.05em] md:text-6xl">
                Estrutura operacional conectada de ponta a ponta.
              </h2>
            </div>
            <p className="max-w-md text-lg leading-8 text-slate-400">
              Cada entrega é desenhada para aumentar controle operacional, reduzir falhas e dar escala ao negócio.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {solutions.map((item) => (
              <div key={item.title} className="group rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 transition hover:border-violet-300/30">
                <div className="mb-8 flex items-start justify-between gap-6">
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <ArrowRight className="h-5 w-5 text-violet-200 transition group-hover:translate-x-1" />
                </div>
                <p className="leading-7 text-slate-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="arquitetura" className="border-b border-white/10 py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-8">
          <div>
            <SectionLabel>Arquitetura</SectionLabel>
            <h2 className="text-4xl font-semibold leading-[0.98] tracking-[-0.05em] md:text-6xl">
              Operação integrada sem gambiarra operacional.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Estruturas desenhadas para suportar crescimento, governança operacional e continuidade da operação.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {architecture.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/70 px-5 py-5 text-center text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                [Database, "Infraestrutura"],
                [ShieldCheck, "Segurança"],
                [LineChart, "Monitoramento"],
              ].map(([Icon, title]) => (
                <div key={title} className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
                  <Icon className="mb-5 h-5 w-5 text-violet-200" />
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">Base operacional para escala e continuidade.</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer id="contato" className="px-6 py-20 text-center lg:px-8">
        <h2 className="mx-auto max-w-5xl text-4xl font-semibold leading-[0.98] tracking-[-0.05em] md:text-6xl">
          Tecnologia operacional para empresas que precisam escalar.
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
          ERP, integração, dashboards e operação conectados em uma única estrutura.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Button href={WHATSAPP_URL}>
            Falar no WhatsApp
            <MessageCircle className="ml-2 h-4 w-4" />
          </Button>
          <Button href={`mailto:${EMAIL}`} variant="secondary">
            {EMAIL}
            <Mail className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="mt-14 flex flex-col items-center justify-center gap-4 text-sm text-slate-500 sm:flex-row">
          <img src={logoReobote} alt="Reobote" className="h-8 w-auto object-contain brightness-0 invert opacity-70" />
          <span>© {new Date().getFullYear()} Reobote. Integração, dados e operação.</span>
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-2 text-xs text-slate-500 sm:flex-row sm:gap-6">
          <span>REOBOTE SISTEMAS E INTEGRACAO LTDA · CNPJ 58.312.210/0001-03</span>
          <a href="/termos" className="hover:text-slate-300">Termos de Uso</a>
          <a href="/privacidade" className="hover:text-slate-300">Política de Privacidade</a>
        </div>
      </footer>
    </main>
  );
}
