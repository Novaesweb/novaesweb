import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroTechText } from "@/components/HeroTechText";
import { Skeleton } from "@/components/ui/skeleton";
import { ProblemSolutionSection, ServiceHighlights, BusinessHighlight, AboutHighlight, DecisionHighlights } from "@/components/HomeHighlights";
import { ArrowRight, MessageCircle, ChevronDown } from "lucide-react";
import portrait from "@/assets/portrait-wide.webp";
import mBurger from "@/assets/modelo-burge-house.webp";
import mAcai from "@/assets/modelo-a-a-royal-two.webp";
import mFogo from "@/assets/modelo-fogo-na-brasa.webp";
import mOlympus from "@/assets/modelo-olympus-burger.webp";
import mPet from "@/assets/modelo-pet-em-casa.webp";
import mBarber from "@/assets/modelo-dom-barber.webp";
import mAcaiPremium from "@/assets/modelo-acai-premium.webp";
import { whatsLink } from "@/data/plans";

const WHATS = whatsLink();

const modelos = [
  { nome: "Burger House", nicho: "Hamburgueria · Delivery", url: "https://burge-house.vercel.app/", img: mBurger, w: 960, h: 600, d: "Cardápio digital, carrinho, checkout e acompanhamento do pedido, com painel para o dono." },
  { nome: "Açaí Royal", nicho: "Açaiteria", url: "https://a-a-royal-two.vercel.app/", img: mAcai, w: 960, h: 600, d: "O cliente monta o açaí, escolhe os adicionais e pede direto pelo WhatsApp." },
  { nome: "Dom Barber", nicho: "Barbearia · Agendamento", url: "https://barber-inky-alpha.vercel.app/", img: mBarber, w: 960, h: 540, d: "Site responsivo pensado principalmente para celular, com serviços, preços e agendamento de horário." },
  { nome: "Fogo na Brasa", nicho: "Churrascaria · Lanches", url: "https://fogo-na-brasa.vercel.app/", img: mFogo, w: 960, h: 576, d: "Hambúrgueres, churrasco e lanches em uma vitrine que dá fome e leva ao pedido." },
  { nome: "Olympus Burger", nicho: "Hamburgueria · Artesanal", url: "https://olympus-burger-menu-ashen.vercel.app/", img: mOlympus, w: 960, h: 600, d: "Cardápio com cara de marca premium: destaque para os lançamentos e pedido rápido." },
  { nome: "Pet em Casa", nicho: "Pet Shop · Banho e Tosa", url: "https://pet-em-casa-liard.vercel.app/", img: mPet, w: 960, h: 600, d: "Serviços de banho e tosa com agendamento direto pelo site, do jeitinho que o pet merece." },
  { nome: "Açaí Premium", nicho: "Açaiteria · Cardápio digital", url: "https://acaipremium-five.vercel.app/", img: mAcaiPremium, w: 960, h: 540, d: "Site responsivo pensado para celular, com cardápio, preços e montagem do pedido." },
];

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: "NovaesWeb — Criação de Sites e Delivery",
      url: "https://novaesweb.site",
      logo: "https://novaesweb.site/favicon.png",
      image: "https://novaesweb.site/og-image.jpg",
      description: "Criação de sites profissionais para delivery sem porcentagem sobre a venda, cardápios digitais para WhatsApp e sistemas sob medida.",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressCountry: "BR",
      },
      areaServed: "BR",
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NovaesWeb — Sites, Delivery e Sistemas Sob Medida" },
      {
        name: "description",
        content:
          "Sites profissionais a partir de R$ 630 e delivery próprio sem porcentagem sobre a venda. Cardápio digital, painel e sistemas sob medida para o seu negócio.",
      },
      {
        name: "keywords",
        content:
          "site para delivery, cardapio digital whatsapp, site sem comissao, criacao de sites, novaesweb, sistema para restaurante, delivery proprio",
      },
      { property: "og:title", content: "NovaesWeb — Seu site profissional, pronto para vender" },
      {
        property: "og:description",
        content:
          "Sites a partir de R$ 630 e delivery próprio sem porcentagem sobre a venda. Fale no WhatsApp e receba uma proposta alinhada ao seu negócio.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://novaesweb.site/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://novaesweb.site/" },
      { rel: "preload", as: "image", href: portrait, fetchPriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(homeJsonLd),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [mostrarTodosModelos, setMostrarTodosModelos] = useState(false);
  const [carregarModelos, setCarregarModelos] = useState(
    () => typeof window !== "undefined" && typeof IntersectionObserver === "undefined",
  );
  const modelosRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (carregarModelos) return;
    if (typeof IntersectionObserver === "undefined") {
      setCarregarModelos(true);
      return;
    }
    const target = modelosRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCarregarModelos(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [carregarModelos]);
  return (
    <div className="min-h-screen overflow-x-clip">
      <SiteHeader active="Início" />

      {/* Hero original com imagem cobrindo toda a tela de início */}
      <section id="inicio" className="relative lg:flex lg:min-h-[560px] lg:flex-col lg:justify-center">
        <div className="absolute inset-0 w-full overflow-hidden pointer-events-none">
          <img
            src={portrait}
            alt=""
            aria-hidden="true"
            width={1376}
            height={768}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full scale-105 object-cover object-[center_20%] opacity-15 blur-2xl"
          />
          <div className="absolute inset-y-0 left-0 w-full lg:w-3/5 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/70 to-transparent" />
          {/* Divisor sutil no final do hero */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-neon-pink/40 to-transparent" />
        </div>
        <div className="relative mx-auto w-full max-w-[1800px] px-4 py-10 sm:px-8 lg:grid lg:grid-cols-[minmax(0,430px)_minmax(0,1fr)] lg:items-center lg:gap-4 lg:py-12 xl:grid-cols-[minmax(0,580px)_minmax(0,1fr)] xl:gap-4 xl:pl-10 xl:pr-6 2xl:grid-cols-[minmax(0,600px)_minmax(0,1fr)] 2xl:pr-10">
          <div data-testid="hero-text-column" className="mx-auto w-full max-w-2xl lg:mx-0 lg:max-w-none">
            <span className="inline-block text-xs font-semibold tracking-[0.2em] text-neon-pink">
              SITES E DELIVERY SEM PORCENTAGEM
            </span>
            <HeroTechText />
            <p className="mt-5 text-lg leading-relaxed text-foreground/85">
              Criamos o site da sua empresa e, se você vende pelo delivery, o cardápio com pedidos
              próprios — sem porcentagem sobre o valor da venda. Start a partir de R$ 630, pagamento único.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={WHATS}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 w-full items-center justify-center gap-2.5 rounded-full bg-neon px-6 py-3.5 font-semibold text-primary-foreground shadow-neon sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" /> Solicitar orçamento <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#modelos"
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3.5 font-semibold text-foreground transition hover:border-foreground/40 hover:bg-card sm:w-auto"
              >
                Ver projetos funcionando <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Pro para delivery: criação R$ 590 + R$ 190/mês, com 340 pedidos aceitos incluídos. Atendimento de seg. a sex., 9h às 18h.
            </p>
            <img
              src={portrait}
              alt="Imagem de apresentação da marca NovaesWeb"
              width={1376}
              height={768}
              className="mt-6 h-auto w-full rounded-2xl border border-border object-cover lg:hidden"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div data-testid="hero-media-column" className="hidden lg:flex lg:flex-col lg:items-end">
            <p className="mb-3 self-start font-display text-base font-medium text-foreground/85 xl:text-lg">
              Mais que sites, criamos identidade!
            </p>
            <img
              src={portrait}
              alt="Imagem de apresentação da marca NovaesWeb"
              width={1376}
              height={768}
              className="h-auto w-full max-w-[1080px] max-h-[620px] object-contain [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_96%,transparent_100%)]"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <ProblemSolutionSection />
      <ServiceHighlights />
      <section className="below-fold-section mx-auto max-w-[1800px] px-4 py-12 sm:px-8 xl:px-14">
        {/* Modelos de Demonstração */}
        <div id="modelos" ref={modelosRef} className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">Veja nossos projetos</h2>
              <p className="mt-2 max-w-xl text-foreground/80">Explore os modelos e teste a experiência de quem visita o seu site.</p>
            </div>
            <Link to="/planos" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-neon-pink/60 hover:text-neon-pink">
              Ver planos e valores <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
          <div id="lista-modelos" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(mostrarTodosModelos ? modelos : modelos.slice(0, 3)).map((m) => (
              <a key={m.url} href={m.url} target="_blank" rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:border-neon-pink/60">
                <div className="overflow-hidden">
                  {carregarModelos ? (
                    <img
                      src={m.img}
                      alt={`Site ${m.nome}`}
                      width={m.w}
                      height={m.h}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <Skeleton className="aspect-[16/10] w-full rounded-none" aria-hidden="true" />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-medium tracking-wide text-muted-foreground">{m.nicho}</span>
                  <h3 className="mt-1.5 text-lg font-bold">{m.nome}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{m.d}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-neon-pink">Ver site ao vivo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </div>
              </a>
            ))}
          </div>
          {modelos.length > 3 && (
            <div className="mt-6 text-center">
              <button
                type="button"
                aria-expanded={mostrarTodosModelos}
                aria-controls="lista-modelos"
                onClick={() => setMostrarTodosModelos((aberto) => !aberto)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-semibold transition hover:border-neon-pink/60 hover:text-neon-pink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-pink"
              >
                {mostrarTodosModelos ? "Mostrar menos" : `Ver mais ${modelos.length - 3} demonstrações`}
                <ChevronDown aria-hidden="true" className={`h-4 w-4 ${mostrarTodosModelos ? "rotate-180" : ""}`} />
              </button>
            </div>
          )}
        </div>

      </section>

      <BusinessHighlight />
      <AboutHighlight />
      <DecisionHighlights />

      <section aria-label="Fale com a NovaesWeb" className="below-fold-section mx-auto max-w-[1800px] px-4 pb-10 pt-4 sm:px-8 xl:px-14">
        {/* Banner de Contato Rápido */}
        <div id="contato" className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-neon-pink/50 bg-card p-7">
          <div className="flex items-center gap-5">
            <MessageCircle className="hidden h-9 w-9 shrink-0 text-neon-pink sm:block" />
            <div>
              <h2 className="text-2xl font-bold">Vamos conversar sobre o seu projeto?</h2>
              <p className="mt-1 text-foreground/80">Conte sua ideia e receba uma proposta alinhada ao que você precisa.</p>
              <p className="mt-1 text-xs text-muted-foreground">Atendimento humano de seg. a sex., das 9h às 18h (Brasília) · Orçamento sem compromisso</p>
            </div>
          </div>
          <div id="cadastro" className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <a href={WHATS} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-neon px-6 py-3 text-sm font-semibold text-primary-foreground shadow-neon">
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" /> Falar no WhatsApp
            </a>
            <Link to="/contato" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:border-foreground/40">
              Enviar meu contato <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
