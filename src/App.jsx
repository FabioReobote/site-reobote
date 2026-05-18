import React, { useState } from "react";
import { motion } from "framer-motion";
import logoReobote from "./assets/logos/logo_horizontal_original.png";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Cpu,
  Database,
  Gauge,
  Layers3,
  LineChart,
  Lock,
  Mail,
  MessageCircle,
  PlugZap,
  Server,
  ShieldCheck,
  ShoppingBag,
  Workflow,
  Zap,
} from "lucide-react";

const WHATSAPP_NUMBER = "5511941166964";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá, quero falar com a Reobote sobre integração, dashboard ou tecnologia para operação."
)}`;
const EMAIL = "comercial@reobote.dev.br";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const clients = [
  "Adriana Degreas",
  "Haoma",
  "Soleah",
  "Viviane Furrier",
  "Iron Studios",
  "NIINI",
  "OPAQUE",
  "Clube GL",
];

const expertise = [
  {
    icon: PlugZap,
    title: "Integração ERP",
    text: "Conectamos Millennium, e-commerce, pedidos, estoque, clientes e faturamento com consistência operacional.",
  },
  {
    icon: ShoppingBag,
    title: "Shopify Enterprise",
    text: "Implantação, arquitetura, operação e integrações para marcas que precisam escalar com segurança.",
  },
  {
    icon: BarChart3,
    title: "Dashboards Gerenciais",
    text: "Indicadores em tempo real para vendas, margem, estoque, logística, clientes, vendedores e produtos.",
  },
  {
    icon: Workflow,
    title: "Automação Operacional",
    text: "Redução de retrabalho, padronização de processos e orquestração entre sistemas críticos.",
  },
];

const services = [
  {
    title: "Millennium + Shopify",
    description:
      "Integração robusta entre ERP Millennium e Shopify para sincronizar produtos, estoque, pedidos, clientes, preços, faturamento e tracking.",
    points: ["Pedidos e faturamento", "Estoque e produtos", "Clientes e preços", "Logs e rastreabilidade"],
  },
  {
    title: "Dashboard Reobote",
    description:
      "BI operacional e executivo conectado ao Millennium, com visão de vendas, margem, CMV, curva ABC, estoque, vendedores e logística.",
    points: ["KPIs executivos", "Curva ABC", "Cobertura de estoque", "Performance por filial"],
  },
  {
    title: "Consultoria Operacional",
    description:
      "Diagnóstico e estruturação de processos para varejo, atacado, showroom, omnichannel, PDV, TEF, fiscal e logística.",
    points: ["Fluxos omnichannel", "PDV e TEF", "Processos fiscais", "Operação de loja e CD"],
  },
  {
    title: "Soluções Customizadas",
    description:
      "APIs, middlewares, sincronizadores, painéis administrativos e automações sob medida para operações que não cabem em soluções prontas.",
    points: ["FastAPI e React", "Azure e SQL Server", "Firebird e APIs REST", "Monitoramento"],
  },
];

const problems = [
  "Estoque divergente entre ERP e e-commerce",
  "Pedido parado por falha de integração",
  "Operação sem visibilidade em tempo real",
  "Retrabalho manual entre sistemas",
  "Relatórios lentos ou inconsistentes",
  "Dificuldade para medir margem e CMV",
  "Baixa governança sobre dados operacionais",
  "Processos omnichannel frágeis",
];

const stack = [
  "ERP Millennium",
  "Shopify API",
  "VTEX",
  "FastAPI",
  "React",
  "Azure",
  "SQL Server",
  "Firebird",
  "Power BI",
  "APIs REST",
];

const metrics = [
  { label: "Venda líquida", value: "R$ 1,28M", delta: "+18,4%" },
  { label: "Margem estimada", value: "62,7%", delta: "+4,1%" },
  { label: "Pedidos integrados", value: "8.942", delta: "99,8%" },
  { label: "Cobertura estoque", value: "74 dias", delta: "saudável" },
];

function Button({ children, variant = "primary", className = "", href, type = "button", onClick }) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-violet-300/40";
  const styles =
    variant === "primary"
      ? "bg-violet-400 text-slate-950 hover:bg-violet-300 shadow-lg shadow-violet-500/20"
      : "border border-white/15 bg-white/[0.03] text-white hover:bg-white/10";

  const classes = `${base} ${styles} ${className}`;

  if (href) {
    return (
      <a className={classes} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

function Card({ children, className = "" }) {
  return <div className={`rounded-[2rem] border border-white/10 bg-white/[0.03] ${className}`}>{children}</div>;
}

function Glow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-[-120px] h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-violet-500/25 blur-[120px]" />
      <div className="absolute right-[-180px] top-[380px] h-[360px] w-[520px] rounded-full bg-blue-700/20 blur-[130px]" />
      <div className="absolute bottom-[600px] left-[-220px] h-[420px] w-[520px] rounded-full bg-violet-400/10 blur-[150px]" />
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-violet-200/90">
      <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
      {children}
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    nome: "",
    empresa: "",
    email: "",
    mensagem: "",
  });

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject = "Contato pelo site da Reobote";
    const body = [
      `Nome: ${form.nome}`,
      `Empresa: ${form.empresa || "Não informado"}`,
      `E-mail: ${form.email}`,
      "",
      "Mensagem:",
      form.mensagem,
    ].join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-violet-950/20 backdrop-blur">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-400">Nome</label>
          <input
            required
            name="nome"
            value={form.nome}
            onChange={updateField}
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-300/50"
            placeholder="Seu nome"
          />
        </div>
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-400">Empresa</label>
          <input
            name="empresa"
            value={form.empresa}
            onChange={updateField}
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-300/50"
            placeholder="Nome da empresa"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-400">E-mail</label>
        <input
          required
          type="email"
          name="email"
          value={form.email}
          onChange={updateField}
          className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-300/50"
          placeholder="voce@empresa.com.br"
        />
      </div>

      <div className="mt-4">
        <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-400">Mensagem</label>
        <textarea
          required
          name="mensagem"
          value={form.mensagem}
          onChange={updateField}
          rows={5}
          className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-300/50"
          placeholder="Conte rapidamente o que você precisa integrar, medir ou automatizar."
        />
      </div>

      <Button type="submit" className="mt-5 w-full">
        Enviar por e-mail
        <Mail className="ml-2 h-4 w-4" />
      </Button>

      <p className="mt-4 text-center text-xs leading-6 text-slate-500">
        Este formulário abre seu cliente de e-mail com a mensagem pronta para envio. Para envio automático no site, o próximo passo é conectar Formspree, Resend ou uma API própria.
      </p>
    </form>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-[#05070b] text-white antialiased">
      <div className="relative overflow-hidden">
        <Glow />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
          <a href="#topo" className="flex items-center" aria-label="Reobote">
            <img src={logoReobote} alt="Reobote" className="h-25 w-auto object-contain brightness-0 invert" />
          </a>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#solucoes" className="transition hover:text-white">Soluções</a>
            <a href="#dashboards" className="transition hover:text-white">Dashboards</a>
            <a href="#tecnologia" className="transition hover:text-white">Tecnologia</a>
            <a href="#clientes" className="transition hover:text-white">Clientes</a>
            <a href="#contato" className="transition hover:text-white">Contato</a>
          </nav>

          <Button href={WHATSAPP_URL} className="hidden sm:inline-flex">
            Agendar diagnóstico
          </Button>
        </header>

        <section id="topo" className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:pb-32 lg:pt-24">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <SectionLabel>ERP Millennium · Shopify · BI Operacional</SectionLabel>
            </motion.div>

            <motion.h1 variants={fadeUp} className="max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-white md:text-7xl lg:text-8xl">
              Tecnologia para operações que não podem parar.
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              A Reobote conecta ERP, e-commerce, dados e processos para transformar tecnologia em eficiência operacional, controle e escala para varejo, moda, atacado e omnichannel.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href={WHATSAPP_URL}>
                Falar no WhatsApp
                <MessageCircle className="ml-2 h-4 w-4" />
              </Button>
              <Button href={`mailto:${EMAIL}`} variant="secondary">
                Enviar e-mail
                <Mail className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-12 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur">
                  <div className="text-xl font-semibold tracking-tight">{metric.value}</div>
                  <div className="mt-1 text-xs text-slate-400">{metric.label}</div>
                  <div className="mt-3 text-xs text-violet-200">{metric.delta}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-violet-400/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 shadow-2xl shadow-violet-950/40 backdrop-blur-xl">
              <div className="border-b border-white/10 px-6 py-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-white">Dashboard Operacional</div>
                    <div className="text-xs text-slate-400">Vendas · Margem · Estoque · Logística</div>
                  </div>
                  <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">Online</div>
                </div>
              </div>

              <div className="grid gap-4 p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                    <Gauge className="h-5 w-5 text-violet-200" />
                    <div className="mt-6 text-3xl font-semibold tracking-tight">99,8%</div>
                    <div className="mt-1 text-sm text-slate-400">Pedidos processados</div>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                    <LineChart className="h-5 w-5 text-violet-200" />
                    <div className="mt-6 text-3xl font-semibold tracking-tight">+23%</div>
                    <div className="mt-1 text-sm text-slate-400">Crescimento mensal</div>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">Performance por hora</div>
                      <div className="text-xs text-slate-400">Filial NIGT · Hoje</div>
                    </div>
                    <BarChart3 className="h-5 w-5 text-violet-200" />
                  </div>
                  <div className="space-y-3">
                    {[72, 46, 88, 62, 95, 54].map((width, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <span className="w-9 text-xs text-slate-400">{String(index + 10).padStart(2, "0")}h</span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-gradient-to-r from-violet-300 to-blue-400" style={{ width: `${width}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {[["Curva A", "71%"], ["CMV", "38%"], ["SLA", "96%"]].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
                      <div className="text-lg font-semibold">{value}</div>
                      <div className="mt-1 text-xs text-slate-400">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>

      <section id="solucoes" className="border-y border-white/10 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionLabel>Especialidades</SectionLabel>
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">A Reobote não entrega apenas tecnologia. Entrega operação funcionando.</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Integrações frágeis custam venda, margem e tempo. Nosso trabalho é conectar sistemas críticos com domínio técnico e visão de negócio.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {expertise.map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.title} className="p-6 transition hover:border-violet-300/30 hover:bg-white/[0.05]">
                    <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-300/10 text-violet-200">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 leading-7 text-slate-400">{item.text}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionLabel>Soluções</SectionLabel>
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Soluções para o ponto onde tecnologia, dados e operação se encontram.</h2>
            <p className="max-w-md text-slate-400">Cada entrega é desenhada para reduzir fricção operacional, aumentar controle e dar escala ao negócio.</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {services.map((service) => (
              <Card key={service.title} className="p-7 transition hover:border-violet-300/30">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
                  <ArrowRight className="h-5 w-5 text-violet-200" />
                </div>
                <p className="leading-7 text-slate-300">{service.description}</p>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {service.points.map((point) => (
                    <div key={point} className="flex items-center gap-3 text-sm text-slate-300">
                      <ShieldCheck className="h-4 w-4 text-violet-200" />
                      {point}
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950/50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
            <div>
              <SectionLabel>Problemas que resolvemos</SectionLabel>
              <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">O custo invisível da operação mal conectada é maior do que parece.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                Quando ERP, e-commerce, fiscal, estoque, logística e BI não conversam direito, o resultado é perda de venda, retrabalho e decisão no escuro.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {problems.map((problem) => (
                <div key={problem} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-slate-300">
                  <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-red-400/10 text-red-200">
                    <Zap className="h-4 w-4" />
                  </div>
                  {problem}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="dashboards" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionLabel>Dashboard Reobote</SectionLabel>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Dados operacionais em tempo real, sem depender de planilhas soltas.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                O Dashboard Reobote transforma dados do Millennium em indicadores executivos e operacionais: venda líquida, margem, CMV, estoque, curva ABC, ranking de produtos, clientes, vendedores, filiais e logística.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[[Boxes, "Estoque e cobertura"], [LineChart, "Vendas por hora"], [Gauge, "Metas e performance"], [Database, "CRM e clientes"]].map(([Icon, label]) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-slate-300">
                    <Icon className="h-5 w-5 text-violet-200" />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5">
              <div className="grid gap-4">
                <div className="rounded-3xl bg-slate-950/80 p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <div className="font-medium">Curva ABC</div>
                      <div className="text-sm text-slate-400">Distribuição por relevância de venda</div>
                    </div>
                    <Layers3 className="h-5 w-5 text-violet-200" />
                  </div>
                  <div className="space-y-4">
                    {[["A", "71%", "71%"], ["B", "21%", "21%"], ["C", "8%", "8%"]].map(([label, value, width]) => (
                      <div key={label}>
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="text-slate-300">Curva {label}</span>
                          <span className="text-violet-200">{value}</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10">
                          <div className="h-2 rounded-full bg-violet-300" style={{ width }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-3xl bg-slate-950/80 p-6">
                    <div className="text-sm text-slate-400">Produtos críticos</div>
                    <div className="mt-3 text-3xl font-semibold">148</div>
                    <div className="mt-3 text-xs text-amber-200">Venda alta + estoque baixo</div>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 p-6">
                    <div className="text-sm text-slate-400">Clientes inativos</div>
                    <div className="mt-3 text-3xl font-semibold">392</div>
                    <div className="mt-3 text-xs text-violet-200">Alto valor sem compra há 90 dias</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tecnologia" className="border-y border-white/10 bg-white/[0.02] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionLabel>Arquitetura</SectionLabel>
          <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <div>
              <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Stack técnico para integração séria, não gambiarra operacional.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                Arquiteturas com APIs, bases analíticas, controle incremental, logs e monitoramento para suportar processos críticos do varejo.
              </p>
            </div>

            <div className="relative rounded-[2rem] border border-white/10 bg-slate-950/70 p-6">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-violet-300/10 via-transparent to-blue-500/10" />
              <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {stack.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center text-sm text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
              <div className="relative mt-6 grid gap-4 md:grid-cols-3">
                {[[Server, "Infraestrutura"], [Lock, "Segurança"], [Cpu, "Processamento"]].map(([Icon, label]) => (
                  <div key={label} className="rounded-3xl border border-white/10 bg-black/20 p-5">
                    <Icon className="h-5 w-5 text-violet-200" />
                    <div className="mt-4 font-medium">{label}</div>
                    <div className="mt-2 text-sm text-slate-400">Base para escala, controle e continuidade operacional.</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="clientes" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionLabel>Experiência de mercado</SectionLabel>
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Experiência com marcas que exigem operação, estética e precisão.</h2>
            <p className="max-w-md text-slate-400">Atuação em moda premium, varejo, atacado, showroom, e-commerce, omnichannel e inteligência operacional.</p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {clients.map((client) => (
              <div key={client} className="flex h-28 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] px-4 text-center text-sm font-medium text-slate-300 transition hover:border-violet-300/30 hover:text-white">
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="border-t border-white/10 bg-white/[0.02] py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:items-start">
          <div>
            <SectionLabel>Contato</SectionLabel>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Vamos diagnosticar onde sua operação está perdendo escala.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Fale com a Reobote para discutir integração Millennium, Shopify, dashboards, automações ou arquitetura operacional.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-violet-300/30 hover:bg-white/[0.05]">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-300/10 text-violet-200">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-medium text-white">WhatsApp</div>
                  <div className="text-sm text-slate-400">11 94116-6964</div>
                </div>
              </a>

              <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-violet-300/30 hover:bg-white/[0.05]">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-300/10 text-violet-200">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-medium text-white">E-mail</div>
                  <div className="text-sm text-slate-400">{EMAIL}</div>
                </div>
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="px-6 py-14 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-400/15 via-slate-950 to-blue-700/20 p-8 md:p-12 lg:p-16">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">Tecnologia sem operação é só custo.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              A Reobote conecta sistemas, dados e processos para escalar o varejo com inteligência, governança e eficiência operacional.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href={WHATSAPP_URL}>
                Agendar diagnóstico
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button href={`mailto:${EMAIL}`} variant="secondary">
                Enviar e-mail
                <Mail className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 text-sm text-slate-400 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <img src={logoReobote} alt="Reobote" className="h-8 w-auto object-contain brightness-0 invert opacity-80" />
            <span>© {new Date().getFullYear()} Reobote. Integração, dados e operação.</span>
          </div>
          <div className="flex flex-wrap gap-6">
            <a href="#solucoes" className="hover:text-white">Soluções</a>
            <a href="#dashboards" className="hover:text-white">Dashboards</a>
            <a href="#tecnologia" className="hover:text-white">Tecnologia</a>
            <a href="#contato" className="hover:text-white">Contato</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
