import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Globe, LayoutGrid, Cpu, Gauge, Sparkles, LifeBuoy,
  Store, UtensilsCrossed, Sandwich, Scissors, Truck, Wrench,
  ArrowRight, MessageCircle, Rocket, ShieldCheck, Palette, TrendingUp, Puzzle,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import portrait from "@/assets/portrait-wide.webp";
import { whatsLink } from "@/data/plans";
import { SITE_URL } from "@/data/site";

const quemSomosJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://novaesweb.site/" },
        { "@type": "ListItem", position: 2, name: "Quem Somos", item: "https://novaesweb.site/quem-somos" },
      ],
    },
    {
      "@type": "AboutPage",
      name: "Quem Somos — NovaesWeb",
      url: "https://novaesweb.site/quem-somos",
      description:
        "Conheça a NovaesWeb: empresa especializada em sites profissionais, catálogos digitais e sistemas sob medida.",
      mainEntity: { "@id": "https://novaesweb.site/#organization" },
    },
  ],
};

export const Route = createFileRoute("/quem-somos")({
  head: () => ({
    meta: [
      { title: "Quem Somos — NovaesWeb | Sites e Sistemas Sob Medida" },
      { name: "description", content: "Conheça a NovaesWeb: empresa especializada em sites profissionais, catálogos digitais, sistemas para negócios e soluções digitais para pequenos e médios negócios." },
      { property: "og:title", content: "Quem Somos — NovaesWeb" },
      { property: "og:description", content: "Tecnologia e soluções digitais para ajudar seu negócio a evoluir." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://novaesweb.site/quem-somos" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://novaesweb.site/quem-somos" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(quemSomosJsonLd) }],
  }),
  component: QuemSomos,
});


const servicos = [
  { I: Globe, t: "Sites profissionais", d: "Páginas modernas e responsivas que apresentam sua empresa com credibilidade no celular e no computador." },
  { I: LayoutGrid, t: "Catálogos digitais", d: "Seus produtos organizados em um catálogo online, facilitando a apresentação e o contato dos clientes." },
  { I: Cpu, t: "Sistemas para negócios", d: "Ferramentas sob medida para organizar pedidos, produtos e processos do dia a dia da sua empresa." },
  { I: Gauge, t: "Painéis administrativos", d: "Áreas de gestão para acompanhar e atualizar as informações do seu site, conforme o plano contratado." },
  { I: Sparkles, t: "Soluções personalizadas", d: "Projetos construídos junto com você, respeitando as necessidades reais de cada negócio." },
  { I: LifeBuoy, t: "Manutenção e suporte", d: "Acompanhamento e ajustes para manter sua presença digital sempre funcionando, conforme o plano contratado." },
];

const segmentos = [
  { I: Store, t: "Lojas e comércios em geral" },
  { I: UtensilsCrossed, t: "Restaurantes e pizzarias" },
  { I: Sandwich, t: "Lanchonetes e delivery" },
  { I: Scissors, t: "Barbearias e salões de beleza" },
  { I: Truck, t: "Distribuidoras" },
  { I: Wrench, t: "Prestadores de serviços" },
];

const diferenciais = [
  { I: Palette, t: "Projetos personalizados", d: "Cada negócio tem sua identidade — e o site respeita a sua." },
  { I: Globe, t: "Design responsivo", d: "Experiência pensada para funcionar bem em qualquer tela." },
  { I: LayoutGrid, t: "Recursos organizados por plano", d: "Você contrata apenas o que faz sentido para o seu momento." },
  { I: TrendingUp, t: "Possibilidade de evolução", d: "Seu site cresce junto com o seu negócio, com novas funções conforme a necessidade." },
  { I: Puzzle, t: "Foco nas necessidades reais", d: "Soluções práticas para o dia a dia da sua empresa, sem complicação." },
];

const planos = [
  { nome: "Novaes Start", desc: "Para colocar sua empresa no digital com uma página profissional." },
  { nome: "Novaes Pro", desc: "Para quem precisa de mais autonomia e recursos de gestão." },
  { nome: "Novaes Premium", desc: "Mais recursos para gerenciar a loja e acompanhar resultados." },
  { nome: "Novaes Empresarial", desc: "Para redes, alto volume ou projetos sob medida, com condições definidas em proposta." },
];

function QuemSomos() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <SiteHeader active="Quem Somos" />

      {/* Apresentação (2 colunas sem texto sobre imagem) */}
      <section className="border-b border-border/60">
        <div className="mx-auto grid w-full max-w-[1800px] items-center gap-8 px-4 py-12 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-16 xl:px-14">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-border px-3.5 py-1 text-xs font-semibold tracking-[0.16em] text-muted-foreground">QUEM SOMOS</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] sm:text-5xl">
              Conheça a <span className="text-neon">NovaesWeb</span>
            </h1>
            <p className="mt-3 text-lg font-semibold text-foreground">
              Tecnologia e soluções digitais para ajudar seu negócio a evoluir.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              A NovaesWeb é especializada no desenvolvimento de sites profissionais e soluções digitais para pequenos e médios negócios — ajudando empreendedores a apresentar produtos, fortalecer a presença digital e organizar processos comerciais.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card/80 p-4">
                <p className="text-xs font-semibold tracking-wide text-neon-pink">ATENDIMENTO</p>
                <p className="mt-1 text-sm text-foreground">Segunda a sexta, 9h às 18h (Brasília)</p>
                <p className="mt-1 text-sm text-muted-foreground">Conversa humana pelo WhatsApp, com proposta alinhada antes da contratação.</p>
              </div>
              <div className="rounded-2xl border border-border bg-card/80 p-4">
                <p className="text-xs font-semibold tracking-wide text-neon-pink">CONTATO</p>
                <a href={whatsLink()} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-foreground hover:text-neon-pink">
                  WhatsApp +55 51 99118-9293
                </a>
                <p className="text-sm text-muted-foreground">{SITE_URL.replace("https://", "")}</p>
              </div>
            </div>
          </div>
          <div className="hidden lg:block">
            <img
              src={portrait}
              alt="Equipe NovaesWeb — Apresentação da marca"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="aspect-[16/9] w-full rounded-2xl border border-border object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* O que fazemos */}
      <section className="mx-auto max-w-[1800px] px-4 py-12 sm:px-8 xl:px-14">
        <div className="text-xs font-semibold tracking-[0.2em] text-neon-pink">O QUE FAZEMOS</div>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Soluções digitais para o seu negócio</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map(({ I, t, d }) => (
            <article key={t} className="rounded-2xl border border-border bg-card p-6 transition hover:border-neon-pink/50">
              <I className="h-8 w-8 text-neon-pink" />
              <h3 className="mt-4 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Nossa missão */}
      <section className="mx-auto max-w-[1800px] px-4 pb-12 sm:px-8 xl:px-14">
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center md:p-10">
          <Rocket className="h-10 w-10 text-neon-pink" />
          <div className="text-xs font-semibold tracking-[0.2em] text-neon-pink">NOSSA MISSÃO</div>
          <h2 className="max-w-3xl text-2xl font-bold sm:text-3xl">Facilitar o acesso à tecnologia</h2>
          <p className="max-w-2xl text-base text-muted-foreground">
            Ajudar negócios a construir uma presença digital profissional, com soluções que acompanham suas necessidades.
          </p>
        </div>
      </section>

      {/* Para quem desenvolvemos */}
      <section className="mx-auto max-w-[1800px] px-4 pb-12 sm:px-8 xl:px-14">
        <div className="text-xs font-semibold tracking-[0.2em] text-neon-pink">PARA QUEM DESENVOLVEMOS</div>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Empresas de diferentes segmentos</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {segmentos.map(({ I, t }) => (
            <div key={t} className="flex items-center gap-4 rounded-2xl border border-border bg-card/85 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-background/60">
                <I className="h-5 w-5 text-neon-pink" />
              </span>
              <h3 className="font-semibold">{t}</h3>
            </div>
          ))}
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 sm:col-span-2 lg:col-span-3">
            <ShieldCheck className="h-7 w-7 shrink-0 text-neon-pink" />
            <p className="font-semibold">
              Entre outros tipos de lojas, empresas e negócios.
            </p>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-sm text-muted-foreground">
          Seu segmento não está na lista? A NovaesWeb também desenvolve soluções para outros tipos de negócios. Entre em contato e descubra as possibilidades para sua empresa.
        </p>
      </section>

      {/* Soluções que evoluem */}
      <section className="mx-auto max-w-[1800px] px-4 pb-12 sm:px-8 xl:px-14">
        <div className="rounded-2xl border border-border bg-card p-7 sm:p-8">
          <div className="text-xs font-semibold tracking-[0.2em] text-neon-pink">SOLUÇÕES QUE EVOLUEM COM SUA EMPRESA</div>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Seu site pode crescer junto com o seu negócio</h2>
          <p className="mt-4 max-w-3xl text-sm text-muted-foreground sm:text-base">
            Na NovaesWeb, o seu crescimento é parte do nosso sucesso. Cada negócio tem sua história,
            seus desafios e seus objetivos. Por isso, criamos soluções que respeitam sua identidade e
            podem evoluir conforme suas necessidades, com escopo e condições alinhados em cada etapa.
          </p>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground sm:text-base">
            A NovaesWeb desenvolve funcionalidades adicionais, como fidelidade digital, cardápios para TV, relatórios comerciais e cartões-presente. Cada recurso é avaliado conforme a necessidade e a compatibilidade com o seu negócio.
          </p>
        </div>
      </section>

      {/* Por que escolher */}
      <section className="mx-auto max-w-[1800px] px-4 pb-12 sm:px-8 xl:px-14">
        <div className="text-xs font-semibold tracking-[0.2em] text-neon-pink">POR QUE ESCOLHER A NOVAESWEB?</div>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">O que torna o nosso trabalho diferente</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {diferenciais.map(({ I, t, d }) => (
            <div key={t} className="rounded-2xl border border-border bg-card/85 p-5 text-center">
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl border border-border bg-background/60">
                <I className="h-5 w-5 text-neon-pink" />
              </span>
              <h3 className="mt-3 font-display text-base font-bold">{t}</h3>
              <p className="mt-1.5 text-xs text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Conheça nossos planos */}
      <section className="mx-auto max-w-[1800px] px-4 pb-12 sm:px-8 xl:px-14">
        <div className="text-xs font-semibold tracking-[0.2em] text-neon-pink">CONHEÇA NOSSOS PLANOS</div>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Um plano para cada momento do seu negócio</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {planos.map(({ nome, desc }) => (
            <div key={nome} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-display text-lg font-bold text-foreground">{nome}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link
            to="/planos"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:border-neon-pink/60 hover:text-neon-pink"
          >
            Conhecer nossos planos <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Chamada final */}
      <section className="mx-auto max-w-[1800px] px-4 pb-14 sm:px-8 xl:px-14">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-neon-pink/50 bg-card p-7">
          <div className="flex items-center gap-5">
            <Rocket className="h-10 w-10 shrink-0 text-neon-pink" />
            <div>
              <h2 className="text-2xl font-bold">Vamos transformar suas ideias em soluções digitais?</h2>
              <p className="text-sm text-muted-foreground">
                Conheça as possibilidades que a NovaesWeb oferece para criar uma presença online profissional e desenvolver ferramentas adequadas ao seu negócio.
              </p>
            </div>
          </div>
          <a
            href={whatsLink("Olá, NovaesWeb! Quero solicitar um orçamento para o meu negócio.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-full bg-neon px-7 py-3.5 font-semibold text-primary-foreground shadow-neon"
          >
            <MessageCircle className="h-5 w-5" /> Solicitar orçamento <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
