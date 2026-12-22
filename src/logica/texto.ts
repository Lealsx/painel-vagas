// Funções de texto usadas pela tela.

import type { Candidatura } from '../tipos'
import { diasDeAtraso, tempoRelativo } from './candidaturas'

// "Teste técnico" -> "teste-tecnico" (para usar no nome da classe CSS).
export function slug(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-')
}

// "enviada há 3 dias". Só diz "enviada" quando a candidatura foi mesmo enviada:
// "Para enviar" ainda não foi, e "Vaga encerrada" pode ter fechado antes do envio.
export function textoEnvio(c: Candidatura, hoje: string): string {
  if (!c.dataEnvio) return 'sem data'
  const quando = tempoRelativo(c.dataEnvio, hoje)
  if (c.etapa === 'Para enviar') return `salva ${quando}`
  if (c.etapa === 'Vaga encerrada') return `registrada ${quando}`
  return `enviada ${quando}`
}

// "Cobrar retorno (em 3 dias)", "(hoje)" ou "(venceu há 2 dias)".
export function textoProximo(c: Candidatura, hoje: string): string {
  if (!c.proximoPasso) return ''
  if (!c.dataProximoPasso) return c.proximoPasso
  const atraso = diasDeAtraso(c.dataProximoPasso, hoje)
  const prazo = atraso > 0 ? `venceu ${tempoRelativo(c.dataProximoPasso, hoje)}` : tempoRelativo(c.dataProximoPasso, hoje)
  return `${c.proximoPasso} (${prazo})`
}

// Título que diz o que está sendo mostrado: tudo, uma etapa e/ou uma busca.
export function tituloLista(filtro: string | null, busca: string, total: number): string {
  const termo = busca.trim()
  const base = filtro ?? (termo ? 'Resultados' : 'Todas as candidaturas')
  return termo ? `${base} para “${termo}” (${total})` : `${base} (${total})`
}
