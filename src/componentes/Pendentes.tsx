// "Para hoje": candidaturas ativas com o próximo passo vencendo hoje ou atrasado.

import { diasDeAtraso, tempoRelativo } from '../logica/candidaturas'
import type { Candidatura } from '../tipos'

type Props = { lista: Candidatura[]; hoje: string }

export function Pendentes({ lista, hoje }: Props) {
  return (
    <section className="pendentes" aria-labelledby="titulo-pendentes">
      <h2 id="titulo-pendentes">Para hoje</h2>
      {lista.length === 0 ? (
        <p className="vazio">Nenhum prazo vencido. Bom momento para buscar vagas novas.</p>
      ) : (
        <ul>
          {lista.map((c) => {
            const atrasado = diasDeAtraso(c.dataProximoPasso!, hoje) > 0
            return (
              <li key={c.id}>
                <span className={atrasado ? 'prazo atrasado' : 'prazo'}>
                  {tempoRelativo(c.dataProximoPasso!, hoje)}
                </span>
                <span>
                  {c.proximoPasso ?? 'Próximo passo'} na <strong>{c.empresa}</strong>
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
