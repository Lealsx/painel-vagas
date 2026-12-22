// De onde vêm os dados do painel (opção A: seus dados reais nunca vão para a internet).
//
// - No seu PC (npm run dev): o plugin do vite.config.ts lê ~/vagas/candidaturas.md,
//   o mesmo arquivo que o plugin vagas-br atualiza. Quando ele muda, o painel recarrega.
// - No site público (build): o módulo abaixo vale null e o painel mostra a demonstração.
//   A checagem de import.meta.env.DEV é uma segunda trava, caso a primeira falhe.

import locais from 'virtual:candidaturas-locais'
import type { Candidatura } from '../tipos'
import { candidaturasDemo } from './demo'

export type Fonte = { candidaturas: Candidatura[]; modoDemo: boolean }

export function carregarDados(): Fonte {
  if (import.meta.env.DEV && locais && locais.length > 0) {
    return { candidaturas: locais, modoDemo: false }
  }
  return { candidaturas: candidaturasDemo, modoDemo: true }
}
