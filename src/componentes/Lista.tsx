// Lista de candidaturas. Cada linha abre (clique) para mostrar notas, contato, CV e link.

import { useState } from 'react'
import { tempoRelativo } from '../logica/candidaturas'
import { slug } from '../logica/texto'
import { FORA_DA_ROTA, type Candidatura } from '../tipos'

type Props = {
  lista: Candidatura[]
  hoje: string
  busca: string
  aoBuscar: (texto: string) => void
  filtroAtivo: string | null
  aoLimparFiltro: () => void
}

const foraDaRota = (c: Candidatura) => (FORA_DA_ROTA as readonly string[]).includes(c.etapa)

export function Lista({ lista, hoje, busca, aoBuscar, filtroAtivo, aoLimparFiltro }: Props) {
  // Guarda qual linha está aberta (só uma por vez).
  const [aberta, setAberta] = useState<number | null>(null)

  return (
    <section className="lista" aria-labelledby="titulo-lista">
      <div className="lista-topo">
        <h2 id="titulo-lista">
          {filtroAtivo ? `${filtroAtivo} (${lista.length})` : `Todas as candidaturas (${lista.length})`}
        </h2>
        {filtroAtivo && (
          <button type="button" className="limpar" onClick={aoLimparFiltro}>
            Mostrar todas
          </button>
        )}
        <input
          type="search"
          placeholder="Buscar empresa ou cargo"
          aria-label="Buscar empresa ou cargo"
          value={busca}
          onChange={(e) => aoBuscar(e.target.value)}
        />
      </div>

      {lista.length === 0 ? (
        <p className="vazio">Nada encontrado. Tente outro nome ou limpe o filtro.</p>
      ) : (
        <ul>
          {lista.map((c) => {
            const estaAberta = aberta === c.id
            const idDetalhes = `detalhes-${c.id}`
            return (
              <li key={c.id} className={foraDaRota(c) ? 'item encerrado' : 'item'}>
                <button
                  type="button"
                  className="item-resumo"
                  aria-expanded={estaAberta}
                  aria-controls={idDetalhes}
                  onClick={() => setAberta(estaAberta ? null : c.id)}
                >
                  <span className="item-quem">
                    <strong>{c.empresa}</strong>
                    <span>{c.cargo}</span>
                  </span>
                  <span className={`item-etapa etapa-${slug(c.etapa)}`}>{c.etapa}</span>
                  <span className="item-quando">
                    {c.dataEnvio ? `enviada ${tempoRelativo(c.dataEnvio, hoje)}` : 'sem data'}
                  </span>
                  <span className="item-proximo">
                    {c.proximoPasso && c.dataProximoPasso
                      ? `${c.proximoPasso}, ${tempoRelativo(c.dataProximoPasso, hoje)}`
                      : (c.proximoPasso ?? '')}
                  </span>
                </button>

                <div id={idDetalhes} className="item-detalhes" hidden={!estaAberta}>
                  <dl>
                    <div>
                      <dt>Fonte</dt>
                      <dd>{c.fonte}</dd>
                    </div>
                    {c.modalidade && (
                      <div>
                        <dt>Modalidade</dt>
                        <dd>{c.modalidade}</dd>
                      </div>
                    )}
                    {c.nota !== undefined && (
                      <div>
                        <dt>Compatibilidade</dt>
                        <dd>{c.nota} de 100</dd>
                      </div>
                    )}
                    {c.contato && (
                      <div>
                        <dt>Contato</dt>
                        <dd>{c.contato}</dd>
                      </div>
                    )}
                    {c.cvUsado && (
                      <div>
                        <dt>Currículo enviado</dt>
                        <dd>{c.cvUsado}</dd>
                      </div>
                    )}
                  </dl>
                  {c.notas && <p className="item-notas">{c.notas}</p>}
                  {c.link && (
                    <a href={c.link} target="_blank" rel="noopener noreferrer">
                      Abrir a vaga
                    </a>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
