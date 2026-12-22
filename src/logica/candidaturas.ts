// Regras do painel, separadas da tela.
// Por serem funções "puras" (mesma entrada = mesma saída, sem mexer na tela),
// dá para testar cada uma sozinha no arquivo candidaturas.test.ts.

import { ETAPAS, FORA_DA_ROTA, type Candidatura, type Etapa } from '../tipos'

// Etapas em que o processo acabou: não há mais nada para cobrar.
const ETAPAS_FINAIS: Etapa[] = ['Aceita', ...FORA_DA_ROTA]

export function estaAtiva(c: Candidatura): boolean {
  return !ETAPAS_FINAIS.includes(c.etapa)
}

// Uma candidatura precisa de atenção quando está ativa e a data do
// próximo passo é hoje ou já passou.
// As datas são textos AAAA-MM-DD; nesse formato, comparar texto é o mesmo que comparar datas.
export function precisaAtencao(c: Candidatura, hoje: string): boolean {
  if (!estaAtiva(c) || !c.dataProximoPasso) return false
  return c.dataProximoPasso <= hoje
}

// Lista do que fazer, com o mais atrasado primeiro.
export function pendentes(lista: Candidatura[], hoje: string): Candidatura[] {
  return lista
    .filter((c) => precisaAtencao(c, hoje))
    .sort((a, b) => (a.dataProximoPasso ?? '').localeCompare(b.dataProximoPasso ?? ''))
}

// Quantas candidaturas há em cada etapa (inclui etapas com zero).
export function contarPorEtapa(lista: Candidatura[]): Record<Etapa, number> {
  const contagem = Object.fromEntries(ETAPAS.map((e) => [e, 0])) as Record<Etapa, number>
  for (const c of lista) contagem[c.etapa]++
  return contagem
}

// Dias de atraso entre duas datas AAAA-MM-DD (0 se for hoje).
export function diasDeAtraso(data: string, hoje: string): number {
  const umDia = 24 * 60 * 60 * 1000
  return Math.round((Date.parse(hoje) - Date.parse(data)) / umDia)
}

// Data de hoje no formato AAAA-MM-DD, no fuso do computador de quem abre o site.
export function hojeISO(agora: Date = new Date()): string {
  const ano = agora.getFullYear()
  const mes = String(agora.getMonth() + 1).padStart(2, '0')
  const dia = String(agora.getDate()).padStart(2, '0')
  return `${ano}-${mes}-${dia}`
}

// Texto curto para uma data em relação a hoje: "hoje", "ontem", "há 5 dias", "amanhã", "em 3 dias".
export function tempoRelativo(data: string, hoje: string): string {
  const d = diasDeAtraso(data, hoje)
  if (d === 0) return 'hoje'
  if (d === 1) return 'ontem'
  if (d === -1) return 'amanhã'
  return d > 0 ? `há ${d} dias` : `em ${-d} dias`
}
