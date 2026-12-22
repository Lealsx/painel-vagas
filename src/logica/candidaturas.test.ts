// Testes automatizados das regras do painel (rodam com: npm test).
// Cada "it" descreve um comportamento esperado; "expect" confere o resultado.

import { describe, expect, it } from 'vitest'
import type { Candidatura } from '../tipos'
import {
  contarPorEtapa,
  diasDeAtraso,
  estaAtiva,
  hojeISO,
  tempoRelativo,
  pendentes,
  precisaAtencao,
} from './candidaturas'
import { slug, textoEnvio, textoProximo, tituloLista } from './texto'

// Cria uma candidatura de teste, trocando só os campos que interessam.
function cand(extra: Partial<Candidatura>): Candidatura {
  return {
    id: 1,
    empresa: 'Teste',
    cargo: 'Dev Júnior',
    fonte: 'LinkedIn',
    dataEnvio: '2026-12-01',
    etapa: 'Enviada',
    ...extra,
  }
}

describe('estaAtiva', () => {
  it('considera ativa uma candidatura em andamento', () => {
    expect(estaAtiva(cand({ etapa: 'Entrevista RH' }))).toBe(true)
  })
  it('considera encerrada quando aceita, reprovado, sem resposta ou vaga encerrada', () => {
    expect(estaAtiva(cand({ etapa: 'Reprovado' }))).toBe(false)
    expect(estaAtiva(cand({ etapa: 'Aceita' }))).toBe(false)
    expect(estaAtiva(cand({ etapa: 'Sem resposta' }))).toBe(false)
    expect(estaAtiva(cand({ etapa: 'Vaga encerrada' }))).toBe(false)
  })
})

describe('precisaAtencao', () => {
  const hoje = '2026-12-22'
  it('pede atenção quando o próximo passo é hoje ou já passou', () => {
    expect(precisaAtencao(cand({ dataProximoPasso: '2026-12-22' }), hoje)).toBe(true)
    expect(precisaAtencao(cand({ dataProximoPasso: '2026-12-01' }), hoje)).toBe(true)
  })
  it('não pede atenção para datas futuras ou sem data', () => {
    expect(precisaAtencao(cand({ dataProximoPasso: '2026-12-30' }), hoje)).toBe(false)
    expect(precisaAtencao(cand({}), hoje)).toBe(false)
  })
  it('não pede atenção para processos encerrados, mesmo com data vencida', () => {
    expect(precisaAtencao(cand({ etapa: 'Reprovado', dataProximoPasso: '2026-12-01' }), hoje)).toBe(
      false,
    )
  })
})

describe('pendentes', () => {
  it('lista só as que precisam de atenção, da mais atrasada para a mais recente', () => {
    const lista = [
      cand({ id: 1, dataProximoPasso: '2026-12-20' }),
      cand({ id: 2, dataProximoPasso: '2026-12-30' }), // futura: fica de fora
      cand({ id: 3, dataProximoPasso: '2026-12-10' }),
    ]
    expect(pendentes(lista, '2026-12-22').map((c) => c.id)).toEqual([3, 1])
  })
})

describe('contarPorEtapa', () => {
  it('conta cada etapa e mostra zero nas que não têm candidatura', () => {
    const contagem = contarPorEtapa([
      cand({ etapa: 'Enviada' }),
      cand({ etapa: 'Enviada' }),
      cand({ etapa: 'Entrevista RH' }),
    ])
    expect(contagem.Enviada).toBe(2)
    expect(contagem['Entrevista RH']).toBe(1)
    expect(contagem.Proposta).toBe(0)
  })
})

describe('datas', () => {
  it('calcula dias de atraso', () => {
    expect(diasDeAtraso('2026-12-20', '2026-12-22')).toBe(2)
    expect(diasDeAtraso('2026-12-22', '2026-12-22')).toBe(0)
  })
  it('formata a data de hoje como AAAA-MM-DD', () => {
    expect(hojeISO(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
})

describe('slug', () => {
  it('tira acentos e troca espaços por hífen', () => {
    expect(slug('Teste técnico')).toBe('teste-tecnico')
    expect(slug('Em análise')).toBe('em-analise')
  })
})

describe('tempoRelativo', () => {
  it('escreve a distância até hoje em palavras', () => {
    const hoje = '2026-12-22'
    expect(tempoRelativo('2026-12-22', hoje)).toBe('hoje')
    expect(tempoRelativo('2026-12-21', hoje)).toBe('ontem')
    expect(tempoRelativo('2026-12-23', hoje)).toBe('amanhã')
    expect(tempoRelativo('2026-12-01', hoje)).toBe('há 21 dias')
    expect(tempoRelativo('2026-12-25', hoje)).toBe('em 3 dias')
  })
})

describe('textos da lista', () => {
  const hoje = '2026-12-22'
  it('só diz "enviada" quando a candidatura foi enviada', () => {
    expect(textoEnvio(cand({ dataEnvio: '2026-12-19' }), hoje)).toBe('enviada há 3 dias')
    expect(textoEnvio(cand({ etapa: 'Vaga encerrada', dataEnvio: '2026-12-19' }), hoje)).toBe(
      'registrada há 3 dias',
    )
    expect(textoEnvio(cand({ etapa: 'Para enviar', dataEnvio: '2026-12-22' }), hoje)).toBe('salva hoje')
    expect(textoEnvio(cand({ dataEnvio: '' }), hoje)).toBe('sem data')
  })
  it('mostra o prazo do próximo passo e diz quando venceu', () => {
    const passo = (data: string) => cand({ proximoPasso: 'Cobrar', dataProximoPasso: data })
    expect(textoProximo(passo('2026-12-25'), hoje)).toBe('Cobrar (em 3 dias)')
    expect(textoProximo(passo('2026-12-22'), hoje)).toBe('Cobrar (hoje)')
    expect(textoProximo(passo('2026-12-02'), hoje)).toBe('Cobrar (venceu há 20 dias)')
    expect(textoProximo(cand({}), hoje)).toBe('')
  })
  it('o título diz se há filtro ou busca', () => {
    expect(tituloLista(null, '', 17)).toBe('Todas as candidaturas (17)')
    expect(tituloLista(null, 'mamba', 2)).toBe('Resultados para “mamba” (2)')
    expect(tituloLista('Enviada', '', 10)).toBe('Enviada (10)')
    expect(tituloLista('Enviada', 'mamba', 2)).toBe('Enviada para “mamba” (2)')
  })
})
