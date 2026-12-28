// precisian-blog/src/lib/cta.ts
// Escada de CTA por intenção do post. Fonte da copy e das regras:
// marketing-os/companies/precisian/Blog/cta/CTA-SYSTEM.md. Mudou lá, muda aqui.
//
// Cada post declara `cta` no front-matter (regua | ficha | demo | newsletter |
// conversa). Sem a chave, vale o padrão por tag/slug de `defaultCta`.

export type CtaName = 'regua' | 'ficha' | 'demo' | 'newsletter' | 'conversa'
export type CtaPosition = 'fim' | 'lateral' | 'topo' | 'meio'
export type CtaLang = 'pt-BR' | 'en'

export const CTA_NAMES: readonly CtaName[] = ['regua', 'ficha', 'demo', 'newsletter', 'conversa']

// 🔴 A Régua de Divergência ainda não existe no site (precisian.io/regua = 404).
// Enquanto REGUA_LIVE for false, `regua` renderiza o interino: em pt-BR, a
// conversa sobre o número que não bate; em en, a demo da operação-modelo.
// Virar para true quando a rota subir.
export const REGUA_LIVE = false

const AGENDA = 'https://cal.com/martucci/precisian'
// WhatsApp do comercial: cotação nos comparativos em pt-BR (28/12/2026).
const WHATSAPP = 'https://wa.me/551151947870'

export interface CtaButton {
  key: string
  label: string
  href: string
  external?: boolean
}

export interface ResolvedCta {
  name: CtaName
  title: string
  line: string
  buttons: CtaButton[]
  // Frase com o segundo link (agenda do Rodrigo), só pt-BR, só regua/ficha, só no fim.
  secondary?: string
}

const DEST: Record<CtaLang, Record<CtaName, CtaButton[]>> = {
  'pt-BR': {
    regua: REGUA_LIVE
      ? [{ key: 'regua', label: 'Medir a divergência', href: 'https://precisian.io/regua' }]
      : [{ key: 'diagnostico', label: 'Contar meu caso', href: 'https://precisian.io/contato#diagnostico' }],
    // Sem preço no blog desde 26/12/2026: o comparativo leva à cotação no WhatsApp.
    ficha: [{ key: 'whatsapp', label: 'Pedir cotação no WhatsApp', href: WHATSAPP, external: true }],
    demo: [{ key: 'demo', label: 'Abrir a demonstração', href: 'https://precisian.io/demonstracao' }],
    newsletter: [{ key: 'newsletter', label: 'Receber a newsletter', href: 'https://precisian.io/newsletter' }],
    conversa: [{ key: 'agenda', label: 'Abrir a agenda', href: AGENDA, external: true }],
  },
  en: {
    regua: REGUA_LIVE
      ? [{ key: 'regua', label: 'Measure the gap', href: 'https://precisian.io/en/divergence-check' }]
      : [{ key: 'demo', label: 'Open the live demo', href: 'https://precisian.io/en/demo' }],
    ficha: [{ key: 'ficha', label: 'Request the spec sheet', href: 'https://precisian.io/en/contact#diagnostico' }],
    demo: [{ key: 'demo', label: 'Open the live demo', href: 'https://precisian.io/en/demo' }],
    newsletter: [{ key: 'newsletter', label: 'Get the newsletter', href: 'https://precisian.io/en/newsletter' }],
    conversa: [{ key: 'agenda', label: 'Open the calendar', href: AGENDA, external: true }],
  },
}

const COPY: Record<CtaLang, Record<CtaName, { title: string; line: string }>> = {
  'pt-BR': {
    regua: REGUA_LIVE
      ? {
          title: 'Quanto o seu número não bate?',
          line: 'Faturamento do ERP num lado, receita que Meta, Google e TikTok declaram no outro. A Régua devolve a diferença em reais e em vezes.',
        }
      : {
          title: 'Qual número não bate na sua operação?',
          line: 'Conte onde a diferença aparece: loja, GA4, ERP ou mídia. A conversa começa por ela, sem compromisso de contrato.',
        },
    ficha: {
      title: 'Quanto custa a Precisian na sua operação?',
      line: 'Peça uma cotação ao comercial pelo WhatsApp: +55 11 5194-7870.',
    },
    demo: {
      title: 'Veja a IA respondendo sobre dado definido',
      line: 'A demonstração roda sobre uma operação-modelo de varejo, com dado simulado. Pergunte o que este post discute e veja de onde sai cada número.',
    },
    newsletter: {
      title: 'Uma edição a cada quinze dias',
      line: 'Dado e IA para quem decide com número: o que mudou, o que quebrou e o que a pesquisa da Precisian mediu. Às quintas.',
    },
    conversa: {
      title: 'Falar direto sobre o seu caso',
      line: 'Sem compromisso de contrato, mas sem promessa de resposta em 30 minutos também.',
    },
  },
  en: {
    regua: REGUA_LIVE
      ? {
          title: 'How far off is your number?',
          line: 'ERP revenue on one side, what Meta, Google and TikTok claim on the other. The check returns the gap in dollars and in multiples.',
        }
      : {
          title: 'See this question answered on a model operation',
          line: 'The demo runs on a model retail operation with simulated data. Ask it this article’s question.',
        },
    ficha: {
      title: 'What Precisian includes',
      line: 'The spec sheet covers connectors, semantic layer, MCP, API and per-client isolation.',
    },
    demo: {
      title: 'See AI answer from defined metrics',
      line: 'The demo runs on a model retail operation with simulated data. Ask what this article discusses and see where each number comes from.',
    },
    newsletter: {
      title: 'One issue every two weeks',
      line: 'Data and AI for people who decide with numbers: what changed, what broke and what Precisian’s research measured. Thursdays.',
    },
    conversa: {
      title: 'Talk about your case',
      line: 'No contract commitment, and no promise of an answer in 30 minutes either.',
    },
  },
}

const SECONDARY: Record<CtaLang, string> = {
  'pt-BR': `Se preferir falar direto sobre o seu caso, <a href="${AGENDA}" rel="noopener" target="_blank" data-cta-button="agenda">a agenda está aberta</a>, sem compromisso de contrato, mas sem promessa de resposta em 30 minutos também.`,
  en: '',
}

const FICHA_SLUG = /-ou-|-vs-|alternativ|melhores|^best-|build-vs|construir-ou|pricing|cdp-para|cdp-ou|plataformas-de|ferramentas-de|consultorias/
const REGUA_TAGS = ['divergencia-de-dados', 'ga4', 'pix', 'vtex', 'marketplace', 'tracking', 'atribuicao', 'data-discrepancy', 'attribution']
const DEMO_TAGS = ['mcp', 'dados-para-ia', 'seguranca', 'seguranca-de-dados', 'governanca', 'auditoria', 'lgpd', 'ai-data-access', 'governance', 'security']

/**
 * Padrão por slug/tag quando o post não declara `cta` (CTA-SYSTEM.md §1).
 * Em pt-BR, post técnico de MCP e governança leva à newsletter: quem lê está
 * estudando, e a demonstração não é o próximo passo dele.
 */
export function defaultCta(slug: string, tags: readonly string[], lang: CtaLang = 'pt-BR'): CtaName {
  const t = new Set(tags)
  if (FICHA_SLUG.test(slug) || t.has('build-vs-buy')) return 'ficha'
  if (REGUA_TAGS.some((x) => t.has(x))) return 'regua'
  if (lang === 'en' && DEMO_TAGS.some((x) => t.has(x))) return 'demo'
  return 'newsletter'
}

/**
 * Marca o post e a posição num parâmetro próprio, `origem=blog.<slug>.<posição>`.
 * Não usa UTM: blog e site são o mesmo domínio, e UTM em link interno abre outra
 * origem no GA4 e apaga a busca que trouxe o leitor. A agenda fica limpa. No
 * WhatsApp, o post vai na mensagem já escrita, que é o que o comercial lê.
 */
export function withOrigin(href: string, slug: string, position: CtaPosition): string {
  if (href.startsWith(AGENDA)) return href
  if (href.startsWith(WHATSAPP)) {
    const text = `Olá! Quero uma cotação da Precisian. Vim do post ${slug}.`
    return `${WHATSAPP}?text=${encodeURIComponent(text)}`
  }
  const u = new URL(href)
  u.searchParams.set('origem', `blog.${slug}.${position}`)
  return u.toString()
}

export interface CtaPostData {
  slug: string
  tags: readonly string[]
  cta?: CtaName
  ctaHook?: string
}

export function resolveCta(data: CtaPostData, lang: CtaLang, position: CtaPosition): ResolvedCta {
  const name: CtaName = data.cta ?? defaultCta(data.slug, data.tags, lang)
  const copy = COPY[lang][name]
  const buttons = DEST[lang][name].map((b) => ({ ...b, href: withOrigin(b.href, data.slug, position) }))
  const secondary =
    lang === 'pt-BR' && position === 'fim' && (name === 'regua' || name === 'ficha') && SECONDARY[lang]
      ? SECONDARY[lang]
      : undefined
  return { name, title: copy.title, line: data.ctaHook ?? copy.line, buttons, secondary }
}
