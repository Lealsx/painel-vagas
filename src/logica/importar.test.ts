// Testes do leitor do candidaturas.md. Os dados abaixo são fictícios.

import { describe, expect, it } from 'vitest'
import { importarCandidaturas, linkSeguro, normalizarEtapa } from './importar'

const ARQUIVO = `# Candidaturas

| # | Empresa | Cargo | País | Fonte | Link | Data | Etapa | Próximo passo | Data do próximo passo | Contato | CV usado | Notas |
|---|---------|-------|------|-------|------|------|-------|---------------|-----------------------|---------|----------|-------|
| 1 | Nuvem Azul | Dev Júnior | Brasil | LinkedIn | https://exemplo.com/vaga/1 | 2026-12-01 | Enviada | Cobrar retorno | 2026-12-08 | — | cv.pdf | Nota 85. Remoto, CLT. |
| 2 | Porto Labs | Estágio | Brasil | Gupy | javascript:alert(1) | 2026-12-02 | entrevista tecnica | — | — | Ana (RH) | — | Presencial em Santos. |
| 3 | Maré Alta | Trainee | Brasil | Catho | — | 2026-12-03 | Etapa inventada | — | — | — | — | — |
`

describe('importarCandidaturas', () => {
  const lista = importarCandidaturas(ARQUIVO)

  it('lê uma candidatura por linha da tabela', () => {
    expect(lista.map((c) => c.empresa)).toEqual(['Nuvem Azul', 'Porto Labs', 'Maré Alta'])
  })

  it('preenche os campos e tira nota e modalidade das notas', () => {
    expect(lista[0]).toMatchObject({
      id: 1,
      cargo: 'Dev Júnior',
      fonte: 'LinkedIn',
      dataEnvio: '2026-12-01',
      etapa: 'Enviada',
      dataProximoPasso: '2026-12-08',
      cvUsado: 'cv.pdf',
      nota: 85,
      modalidade: 'Remoto',
    })
  })

  it('trata "—" como campo vazio', () => {
    expect(lista[1].proximoPasso).toBeUndefined()
    expect(lista[1].dataProximoPasso).toBeUndefined()
  })

  it('reconhece a etapa mesmo sem acento ou com outra caixa', () => {
    expect(lista[1].etapa).toBe('Entrevista técnica')
    expect(lista[1].modalidade).toBe('Presencial')
  })

  it('descarta links que não são http(s)', () => {
    expect(lista[1].link).toBeUndefined()
    expect(lista[0].link).toBe('https://exemplo.com/vaga/1')
  })

  it('mantém etapa desconhecida como Enviada e registra o texto original nas notas', () => {
    expect(lista[2].etapa).toBe('Enviada')
    expect(lista[2].notas).toContain('Etapa inventada')
  })

  it('devolve lista vazia se não houver tabela', () => {
    expect(importarCandidaturas('# Nada aqui')).toEqual([])
  })
})

describe('modalidade', () => {
  const comNotas = (notas: string) =>
    importarCandidaturas(`| # | Empresa | Etapa | Notas |\n|---|---|---|---|\n| 1 | X | Enviada | ${notas} |`)[0]
      .modalidade
  it('presencial e home office na mesma nota contam como híbrido', () => {
    expect(comNotas('presencial: sim; home office: sim')).toBe('Híbrido')
  })
  it('reconhece cada modalidade sozinha', () => {
    expect(comNotas('100% remoto, CLT')).toBe('Remoto')
    expect(comNotas('100% presencial em Santos')).toBe('Presencial')
    expect(comNotas('híbrido 3x/semana')).toBe('Híbrido')
    expect(comNotas('sem informação')).toBeUndefined()
  })
})

describe('linkSeguro e normalizarEtapa', () => {
  it('aceita só http e https', () => {
    expect(linkSeguro('https://a.com')).toBe('https://a.com/')
    expect(linkSeguro('data:text/html,oi')).toBeUndefined()
    expect(linkSeguro('não é link')).toBeUndefined()
  })
  it('devolve undefined para etapa que não existe', () => {
    expect(normalizarEtapa('Sem resposta')).toBe('Sem resposta')
    expect(normalizarEtapa('qualquer')).toBeUndefined()
  })
})
