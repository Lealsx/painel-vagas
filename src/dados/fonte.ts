// De onde vêm os dados do painel (opção A: seus dados reais nunca vão para a internet).
//
// - No site público (build de produção): SEMPRE os dados fictícios de demo.ts.
// - No seu PC (npm run dev): se existir o arquivo src/dados/minhas-candidaturas.local.json,
//   o painel usa ele. Esse arquivo é bloqueado pelo .gitignore, então não vai para o GitHub
//   nem para a Vercel.
//
// import.meta.env.DEV é "true" só no npm run dev. No build, o Vite troca por "false"
// e o código do bloco abaixo é removido do site final (conferido no teste de build).

import type { Candidatura } from '../tipos'
import { candidaturasDemo } from './demo'

export type Fonte = { candidaturas: Candidatura[]; modoDemo: boolean }

export async function carregarDados(): Promise<Fonte> {
  if (import.meta.env.DEV) {
    const locais = import.meta.glob<Candidatura[]>('./minhas-candidaturas.local.json', {
      import: 'default',
    })
    const carregar = Object.values(locais)[0]
    if (carregar) return { candidaturas: await carregar(), modoDemo: false }
  }
  return { candidaturas: candidaturasDemo, modoDemo: true }
}
