import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Rocket,
  Crown,
  Gem,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  Database,
  Palette,
  RefreshCw,
  Search,
  MessageCircle,
  BarChart3,
  Settings,
  Headphones,
  Plus,
  Building2,
  BellRing,
  ReceiptText,
  ShoppingBag,
  MessagesSquare,
  Sparkles,
  Scale,
} from "lucide-react";
import portrait from "@/assets/portrait-wide.webp";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AddonHighlights } from "@/components/AddonHighlights";
import { brl, getAnnualAnchoring, whatsLink } from "@/data/plans";
import {
  commercialPlans as plans,
  commercialComparison as comparison,
  commercialWhatsMsg as planWhatsMsg,
  launchSaving,
  contentChangeRules,
  separateModules,
  enterprisePlan,
  overageSectionCopy,
  overageBillingExamples,
  orderCountingRules,
  plansPageFaqs,
} from "@/data/commercial-plans";
import { Button } from "@/components/ui/button";

const plansJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://novaesweb.site/" },
        { "@type": "ListItem", position: 2, name: "Planos", item: "https://novaesweb.site/planos" },
      ],
    },
    {
      "@type": "OfferCatalog",
      name: "Planos Comerciais NovaesWeb",
      url: "https://novaesweb.site/planos",
      description:
        "Planos de criação de site institucional, delivery com franquia de pedidos sem bloqueio e soluções sob medida.",
      itemListElement: [
        {
          "@type": "Offer",
          name: "Novaes Start",
          description: "Site institucional sem sistema de pedidos. Pagamento único de R$ 630. Sem mensalidade obrigatória.",
          price: "630.00",
          priceCurrency: "BRL",
        },
        {
          "@type": "Offer",
          name: "Novaes Pro",
          description:
            "Site de delivery com 340 pedidos aceitos/mês incluídos. R$ 590 criação + R$ 190/mês ou R$ 1.900/ano (2 meses grátis). Pedido excedente: R$ 0,20.",
          price: "190.00",
          priceCurrency: "BRL",
        },
        {
          "@type": "Offer",
          name: "Novaes Premium",
          description:
            "Site de delivery com 750 pedidos aceitos/mês incluídos. R$ 890 criação + R$ 270/mês ou R$ 2.700/ano (2 meses grátis). Pedido excedente: R$ 0,15.",
          price: "270.00",
          priceCurrency: "BRL",
        },
        {
          "@type": "Offer",
          name: "Novaes Empresarial",
          description: "Solução sob medida para redes e operações de alto volume. Condições personalizadas.",
          priceCurrency: "BRL",
        },
      ],
    },
  ],
};

export const Route = createFileRoute("/planos")({
  head: () => ({
    meta: [
      { title: "Planos e Preços NovaesWeb | Start, Pro e Premium" },
      {
        name: "description",
        content:
          "Novaes Start: R$ 630 criação única sem mensalidade. Pro: R$ 190/mês (340 pedidos aceitos incluídos, excedente R$ 0,20). Premium: R$ 270/mês (750 pedidos aceitos incluídos, excedente R$ 0,15). Sem bloqueio de vendas.",
      },
      {
        name: "keywords",
        content:
          "planos novaesweb, preco site delivery, site para restaurante precos, plano delivery sem comissao, quanto custa um site para pizzaria",
      },
      { property: "og:title", content: "Planos que se adaptam ao seu negócio — NovaesWeb" },
      {
        property: "og:description",
        content:
          "Conheça os planos Start, Pro, Premium e Empresarial da NovaesWeb, com franquia de pedidos aceitos e continuidade sem bloqueio de vendas.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://novaesweb.site/planos" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://novaesweb.site/planos" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(plansJsonLd),
      },
    ],
  }),
  component: Planos,
});

const icons = { start: Rocket, business: Crown, premium: Gem };
const benefitIcons = [ShoppingBag, ReceiptText, BellRing] as const;

function Planos() {
  return (
    <div data-commercial-plans className="min-h-screen overflow-x-hidden">
      <style>
        {
          "html:has([data-commercial-plans]), body:has([data-commercial-plans]) { overflow-x: hidden; } body:has([data-commercial-plans]) { position: relative; }"
        }
      </style>
      <SiteHeader active="Planos" />

      <section className="border-b border-border/60">
        <div className="mx-auto grid w-full max-w-[1800px] items-center gap-8 px-4 py-12 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-16 xl:px-14">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-border px-3.5 py-1 text-xs font-semibold tracking-[0.16em] text-muted-foreground">
              PLANOS OFICIAIS
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] sm:text-5xl">
              Planos que se adaptam ao seu <span className="text-neon">negócio</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Escolha entre o site institucional do Start, os planos Pro e Premium com franquia
              mensal de pedidos aceitos sem bloqueio de vendas, ou o Empresarial sob medida.
            </p>
            <div className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
              {(
                [
                  [Zap, "Sem bloqueio", "Continue vendendo após a franquia"],
                  [Settings, "Suporte dedicado", "Conforme contratação"],
                  [ShieldCheck, "Pagamento em 2 etapas", "50% na entrada"],
                ] as const
              ).map(([I, a, b]) => (
                <div key={a} className="flex items-start gap-2.5">
                  <I className="mt-0.5 h-5 w-5 shrink-0 text-neon-pink" />
                  <div>
                    <div className="font-semibold text-foreground">{a}</div>
                    <div className="text-xs text-muted-foreground">{b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block">
            <img
              src={portrait}
              alt="Imagem de apresentação da marca NovaesWeb"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="aspect-[16/9] w-full rounded-2xl border border-border object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-4 pt-8 sm:px-8 xl:px-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/70 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Zap aria-hidden="true" className="h-5 w-5 shrink-0 text-neon-pink" />
            <h2 className="text-base font-bold sm:text-lg">
              Start promocional: de R$ 890 por R$ 630 (economize R$ 260)
            </h2>
          </div>
          <p className="text-xs text-muted-foreground sm:text-sm">
            R$ 315 para iniciar + R$ 315 antes da publicação. Pagamento único, sem mensalidade obrigatória.
            O Pro tem criação menor porque inclui mensalidade do sistema de pedidos.
          </p>
        </div>

        {/* Cards dos Planos: Start, Pro e Premium */}
        <div className="grid gap-6 md:grid-cols-3 md:items-stretch">
          {plans.map((p) => (
            <PlanCard key={p.id} p={p} />
          ))}
        </div>

        {/* Card Oficial NOVAES EMPRESARIAL */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Building2 className="h-8 w-8 shrink-0 text-neon-pink" aria-hidden="true" />
                  <div>
                    <span className="text-xs font-medium tracking-wider text-muted-foreground">
                      SOLUÇÃO CORPORATIVA E ALTO VOLUME
                    </span>
                    <h2 className="text-2xl font-bold">{enterprisePlan.name}</h2>
                  </div>
                </div>
                <span className="rounded-full border border-border bg-background/60 px-3.5 py-1 font-display text-xs font-semibold text-foreground">
                  {enterprisePlan.priceLabel}
                </span>
              </div>

              <p className="mt-3 text-sm text-muted-foreground">{enterprisePlan.description}</p>

              <ul className="mt-4 grid gap-2.5 text-sm sm:grid-cols-2">
                {enterprisePlan.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-foreground">
                Hospedagem, manutenção, franquia de pedidos, limites de alterações e infraestrutura
                definidos em proposta individual conforme o contrato.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                asChild
                variant="outline"
                className="min-h-11 h-auto whitespace-normal rounded-full border border-neon-pink/60 bg-transparent px-6 py-2.5 font-semibold text-foreground hover:bg-neon-pink/10"
              >
                <a href={enterprisePlan.whatsHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  Solicitar orçamento Empresarial
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
              </Button>
              <a
                href="#comparativo-planos"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-muted-foreground transition hover:border-foreground/40 hover:text-foreground"
              >
                Ver detalhes do plano
              </a>
            </div>
          </article>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 lg:col-span-5">
            <div>
              <h3 className="text-lg font-bold">Pro e Premium incluem</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Estrutura recorrente completa para manter sua loja em operação:
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {(
                  [
                    [Globe, "Domínio próprio", "(adicional)"],
                    [Database, "Hospedagem", "inclusa"],
                    [Palette, "Design", "personalizado"],
                    [MessageCircle, "Suporte", "via WhatsApp"],
                    [RefreshCw, "Manutenção", "técnica"],
                    [Search, "Site otimizado", "para Google"],
                  ] as const
                ).map(([I, a, b]) => (
                  <div
                    key={a}
                    className="flex flex-col items-center rounded-lg border border-border/60 p-3 text-center text-xs"
                  >
                    <I className="mb-2 h-6 w-6 text-neon-pink" />
                    <span className="font-semibold">{a}</span>
                    <span className="text-muted-foreground">{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. SEÇÃO EXPLICATIVA: Seu negócio não precisa parar de vender */}
        <section
          aria-labelledby="continuidade-pedidos-heading"
          className="mt-10 rounded-3xl border border-border bg-card/85 p-6 sm:p-8"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-neon-emerald/40 bg-neon-emerald/10 px-3 py-1 text-xs font-semibold tracking-wider text-neon-emerald">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              CONTINUIDADE DO RECEBIMENTO DE PEDIDOS
            </span>
            <h2
              id="continuidade-pedidos-heading"
              className="mt-4 text-2xl font-extrabold sm:text-3xl"
            >
              {overageSectionCopy.title}
            </h2>
            {overageSectionCopy.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {paragraph}
              </p>
            ))}
          </div>

          {/* 3 Benefícios Visuais */}
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {overageSectionCopy.benefits.map((b, idx) => {
              const BenefitIcon = benefitIcons[idx] ?? ShieldCheck;
              return (
                <div
                  key={b.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-border bg-background/50 p-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-card">
                    <BenefitIcon className="h-5 w-5 text-neon-emerald" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{b.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {b.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4. EXEMPLOS DE COBRANÇA E REGRAS (recolhidos para enxugar a leitura) */}
          <details className="group mt-6 rounded-2xl border border-border bg-background/40 p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-foreground sm:text-lg">
                  Ver exemplos práticos de cobrança e regras da franquia
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Simulações de mês completo para Pro (500 pedidos) e Premium (1.500 pedidos) + regras de contabilização.
                </p>
              </div>
              <Plus className="h-5 w-5 shrink-0 text-muted-foreground transition group-open:rotate-45" />
            </summary>

            <div className="mt-5 grid gap-5 border-t border-border pt-5 lg:grid-cols-2">
              {overageBillingExamples.map((ex) => (
                <article
                  key={ex.planId}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                    <h4 className="text-base font-bold text-foreground">{ex.title}</h4>
                    <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                      Mês completo
                    </span>
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                    <div className="rounded-xl border border-border/60 bg-background/50 p-3">
                      <dt className="text-xs text-muted-foreground">Incluídos</dt>
                      <dd className="mt-1 font-display text-base font-bold">
                        {ex.includedOrders.toLocaleString("pt-BR")}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-border/60 bg-background/50 p-3">
                      <dt className="text-xs text-muted-foreground">Excedentes</dt>
                      <dd className="mt-1 font-display text-base font-bold">
                        {ex.overageOrders.toLocaleString("pt-BR")}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-border/60 bg-background/50 p-3">
                      <dt className="text-xs text-muted-foreground">
                        Exced. (R$ {brl(ex.overageUnitPrice)})
                      </dt>
                      <dd className="mt-1 font-display text-base font-bold text-foreground">
                        R$ {brl(ex.overageTotalCost)}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-neon-emerald/40 bg-card p-3">
                      <dt className="text-xs font-semibold text-neon-emerald">Total mensal</dt>
                      <dd className="mt-1 font-display text-base font-extrabold text-neon-emerald">
                        R$ {brl(ex.totalMonthlyBill)}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-3 text-xs text-muted-foreground">
                    Base R$ {brl(ex.baseMonthly)} ({ex.includedOrders} pedidos) + {ex.overageOrders} × R${" "}
                    {brl(ex.overageUnitPrice)} (R$ {brl(ex.overageTotalCost)}) ={" "}
                    <strong className="text-foreground">R$ {brl(ex.totalMonthlyBill)}</strong>.
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <h4 className="text-sm font-bold text-foreground">
                Regras importantes sobre franquia e pedidos excedentes
              </h4>
              <ul className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2 lg:grid-cols-3">
                {orderCountingRules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </section>

        {/* Banner de Interligação: Comparativo de Canais */}
        <section
          aria-label="Comparativo de canais de delivery"
          className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-neon-pink">
                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                COMPARATIVO DE CANAIS
              </span>
              <h2 className="mt-2 text-xl font-bold sm:text-2xl">
                Em dúvida entre aplicativos, plataformas de link ou site próprio?
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Veja lado a lado as diferenças de comissão, identidade da marca, franquia de pedidos
                e implantação com Anota AI, Goomer e marketplaces.
              </p>
            </div>
            <Link
              to="/comparativo"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-neon-pink/60 hover:text-neon-pink"
            >
              Ver comparativo completo
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <div className="mt-8 grid grid-cols-1 gap-6 rounded-2xl border border-border bg-card/80 p-6 sm:grid-cols-2 md:grid-cols-4">
          {(
            [
              [BarChart3, "Presença digital", "Apresente seu negócio"],
              [Settings, "Atualizações", "Conforme contratação"],
              [Headphones, "Suporte de verdade", "Incluso ou opcional no Start"],
              [ShieldCheck, "Manutenção técnica", "Pro e Premium"],
            ] as const
          ).map(([I, a, b]) => (
            <div key={a} className="flex items-center gap-4">
              <I className="h-9 w-9 shrink-0 text-neon-pink" />
              <div>
                <div className="font-semibold">{a}</div>
                <div className="text-sm text-muted-foreground">{b}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabela Comparativa Completa (recolhida por padrão para reduzir altura da página) */}
        <details
          id="comparativo-planos"
          className="group mt-10 rounded-2xl border border-border bg-card p-6"
        >
          <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Comparativo completo dos planos</h2>
              <p className="text-sm text-muted-foreground">
                Start institucional · Pro (340 pedidos aceitos/mês) · Premium (750 pedidos
                aceitos/mês)
              </p>
            </div>
            <span className="flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground transition group-hover:border-neon-pink/60">
              <span className="group-open:hidden">Ver comparativo</span>
              <span className="hidden group-open:inline">Fechar</span>
              <Plus className="h-4 w-4 transition group-open:rotate-45" />
            </span>
          </summary>
          <p className="mt-4 text-xs text-muted-foreground">
            Para volumes personalizados, consulte o plano Novaes Empresarial.
          </p>
          <div
            className="mt-4 max-w-full overflow-x-auto lg:overflow-visible [contain:inline-size] lg:[contain:none]"
            role="region"
            aria-label="Tabela comparativa dos planos"
            tabIndex={0}
          >
            <table className="w-full min-w-[520px] text-sm">
              <thead className="sticky top-[73px] z-10 bg-card">
                <tr className="border-b border-border text-left">
                  <th className="py-3">Recurso</th>
                  {plans.map((p) => (
                    <th key={p.id} className="py-3 text-center text-foreground">
                      {p.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map(([f, ...v]) => (
                  <tr key={f} className="border-b border-border/40">
                    <td className="py-2">{f}</td>
                    {v.map((x, i) => (
                      <td key={i} className="py-2 text-center">
                        {x === true ? (
                          <>
                            <CheckCircle2
                              aria-hidden="true"
                              className="mx-auto h-5 w-5 text-neon-emerald"
                            />
                            <span className="sr-only">Incluído</span>
                          </>
                        ) : x === false ? (
                          <>
                            <span aria-hidden="true" className="text-muted-foreground">
                              —
                            </span>
                            <span className="sr-only">Não incluído</span>
                          </>
                        ) : (
                          <span className="text-xs font-semibold">{x}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>

        <details
          className="group mt-8 rounded-2xl border border-border bg-card p-6"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <h2 id="content-rules-heading" className="text-2xl font-bold">
              Alterações de conteúdo: clareza em cada mês
            </h2>
            <Plus className="h-5 w-5 shrink-0 text-muted-foreground transition group-open:rotate-45" />
          </summary>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
            <li>
              Pro e Premium incluem até{" "}
              <strong className="text-foreground">
                {contentChangeRules.requestsPerMonth} solicitações de alteração de conteúdo por mês
              </strong>{" "}
              realizadas pela NovaesWeb.
            </li>
            {!contentChangeRules.clientEditsConsumeRequests && (
              <li>
                Alterações feitas diretamente pelo cliente no painel não consomem essas
                solicitações.
              </li>
            )}
            {!contentChangeRules.cumulative && (
              <li>As solicitações não são cumulativas para os meses seguintes.</li>
            )}
            <li>
              Criação de novas páginas, redesigns, funcionalidades inéditas e integrações não fazem
              parte das alterações simples e podem exigir orçamento separado.
            </li>
            {!contentChangeRules.providerDefectCorrectionsConsumeRequests && (
              <li>
                Correções de defeitos de responsabilidade da NovaesWeb não consomem as solicitações.
              </li>
            )}
            <li>Os limites exatos de complexidade e prazo de atendimento devem constar no contrato.</li>
          </ul>
        </details>

        <AddonHighlights />

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-xl font-bold">Como funciona o pagamento</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>• 50% de entrada para iniciar a criação.</li>
              <li>
                • Start: 50% restantes antes da publicação. Pro e Premium: 50% restantes na
                entrega.
              </li>
              <li>
                • Start: criação de R$ 630,00, sem mensalidade obrigatória e sem pagamento mensal da
                criação.
              </li>
              <li>
                • Pro e Premium: criação única; mensalidade recorrente a partir da ativação do
                site (no primeiro mês, proporcional aos dias ativos).
              </li>
              <li>• Pedidos aceitos excedentes são apurados e cobrados no mês seguinte.</li>
              <li>
                • Prazos estimados após o recebimento dos materiais: Start 2 a 4 dias úteis, Pro 5 a
                8 e Premium 10 a 15.
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-xl font-bold">Suporte</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                • Start: sem suporte incluso. Contratação opcional por R$ 80,00 por mês, separada da
                criação.
              </li>
              <li>• Pro e Premium: suporte incluso na mensalidade.</li>
              <li>• Segunda a sexta-feira, das 9h às 18h (horário de Brasília).</li>
              <li>
                • Fins de semana e feriados: atendimento extraordinário mediante disponibilidade, R$
                50 por até 30 minutos.
              </li>
              <li>• Falhas críticas de responsabilidade da NovaesWeb não são cobradas.</li>
              <li>• Demandas fora do escopo são orçadas antes da execução.</li>
            </ul>
          </div>
        </div>

        {/* Perguntas Frequentes da Página de Planos */}
        <section
          aria-labelledby="planos-faq-heading"
          className="mt-10 rounded-2xl border border-border bg-card/80 p-6 sm:p-8"
        >
          <div className="flex items-start gap-3">
            <MessagesSquare className="h-9 w-9 shrink-0 text-neon-pink" aria-hidden="true" />
            <div>
              <h2 id="planos-faq-heading" className="text-2xl font-bold">
                Perguntas frequentes sobre planos, franquia e excedentes
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Respostas diretas sobre quantidade de pedidos aceitos, cobrança de excedentes e
                regras de funcionamento.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {plansPageFaqs.map(([q, a]) => (
              <details
                key={q}
                className="group rounded-xl border border-border bg-background/70 px-4 py-3 text-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-1 font-semibold leading-snug">
                  {q}
                  <Plus className="h-4 w-4 shrink-0 text-neon-pink transition group-open:rotate-45" />
                </summary>
                <p className="mt-2 leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="my-12 flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-2xl border border-neon-pink/50 bg-card p-6">
          <div className="flex items-center gap-5">
            <img
              src={portrait}
              alt=""
              className="hidden h-20 w-20 rounded-full object-cover object-[60%_25%] sm:block"
            />
            <div>
              <h3 className="text-2xl font-bold">
                Vamos criar algo incrível para o seu negócio?
              </h3>
              <p className="text-muted-foreground">
                Fale agora com a nossa equipe e receba uma proposta personalizada.
              </p>
            </div>
          </div>
          <a
            href={whatsLink("Olá, NovaesWeb! Gostaria de solicitar um orçamento.")}
            className="flex items-center gap-2.5 rounded-full bg-neon px-7 py-3.5 font-semibold text-primary-foreground shadow-neon"
          >
            <MessageCircle className="h-5 w-5" /> Solicitar orçamento{" "}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

type Plan = (typeof plans)[number];

export function PlanCard({ p }: { p: Plan }) {
  const [tab, setTab] = useState<"inclui" | "pagamento">("inclui");
  const [all, setAll] = useState(false);
  const [withSupport, setWithSupport] = useState(false);
  const [billing, setBilling] = useState<"anual" | "mensal">("mensal");
  const isOneTime = p.monthly === 0;
  const isHighlighted = p.id === "business";
  const I = icons[p.id];
  const items = all ? p.items : p.items.slice(0, 5);
  const q = p.orderQuota;
  const anchoring = getAnnualAnchoring(p);
  const isAnnual = !isOneTime && Boolean(anchoring) && billing === "anual";
  const discountLabel = anchoring
    ? anchoring.discountPercent.toLocaleString("pt-BR", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })
    : null;

  return (
    <article
      id={`plano-${p.id}`}
      className={`group relative scroll-mt-24 flex flex-col rounded-2xl bg-card p-5 sm:p-6 transition duration-200 ${
        isHighlighted
          ? "border-2 border-neon-pink shadow-neon md:-mt-2"
          : "border border-border hover:border-border/80"
      }`}
    >
      <div className="mb-3 min-h-[26px]">
        {isHighlighted && (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-neon px-3 py-1 text-[11px] font-bold tracking-wider text-primary-foreground">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            DESTAQUE PARA DELIVERY
          </span>
        )}
      </div>

      <div className="flex items-center gap-3">
        <I className="h-7 w-7 shrink-0 text-neon-pink" />
        <div>
          <h3 className="text-2xl font-bold">{p.name}</h3>
          <p className="text-xs text-muted-foreground">{p.tag}</p>
        </div>
      </div>

      <div className="mt-4 min-h-[48px]">
        {!isOneTime && anchoring ? (
          <div
            role="group"
            aria-label={`Ciclo de pagamento do plano ${p.label}`}
            className="grid grid-cols-2 gap-1 rounded-full border border-border bg-background/60 p-1 text-xs"
          >
            <button
              type="button"
              aria-pressed={billing === "mensal"}
              onClick={() => setBilling("mensal")}
              className={`min-h-9 rounded-full px-3 py-1 font-semibold transition ${
                billing === "mensal"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Mensal
            </button>
            <button
              type="button"
              aria-pressed={billing === "anual"}
              onClick={() => setBilling("anual")}
              className={`min-h-9 rounded-full px-2.5 py-1 font-semibold transition ${
                billing === "anual"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Anual {discountLabel ? `(-${discountLabel}%)` : ""}
            </button>
          </div>
        ) : (
          <div className="flex h-11 items-center rounded-full border border-border/60 bg-background/40 px-4 text-xs font-medium text-muted-foreground">
            Pagamento único · Sem ciclo mensal obrigatório
          </div>
        )}
      </div>

      <div className="mt-4 border-b border-border/60 pb-4">
        {isOneTime ? (
          <>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-foreground">R$</span>
              <span className="font-display text-4xl font-extrabold text-foreground">{brl(p.setup)}</span>
              <span className="text-xs text-muted-foreground">criação única</span>
            </div>
            <p className="mt-1 text-xs font-semibold text-neon-emerald">
              Sem mensalidade obrigatória · Suporte opcional: R$ {brl(p.optionalSupportMonthly ?? 80)}/mês
            </p>
          </>
        ) : isAnnual && anchoring ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground line-through">
                De R$ {brl(p.monthly)}/mês
              </span>
              <span className="rounded-full border border-neon-emerald/50 bg-neon-emerald/15 px-2.5 py-0.5 text-[11px] font-bold text-neon-emerald">
                Economize {discountLabel}% (R$ {brl(anchoring.savings)}/ano)
              </span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="text-base font-bold text-foreground">R$</span>
              <span
                data-testid={`price-main-${p.id}`}
                className="font-display text-4xl font-extrabold text-foreground"
              >
                {brl(anchoring.equivalentMonthly)}
              </span>
              <span className="text-xs font-medium text-foreground">/mês</span>
            </div>
            <p
              data-testid={`annual-total-${p.id}`}
              className="mt-1 text-xs leading-relaxed text-muted-foreground"
            >
              Total de{" "}
              <strong className="font-semibold text-foreground">
                R$ {brl(anchoring.annualTotal)}
              </strong>{" "}
              cobrado anualmente (12 meses)
            </p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">
              Criação única de R$ {brl(p.setup)} cobrada à parte na implantação
            </p>
          </>
        ) : (
          <>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-foreground">R$</span>
              <span
                data-testid={`price-main-${p.id}`}
                className="font-display text-4xl font-extrabold text-foreground"
              >
                {brl(p.monthly)}
              </span>
              <span className="text-xs text-muted-foreground">/mês</span>
            </div>
            {anchoring && (
              <p className="mt-1 text-xs text-muted-foreground">
                Cobrança mensal recorrente (R$ {brl(anchoring.regularAnnualTotal)} em 12 meses)
              </p>
            )}
            <p className="mt-1 text-xs font-medium text-muted-foreground">
              Criação única de R$ {brl(p.setup)} cobrada à parte na implantação
            </p>
            {anchoring && (
              <p className="mt-1 text-xs font-semibold text-neon-emerald">
                No plano anual sai por R$ {brl(anchoring.equivalentMonthly)}/mês (2 meses grátis)
              </p>
            )}
          </>
        )}
        <p className="mt-2 text-xs text-muted-foreground">
          Prazo estimado: {p.deadline}, após o recebimento dos materiais.
        </p>
      </div>

      {/* Destaque visual das regras de pedidos aceitos e continuidade */}
      <div className="mt-4 rounded-xl border border-border/70 bg-background/60 p-3.5 text-xs">
        <div className="font-semibold text-foreground">
          {(q.includedAcceptedOrders ?? 0) > 0
            ? `${q.includedAcceptedOrders} pedidos aceitos incluídos por mês.`
            : "Site institucional (sem pedidos online)."}
        </div>

        {(q.includedAcceptedOrders ?? 0) > 0 ? (
          <>
            <p className="mt-1 text-muted-foreground">
              {p.id === "business"
                ? "Seu delivery continua recebendo pedidos após atingir a franquia. Cada pedido aceito adicional custa apenas R$ 0,20."
                : "Seu negócio continua recebendo pedidos mesmo após atingir a franquia. Cada pedido aceito adicional custa apenas R$ 0,15."}
            </p>
            <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-neon-emerald/50 bg-neon-emerald/10 px-2.5 py-0.5 text-[11px] font-semibold text-neon-emerald">
              <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
              Sem bloqueio ao atingir a franquia
            </div>
          </>
        ) : (
          <p className="mt-1 text-muted-foreground">
            Ideal para apresentação institucional de serviços com botão para o WhatsApp. Não inclui
            carrinho, checkout ou painel de pedidos.
          </p>
        )}
      </div>

      <details className="mt-3 text-xs text-muted-foreground" open={isOneTime || undefined}>
        <summary className="flex cursor-pointer items-center gap-2 font-semibold text-foreground">
          Não incluído no plano <Plus className="h-4 w-4 shrink-0" />
        </summary>
        <p className="mt-2 leading-5">{p.excludes}</p>
        {p.id === "premium" && (
          <ul className="mt-2 space-y-1 leading-5">
            {separateModules.map((name) => (
              <li key={name}>• {name}</li>
            ))}
          </ul>
        )}
      </details>


      {p.optionalSupportMonthly !== null && (
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 text-sm">
          <input
            type="checkbox"
            checked={withSupport}
            onChange={(event) => setWithSupport(event.target.checked)}
            className="mt-1 h-4 w-4 shrink-0"
          />
          <span>
            <span className="font-semibold">
              Adicionar suporte opcional — R$ {brl(p.optionalSupportMonthly)}/mês
            </span>
            <span className="mt-1 block text-xs text-muted-foreground">
              Contratado separadamente. Não é parcela da criação.
            </span>
          </span>
        </label>
      )}

      <div className="mt-5 grid grid-cols-2 rounded-full border border-border p-1 text-sm">
        {(["inclui", "pagamento"] as const).map((t) => (
          <Button
            variant="ghost"
            key={t}
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`min-h-10 h-auto whitespace-normal rounded-full py-1.5 font-semibold transition ${
              tab === t ? "bg-foreground/15 text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t === "inclui" ? "O que inclui" : "Pagamento"}
          </Button>
        ))}
      </div>

      <div className="mt-4 flex-1">
        {tab === "inclui" ? (
          <>
            <ul className="space-y-2 text-sm">
              {items.map((i) => (
                <li key={i} className="flex items-start gap-2.5 animate-in fade-in">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="link"
              aria-expanded={all}
              onClick={() => setAll(!all)}
              className="mt-3 min-h-11 h-auto px-0 text-sm font-semibold text-neon-pink"
            >
              {all
                ? "Mostrar menos detalhes"
                : `Ver detalhes do plano (+${p.items.length - items.length} recursos)`}
            </Button>
          </>
        ) : (
          <div className="space-y-3 text-sm animate-in fade-in">
            <div className="flex flex-wrap justify-between gap-2 rounded-lg border border-border/60 p-3">
              <span>Na contratação (50% criação)</span>
              <span className="shrink-0 font-bold">R$ {brl(p.setupPayment.upfront)}</span>
            </div>
            <div className="flex flex-wrap justify-between gap-2 rounded-lg border border-border/60 p-3">
              <span>
                {p.setupPayment.remainderDue === "before-publication"
                  ? "Antes da publicação (50% criação)"
                  : "Na entrega (50% criação)"}
              </span>
              <span className="shrink-0 font-bold">R$ {brl(p.setupPayment.remainder)}</span>
            </div>
            {!isOneTime && isAnnual && anchoring ? (
              <div className="flex flex-wrap justify-between gap-2 rounded-lg border border-neon-emerald/60 bg-neon-emerald/5 p-3">
                <span className="font-semibold text-neon-emerald">
                  Anuidade (equivalente a R$ {brl(anchoring.equivalentMonthly)}/mês)
                </span>
                <span className="font-bold text-neon-emerald">R$ {brl(anchoring.annualTotal)}/ano</span>
              </div>
            ) : !isOneTime ? (
              <div className="flex flex-wrap justify-between gap-2 rounded-lg border border-neon-pink p-3">
                <span>Mensalidade ({q.includedAcceptedOrders} pedidos aceitos incl.)</span>
                <span className="font-bold">R$ {brl(p.monthly)}/mês</span>
              </div>
            ) : null}
            {!isOneTime && anchoring && (
              <div className="flex flex-wrap justify-between gap-2 rounded-lg border border-border/60 p-3 text-xs">
                <span className="font-semibold text-foreground">
                  {isAnnual ? "Total cobrado no 1º ano (criação + anual)" : "Total inicial (criação + 1º mês)"}
                </span>
                <span className="font-bold text-neon-pink">
                  R$ {brl(isAnnual ? anchoring.initialTotalAnnual : anchoring.initialTotalMonthly)}
                </span>
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              {isOneTime
                ? "Criação com cobrança única: R$ 315,00 na contratação e R$ 315,00 antes da publicação. Sem pagamento mensal da criação. Suporte opcional contratado separadamente."
                : `Criação é pagamento único. A assinatura começa na ativação do site${isAnnual ? " com renovação anual de R$ " + brl(anchoring?.annualTotal ?? 0) + " após 12 meses" : " (proporcional no 1º mês)"}. Pedidos aceitos excedentes custam R$ ${brl(q.overageOrderPrice ?? 0)} cada e são cobrados no mês seguinte.`}
            </p>
          </div>
        )}
      </div>

      <div className="mt-5 grid gap-2.5">
        <Button
          asChild
          variant={isHighlighted ? "default" : "outline"}
          className={`h-auto min-h-11 whitespace-normal rounded-full py-3 font-semibold ${
            isHighlighted
              ? "bg-neon text-primary-foreground shadow-neon hover:opacity-95"
              : "border border-border bg-transparent text-foreground hover:border-neon-pink/60 hover:text-neon-pink"
          }`}
        >
          <a href={whatsLink(planWhatsMsg(p, withSupport, isAnnual))} target="_blank" rel="noopener noreferrer">
            Solicitar orçamento — {p.label}
            {!isOneTime && anchoring ? ` (${isAnnual ? "Anual" : "Mensal"})` : ""}
            <ArrowRight className="h-4 w-4 shrink-0" />
          </a>
        </Button>
      </div>
    </article>
  );
}
