# NovaesWeb — Site oficial

Site institucional da **NovaesWeb — Soluções Digitais**: sites profissionais,
delivery próprio sem comissão por venda e sistemas sob medida.

O endereço publicado é [https://novaesweb.site](https://novaesweb.site).

Tema escuro neon (violeta e rosa), fontes Outfit e Figtree, feito para levar o
visitante direto para uma conversa no WhatsApp.

## Páginas

| Endereço | O que tem |
| --- | --- |
| `/` | Apresentação, problemas e soluções, serviços, demonstrações, destaque do Pro e contato |
| `/servicos` | Sites, delivery, sistemas, identidade visual, redes sociais e WhatsApp API |
| `/planos` | Start, Pro, Premium e Empresarial, franquia de pedidos, comparativo e condições |
| `/comparativo` | Site próprio versus marketplaces e plataformas de link |
| `/quem-somos` | Apresentação, segmentos, planos e contato |
| `/sobre` | Redireciona para `/quem-somos` |
| `/contato` | WhatsApp, formulário de lead e dúvidas gerais |
| `/termos`, `/privacidade`, `/reembolso` | Documentos legais com URL própria |

## Onde ficam os textos e valores

- `src/data/site.ts` — domínio oficial, logo e imagem de compartilhamento
- `src/data/plans.ts` — WhatsApp, planos-base, adicionais e dúvidas de planos
- `src/data/commercial-plans.ts` — apresentação comercial da página `/planos`
- `src/data/faqs.ts` — dúvidas gerais
- `src/data/legal.ts` — termos, privacidade e reembolso

O número de contato oficial fica em `WHATS_NUMBER` (`src/data/plans.ts`).

## Rodar no computador

```sh
git clone https://github.com/Novaesweb/novaesweb.git
cd novaesweb
npm install
npm run dev
```

Abra `http://localhost:8080`.

Testes: `npm test`

## Publicação

O site publicado fica em `novaesweb.site`. `novaesweb.vercel.app` ainda pode
mostrar uma versão antiga e não deve ser usado como endereço oficial.

O formulário de contato grava cadastros no backend. Sem `VITE_SUPABASE_URL` e
`VITE_SUPABASE_PUBLISHABLE_KEY` o restante do site funciona e o formulário avisa
que não foi possível enviar.

## Feito com

- TanStack Start (React 19 + TypeScript)
- Vite e Tailwind CSS
