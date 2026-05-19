import {
  ArrowRight,
  BarChart3,
  Boxes,
  Database,
  LineChart,
  MessageCircle,
  Mail,
  ShieldCheck,
  ShoppingBag,
  Workflow,
} from "lucide-react";

import dashboardMain from "./assets/images/mock_sales_intelligence.webp";

export default function App() {
  return (
    <div className="bg-[#020617] text-white overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen px-6 lg:px-12 py-10 border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.25),transparent_35%)]" />

        <nav className="relative z-10 flex items-center justify-between mb-20">
          <div className="text-xl font-bold tracking-wide">
            REOBOTE
          </div>

          <div className="hidden md:flex gap-10 text-sm text-white/70">
            <a href="#solucoes">Soluções</a>
            <a href="#dashboard">Dashboard</a>
            <a href="#arquitetura">Arquitetura</a>
            <a href="#contato">Contato</a>
          </div>

          <a
            href="https://wa.me/5511999999999"
            className="px-6 py-3 rounded-full bg-violet-500 hover:bg-violet-400 transition font-medium"
          >
            Agendar diagnóstico
          </a>
        </nav>

        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs tracking-[0.3em] uppercase text-violet-200 mb-8">
              ERP Millennium • Shopify • BI Operacional
            </div>

            <h1 className="text-6xl lg:text-8xl font-semibold leading-[0.95] tracking-tight mb-8">
              Integração, dados e operação em tempo real para varejo sério.
            </h1>

            <p className="text-xl text-white/70 leading-relaxed max-w-2xl mb-10">
              A Reobote conecta ERP, e-commerce e operação em uma estrutura
              única para reduzir falhas, aumentar controle e acelerar escala.
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <a
                href="https://wa.me/5511999999999"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-violet-500 hover:bg-violet-400 transition font-medium"
              >
                Falar no WhatsApp
                <MessageCircle size={18} />
              </a>

              <a
                href="mailto:contato@reobote.com.br"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/10 hover:border-white/20 transition"
              >
                Enviar e-mail
                <Mail size={18} />
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                ["R$ 1,28M", "Venda líquida"],
                ["62,7%", "Margem estimada"],
                ["8.942", "Pedidos integrados"],
                ["74 dias", "Cobertura estoque"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur"
                >
                  <div className="text-3xl font-semibold mb-2">{value}</div>
                  <div className="text-sm text-white/60">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-violet-500/20 blur-[120px]" />

            <div className="relative rounded-[36px] border border-white/10 bg-[#050816] p-4 shadow-2xl">
              <img
                src={dashboardMain}
                alt="Dashboard Reobote"
                className="w-full rounded-[28px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ESPECIALIDADES */}
      <section className="px-6 lg:px-12 py-28 border-b border-white/5">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="inline-flex px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs tracking-[0.3em] uppercase text-violet-200 mb-8">
              Especialidades
            </div>

            <h2 className="text-5xl lg:text-7xl leading-[0.95] tracking-tight font-semibold mb-8">
              A Reobote entrega operação funcionando.
            </h2>

            <p className="text-xl text-white/65 leading-relaxed max-w-xl">
              Integrações frágeis custam venda, margem e tempo.
              Nosso foco é estruturar operações críticas com visão técnica
              e operacional.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                icon: Workflow,
                title: "Integração ERP",
                text: "Sincronização entre ERP, estoque, pedidos, clientes e faturamento.",
              },
              {
                icon: ShoppingBag,
                title: "Shopify Enterprise",
                text: "Arquitetura e operação para marcas em crescimento.",
              },
              {
                icon: BarChart3,
                title: "Dashboards Gerenciais",
                text: "KPIs executivos, vendas, margem, estoque e logística.",
              },
              {
                icon: Boxes,
                title: "Automação Operacional",
                text: "Padronização e redução de retrabalho entre sistemas.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 hover:border-violet-500/30 transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-8">
                  <item.icon className="text-violet-300" />
                </div>

                <h3 className="text-3xl font-semibold mb-4">
                  {item.title}
                </h3>

                <p className="text-white/60 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DASHBOARD */}
      <section
        id="dashboard"
        className="px-6 lg:px-12 py-28 border-b border-white/5"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs tracking-[0.3em] uppercase text-violet-200 mb-8">
              Dashboard Reobote
            </div>

            <h2 className="text-5xl lg:text-7xl leading-[0.95] tracking-tight font-semibold mb-8">
              Visibilidade operacional para tomada de decisão em tempo real.
            </h2>

            <p className="text-xl text-white/65 leading-relaxed mb-10 max-w-xl">
              O Dashboard Reobote transforma dados do Millennium em indicadores
              executivos e operacionais para vendas, estoque, margem,
              logística e performance comercial.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Estoque e cobertura",
                "Vendas por hora",
                "Metas e performance",
                "CRM e clientes",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5 text-white/80"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-violet-500/20 blur-[120px]" />

            <div className="relative rounded-[36px] border border-white/10 bg-[#050816] p-4 shadow-2xl">
              <img
                src={dashboardMain}
                alt="Dashboard operacional"
                className="w-full rounded-[28px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SOLUÇÕES */}
      <section
        id="solucoes"
        className="px-6 lg:px-12 py-28 border-b border-white/5"
      >
        <div className="flex items-end justify-between gap-10 mb-16 flex-wrap">
          <div>
            <div className="inline-flex px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs tracking-[0.3em] uppercase text-violet-200 mb-8">
              Soluções
            </div>

            <h2 className="text-5xl lg:text-7xl leading-[0.95] tracking-tight font-semibold max-w-4xl">
              Estrutura operacional conectada de ponta a ponta.
            </h2>
          </div>

          <p className="max-w-xl text-white/60 text-lg leading-relaxed">
            Cada entrega é desenhada para aumentar controle operacional,
            reduzir falhas e dar escala ao negócio.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {[
            {
              title: "Millennium + Shopify",
              text: "Integração robusta entre ERP Millennium e Shopify.",
            },
            {
              title: "Dashboard Reobote",
              text: "BI operacional conectado ao Millennium em tempo real.",
            },
            {
              title: "Consultoria Operacional",
              text: "Diagnóstico, estruturação e otimização de operação.",
            },
            {
              title: "Soluções Customizadas",
              text: "Middlewares, APIs e automações sob medida.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-[36px] border border-white/10 bg-white/[0.03] p-10 hover:border-violet-500/30 transition group"
            >
              <div className="flex items-start justify-between mb-10">
                <h3 className="text-4xl font-semibold">{item.title}</h3>

                <ArrowRight className="group-hover:translate-x-1 transition" />
              </div>

              <p className="text-white/60 text-lg leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ARQUITETURA */}
      <section
        id="arquitetura"
        className="px-6 lg:px-12 py-28 border-b border-white/5"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs tracking-[0.3em] uppercase text-violet-200 mb-8">
              Arquitetura
            </div>

            <h2 className="text-5xl lg:text-7xl leading-[0.95] tracking-tight font-semibold mb-8">
              Operação integrada sem gambiarra operacional.
            </h2>

            <p className="text-xl text-white/65 leading-relaxed max-w-xl">
              Estruturas desenhadas para suportar crescimento,
              governança operacional e continuidade da operação.
            </p>
          </div>

          <div className="rounded-[36px] border border-white/10 bg-white/[0.03] p-10">
            <div className="grid grid-cols-2 gap-5 mb-10">
              {[
                "ERP Millennium",
                "Shopify",
                "Middleware Reobote",
                "Dashboards",
                "Operação",
                "Dados em tempo real",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-[#0b1020] px-5 py-5 text-center"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {[
                {
                  icon: Database,
                  title: "Infraestrutura",
                },
                {
                  icon: ShieldCheck,
                  title: "Segurança",
                },
                {
                  icon: LineChart,
                  title: "Monitoramento",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-[#0b1020] p-6"
                >
                  <item.icon className="text-violet-300 mb-5" />

                  <h3 className="text-2xl font-semibold mb-3">
                    {item.title}
                  </h3>

                  <p className="text-white/55 text-sm leading-relaxed">
                    Base operacional para escala e continuidade.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contato"
        className="px-6 lg:px-12 py-20 text-center"
      >
        <h2 className="text-5xl lg:text-7xl font-semibold leading-[0.95] mb-8">
          Tecnologia operacional para empresas que precisam escalar.
        </h2>

        <p className="text-white/60 text-xl mb-10 max-w-3xl mx-auto">
          ERP, integração, dashboards e operação conectados em uma única
          estrutura.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-14">
          <a
            href="https://wa.me/5511999999999"
            className="px-7 py-4 rounded-full bg-violet-500 hover:bg-violet-400 transition"
          >
            Falar no WhatsApp
          </a>

          <a
            href="mailto:contato@reobote.com.br"
            className="px-7 py-4 rounded-full border border-white/10 hover:border-white/20 transition"
          >
            contato@reobote.com.br
          </a>
        </div>

        <div className="text-white/40 text-sm">
          © 2026 Reobote. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}