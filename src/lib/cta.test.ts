// precisian-blog/src/lib/cta.test.ts
import { describe, it, expect } from 'vitest'
import { defaultCta, withOrigin, resolveCta, REGUA_LIVE } from './cta'

describe('defaultCta', () => {
  it('comparativo pelo slug vira ficha', () => {
    expect(defaultCta('precisian-ou-windsor-ai', ['comparativo'])).toBe('ficha')
    expect(defaultCta('best-etl-tools-for-marketing-data', ['etl'])).toBe('ficha')
    expect(defaultCta('construir-ou-contratar-data-lake', [])).toBe('ficha')
  })
  it('divergência de dado vira regua', () => {
    expect(defaultCta('vtex-ga4-nao-batem', ['vtex', 'ga4'])).toBe('regua')
    expect(defaultCta('shopify-ga4-revenue-mismatch', ['data-discrepancy'])).toBe('regua')
  })
  it('agente / MCP / governança vira newsletter em pt-BR e demo em en', () => {
    expect(defaultCta('isolamento-por-cliente-mcp', ['mcp'])).toBe('newsletter')
    expect(defaultCta('ai-data-governance', ['governance'], 'en')).toBe('demo')
  })
  it('âncora sem tag especial vira newsletter', () => {
    expect(defaultCta('camada-semantica', ['camada-semantica'])).toBe('newsletter')
  })
  it('front-matter explícito vence a heurística', () => {
    const r = resolveCta({ slug: 'camada-semantica', tags: [], cta: 'demo' }, 'pt-BR', 'fim')
    expect(r.name).toBe('demo')
  })
})

describe('withOrigin', () => {
  it('marca post e posição sem usar UTM', () => {
    const href = withOrigin('https://precisian.io/contato', 'precisian-ou-nekt', 'lateral')
    expect(new URL(href).searchParams.get('origem')).toBe('blog.precisian-ou-nekt.lateral')
    expect(href).not.toContain('utm_')
  })
  it('preserva o fragmento #diagnostico', () => {
    const href = withOrigin('https://precisian.io/contato#diagnostico', 'x', 'fim')
    expect(href.endsWith('#diagnostico')).toBe(true)
    expect(href).toContain('origem=blog.x.fim')
  })
  it('não toca o link da agenda', () => {
    const agenda = 'https://cal.com/martucci/precisian'
    expect(withOrigin(agenda, 'x', 'fim')).toBe(agenda)
  })
  it('no WhatsApp, leva o post na mensagem', () => {
    const u = new URL(withOrigin('https://wa.me/551151947870', 'precisian-ou-nekt', 'fim'))
    expect(u.searchParams.get('text')).toContain('precisian-ou-nekt')
    expect(u.searchParams.has('origem')).toBe(false)
  })
})

describe('resolveCta', () => {
  it('comparativo em pt-BR pede cotação no WhatsApp; em en, segue no formulário', () => {
    const pt = resolveCta({ slug: 's', tags: [], cta: 'ficha' }, 'pt-BR', 'lateral')
    expect(pt.buttons[0].href).toContain('https://wa.me/551151947870?text=')
    expect(pt.buttons[0].external).toBe(true)
    expect(resolveCta({ slug: 's', tags: [], cta: 'ficha' }, 'en', 'fim').buttons[0].href).toContain('/en/contact')
  })
  it('post en nunca aponta para a agenda do Rodrigo', () => {
    for (const cta of ['regua', 'ficha', 'demo', 'newsletter'] as const) {
      const r = resolveCta({ slug: 's', tags: [], cta }, 'en', 'fim')
      expect(r.secondary).toBeUndefined()
      for (const b of r.buttons) expect(b.href).not.toContain('cal.com')
    }
  })
  it('segundo link (agenda) só em pt-BR, só regua/ficha, só no fim', () => {
    expect(resolveCta({ slug: 's', tags: [], cta: 'regua' }, 'pt-BR', 'fim').secondary).toContain('cal.com/martucci')
    expect(resolveCta({ slug: 's', tags: [], cta: 'ficha' }, 'pt-BR', 'fim').secondary).toContain('cal.com/martucci')
    expect(resolveCta({ slug: 's', tags: [], cta: 'demo' }, 'pt-BR', 'fim').secondary).toBeUndefined()
    expect(resolveCta({ slug: 's', tags: [], cta: 'regua' }, 'pt-BR', 'lateral').secondary).toBeUndefined()
  })
  it('regua leva à conversa enquanto a Régua não existe', () => {
    const r = resolveCta({ slug: 's', tags: [], cta: 'regua' }, 'pt-BR', 'fim')
    const esperado = REGUA_LIVE ? 'precisian.io/regua' : '#diagnostico'
    expect(r.buttons[0].href).toContain(esperado)
  })
  it('ctaHook substitui a linha padrão', () => {
    const r = resolveCta({ slug: 's', tags: [], cta: 'demo', ctaHook: 'Linha do post.' }, 'en', 'fim')
    expect(r.line).toBe('Linha do post.')
  })
  it('nunca usa as palavras proibidas', () => {
    for (const lang of ['pt-BR', 'en'] as const)
      for (const cta of ['regua', 'ficha', 'demo', 'newsletter', 'conversa'] as const) {
        const r = resolveCta({ slug: 's', tags: [], cta }, lang, 'fim')
        const texto = `${r.title} ${r.line} ${r.buttons.map((b) => b.label).join(' ')}`.toLowerCase()
        expect(texto).not.toMatch(/gratuito|grátis|\bfree\b|dashboard|especialista/)
      }
  })
})
