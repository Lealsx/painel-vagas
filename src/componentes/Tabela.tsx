// Tabela com todas as candidaturas, com busca por empresa ou cargo.

import { slug } from '../logica/texto'
import type { Candidatura } from '../tipos'

type Props = {
  lista: Candidatura[]
  busca: string
  aoBuscar: (texto: string) => void
}

// Mostra AAAA-MM-DD como DD/MM/AAAA.
const dataBR = (iso?: string) => (iso ? iso.split('-').reverse().join('/') : '—')

export function Tabela({ lista, busca, aoBuscar }: Props) {
  return (
    <section className="tabela" aria-labelledby="titulo-tabela">
      <div className="tabela-topo">
        <h2 id="titulo-tabela">Candidaturas ({lista.length})</h2>
        <input
          type="search"
          placeholder="Buscar empresa ou cargo…"
          aria-label="Buscar empresa ou cargo"
          value={busca}
          onChange={(e) => aoBuscar(e.target.value)}
        />
      </div>
      <div className="rolagem">
        <table>
          <thead>
            <tr>
              <th>Nota</th>
              <th>Empresa</th>
              <th>Cargo</th>
              <th>Local</th>
              <th>Fonte</th>
              <th>Enviada</th>
              <th>Etapa</th>
              <th>Próximo passo</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((c) => (
              <tr key={c.id}>
                <td className="nota">{c.nota ?? '—'}</td>
                <td>{c.empresa}</td>
                <td>{c.cargo}</td>
                <td>
                  {c.local} · {c.modalidade}
                </td>
                <td>{c.fonte}</td>
                <td>{dataBR(c.dataEnvio)}</td>
                <td>
                  <span className={`etiqueta etapa-${slug(c.etapa)}`}>{c.etapa}</span>
                </td>
                <td>
                  {c.proximoPasso ? `${c.proximoPasso} (${dataBR(c.dataProximoPasso)})` : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {lista.length === 0 && <p className="vazio">Nenhuma candidatura encontrada.</p>}
      </div>
    </section>
  )
}
