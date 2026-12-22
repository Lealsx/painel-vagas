// Lê a tabela do candidaturas.md (gerado pelo plugin vagas-br) e transforma em Candidatura[].
// Função pura: recebe o texto do arquivo e devolve os dados. Não lê disco nem rede,
// por isso dá para testar com qualquer texto (ver importar.test.ts).

import { ETAPAS, type Candidatura, type Etapa, type Modalidade } from '../tipos.ts'

// Nome da coluna no arquivo -> campo no painel.
const COLUNAS: Record<string, keyof Candidatura | 'numero'> = {
  '#': 'numero',
  empresa: 'empresa',
  cargo: 'cargo',
  fonte: 'fonte',
  link: 'link',
  data: 'dataEnvio',
  etapa: 'etapa',
  'próximo passo': 'proximoPasso',
  'data do próximo passo': 'dataProximoPasso',
  contato: 'contato',
  'cv usado': 'cvUsado',
  notas: 'notas',
}

const VAZIO = new Set(['', '—', '-', 'não informado', 'não informada'])

// Divide "| a | b | c |" em ["a", "b", "c"].
function celulas(linha: string): string[] {
  return linha
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim())
}

const ehSeparador = (linha: string) => /^\|?\s*:?-{3,}/.test(linha.trim())

// Só aceita links web. Um link "javascript:..." no arquivo poderia rodar código ao ser clicado.
export function linkSeguro(texto?: string): string | undefined {
  if (!texto) return undefined
  try {
    const url = new URL(texto)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined
  } catch {
    return undefined
  }
}

const ehData = (t?: string) => (t && /^\d{4}-\d{2}-\d{2}$/.test(t) ? t : undefined)

// Acha a etapa ignorando maiúsculas e acentos ("entrevista tecnica" = "Entrevista técnica").
export function normalizarEtapa(texto: string): Etapa | undefined {
  const chave = (s: string) =>
    s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
  return ETAPAS.find((e) => chave(e) === chave(texto))
}

// As notas do plugin costumam trazer "Nota 85." e a modalidade ("Remoto", "híbrido"...).
function notaDasNotas(notas?: string): number | undefined {
  const m = notas?.match(/\bNota (\d{1,3})\b/)
  return m ? Number(m[1]) : undefined
}

function modalidadeDasNotas(notas?: string): Modalidade | undefined {
  if (!notas) return undefined
  const hibrido = /h[íi]brido/i.test(notas)
  const remoto = /\bremoto\b|home office/i.test(notas)
  const presencial = /presencial/i.test(notas)
  // Presencial e remoto citados juntos (ex.: "presencial: sim; home office: sim") = híbrido.
  if (hibrido || (remoto && presencial)) return 'Híbrido'
  if (remoto) return 'Remoto'
  if (presencial) return 'Presencial'
  return undefined
}

export function importarCandidaturas(texto: string): Candidatura[] {
  const linhas = texto.split('\n').filter((l) => l.trim().startsWith('|'))
  const iCabecalho = linhas.findIndex((l) => /\bempresa\b/i.test(l))
  if (iCabecalho === -1) return []

  const cabecalho = celulas(linhas[iCabecalho]).map((c) => COLUNAS[c.toLowerCase()])
  const resultado: Candidatura[] = []

  for (const linha of linhas.slice(iCabecalho + 1)) {
    if (ehSeparador(linha)) continue
    const valores = celulas(linha)
    const bruto: Partial<Record<string, string>> = {}
    cabecalho.forEach((campo, i) => {
      const v = valores[i]
      if (campo && v !== undefined && !VAZIO.has(v.toLowerCase())) bruto[campo] = v
    })
    if (!bruto.empresa) continue

    const etapa = normalizarEtapa(bruto.etapa ?? '')
    const notas = etapa
      ? bruto.notas
      : [bruto.notas, `Etapa no arquivo: "${bruto.etapa ?? 'vazia'}".`].filter(Boolean).join(' ')

    resultado.push({
      id: Number(bruto.numero) || resultado.length + 1,
      empresa: bruto.empresa,
      cargo: bruto.cargo ?? 'Cargo não informado',
      fonte: bruto.fonte ?? 'Fonte não informada',
      dataEnvio: ehData(bruto.dataEnvio) ?? '',
      etapa: etapa ?? 'Enviada',
      modalidade: modalidadeDasNotas(bruto.notas),
      link: linkSeguro(bruto.link),
      proximoPasso: bruto.proximoPasso,
      dataProximoPasso: ehData(bruto.dataProximoPasso),
      contato: bruto.contato,
      cvUsado: bruto.cvUsado,
      notas,
      nota: notaDasNotas(bruto.notas),
    })
  }
  return resultado
}
