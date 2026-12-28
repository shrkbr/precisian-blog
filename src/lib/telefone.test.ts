import { describe, it, expect } from 'vitest'
import { normalizarTelefone } from './telefone'

describe('normalizarTelefone', () => {
  it('em português completa com 55 só o número brasileiro', () => {
    for (const [entra, sai] of [
      ['(11) 91234-5678', '+5511912345678'], ['+55 11 91234-5678', '+5511912345678'],
      ['(55) 99123-4567', '+5555991234567'], ['+1 212 555 0123', '+12125550123'],
      ['912345678', null], ['', null],
    ] as const) expect(normalizarTelefone(entra, true)).toBe(sai)
  })
  it('em inglês pede o código do país', () => {
    expect(normalizarTelefone('212 555 0123', false)).toBeNull()
    expect(normalizarTelefone('+1 212 555 0123', false)).toBe('+12125550123')
  })
})
