// A rota: as etapas do processo como paradas numa linha, com quantas candidaturas
// estão em cada uma. Clicar numa parada filtra a lista; clicar de novo tira o filtro.
// Embaixo, as etapas "fora da rota" (processos que terminaram sem chegar ao fim).

import { FORA_DA_ROTA, ROTA, type Etapa } from '../tipos'

type Props = {
  contagem: Record<Etapa, number>
  filtro: Etapa | null
  aoFiltrar: (etapa: Etapa | null) => void
}

// Nomes curtos para caber embaixo das paradas.
const CURTO: Partial<Record<Etapa, string>> = {
  'Triagem/teste': 'Triagem',
  'Entrevista RH': 'RH',
  'Entrevista técnica': 'Técnica',
  'Entrevista final': 'Final',
}

export function Rota({ contagem, filtro, aoFiltrar }: Props) {
  const alternar = (etapa: Etapa) => aoFiltrar(filtro === etapa ? null : etapa)

  return (
    <nav className="rota" aria-label="Etapas do processo">
      <div className="rota-trilho">
        <ol className="rota-linha">
          {ROTA.map((etapa) => (
            <li key={etapa} className={contagem[etapa] > 0 ? 'parada ocupada' : 'parada'}>
              <button
                type="button"
                aria-pressed={filtro === etapa}
                aria-label={`${etapa}: ${contagem[etapa]}`}
                onClick={() => alternar(etapa)}
              >
                <span className="parada-numero">{contagem[etapa]}</span>
                <span className="parada-ponto" aria-hidden="true" />
                <span className="parada-nome">{CURTO[etapa] ?? etapa}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <p className="fora-da-rota">
        <span>Saíram da rota:</span>
        {FORA_DA_ROTA.map((etapa) => (
          <button
            key={etapa}
            type="button"
            aria-pressed={filtro === etapa}
            onClick={() => alternar(etapa)}
          >
            {etapa} <strong>{contagem[etapa]}</strong>
          </button>
        ))}
      </p>
    </nav>
  )
}
