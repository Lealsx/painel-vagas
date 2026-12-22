// Lista "o que fazer hoje": candidaturas ativas com o próximo passo vencido.

import { diasDeAtraso } from '../logica/candidaturas'
import type { Candidatura } from '../tipos'

type Props = { lista: Candidatura[]; hoje: string }

export function Pendentes({ lista, hoje }: Props) {
  return (
    <section className="pendentes" aria-labelledby="titulo-pendentes">
      <h2 id="titulo-pendentes">O que fazer agora</h2>
      {lista.length === 0 ? (
        <p className="vazio">Nada pendente. Bom momento para buscar vagas novas.</p>
      ) : (
        <ul>
          {lista.map((c) => {
            const atraso = diasDeAtraso(c.dataProximoPasso!, hoje)
            return (
              <li key={c.id}>
                <strong>{c.proximoPasso ?? 'Próximo passo'}</strong> — {c.empresa} ({c.cargo})
                <span className={atraso > 0 ? 'atraso' : 'hoje'}>
                  {atraso > 0 ? `${atraso} dia${atraso > 1 ? 's' : ''} de atraso` : 'hoje'}
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
