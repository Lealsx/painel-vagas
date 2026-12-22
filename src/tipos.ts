// Tipos do painel: o "formato" de cada informação.
// O TypeScript usa isso para avisar, já no editor, se algum campo estiver errado ou faltando.

// A rota: etapas de um processo seletivo, na ordem em que acontecem.
// São os mesmos nomes usados pelo plugin vagas-br no candidaturas.md.
export const ROTA = [
  'Para enviar',
  'Enviada',
  'Triagem/teste',
  'Entrevista RH',
  'Entrevista técnica',
  'Entrevista final',
  'Proposta',
  'Aceita',
] as const

// Fora da rota: o processo terminou sem chegar ao fim.
export const FORA_DA_ROTA = ['Reprovado', 'Sem resposta', 'Recusada por mim', 'Vaga encerrada'] as const

export const ETAPAS = [...ROTA, ...FORA_DA_ROTA] as const

// Etapa = um dos textos das listas acima (e nenhum outro).
export type Etapa = (typeof ETAPAS)[number]

export type Modalidade = 'Remoto' | 'Híbrido' | 'Presencial'

export type Candidatura = {
  id: number
  empresa: string
  cargo: string
  fonte: string // onde a vaga foi achada (LinkedIn, Gupy...)
  dataEnvio: string // formato AAAA-MM-DD
  etapa: Etapa
  // O "?" quer dizer que o campo é opcional.
  modalidade?: Modalidade
  link?: string
  proximoPasso?: string
  dataProximoPasso?: string // formato AAAA-MM-DD
  contato?: string
  cvUsado?: string
  notas?: string
  nota?: number // compatibilidade de 0 a 100
}
