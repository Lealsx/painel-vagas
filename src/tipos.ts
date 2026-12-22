// Tipos do painel: o "formato" de cada informação.
// O TypeScript usa isso para avisar, já no editor, se algum campo estiver errado ou faltando.

// Etapas possíveis de uma candidatura, na ordem em que normalmente acontecem.
export const ETAPAS = [
  'Enviada',
  'Em análise',
  'Entrevista',
  'Teste técnico',
  'Proposta',
  'Contratado',
  'Reprovado',
  'Vaga encerrada',
] as const

// Etapa = um dos textos da lista acima (e nenhum outro).
export type Etapa = (typeof ETAPAS)[number]

export type Modalidade = 'Remoto' | 'Híbrido' | 'Presencial'

export type Candidatura = {
  id: number
  empresa: string
  cargo: string
  local: string
  modalidade: Modalidade
  fonte: string // onde a vaga foi achada (LinkedIn, Gupy...)
  dataEnvio: string // formato AAAA-MM-DD
  etapa: Etapa
  proximoPasso?: string // o "?" quer dizer que o campo é opcional
  dataProximoPasso?: string // formato AAAA-MM-DD
  nota?: number // compatibilidade de 0 a 100
}
