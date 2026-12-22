// Cartões no topo: quantas candidaturas há em cada etapa.
// Clicar num cartão filtra a tabela por aquela etapa (clicar de novo tira o filtro).

import { slug } from '../logica/texto'
import { ETAPAS, type Etapa } from '../tipos'

type Props = {
  contagem: Record<Etapa, number>
  filtro: Etapa | null
  aoFiltrar: (etapa: Etapa | null) => void
}

export function Resumo({ contagem, filtro, aoFiltrar }: Props) {
  return (
    <section className="resumo" aria-label="Resumo por etapa">
      {ETAPAS.map((etapa) => (
        <button
          key={etapa}
          type="button"
          className={`cartao etapa-${slug(etapa)}`}
          aria-pressed={filtro === etapa}
          onClick={() => aoFiltrar(filtro === etapa ? null : etapa)}
        >
          <span className="cartao-numero">{contagem[etapa]}</span>
          <span className="cartao-rotulo">{etapa}</span>
        </button>
      ))}
    </section>
  )
}

