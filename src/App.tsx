// Componente principal: carrega os dados e junta as partes da tela.

import { useMemo, useState } from 'react'
import { Lista } from './componentes/Lista'
import { Pendentes } from './componentes/Pendentes'
import { Rota } from './componentes/Rota'
import { carregarDados } from './dados/fonte'
import { contarPorEtapa, estaAtiva, hojeISO, pendentes } from './logica/candidaturas'
import type { Etapa } from './tipos'

// Os dados já chegam prontos (do candidaturas.md ou da demonstração).
const dados = carregarDados()

// "terça-feira, 22 de dezembro"
const dataPorExtenso = new Intl.DateTimeFormat('pt-BR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
}).format(new Date())

export default function App() {
  // useState guarda valores que, quando mudam, fazem a tela se atualizar.
  const [filtro, setFiltro] = useState<Etapa | null>(null)
  const [busca, setBusca] = useState('')

  const hoje = hojeISO()
  const todas = dados.candidaturas
  const paraHoje = pendentes(todas, hoje)
  const ativas = todas.filter(estaAtiva).length

  // useMemo evita refazer o filtro a cada renderização se nada mudou.
  const visiveis = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return todas
      .filter((c) => !filtro || c.etapa === filtro)
      .filter((c) => !termo || `${c.empresa} ${c.cargo}`.toLowerCase().includes(termo))
      // Ativas primeiro; dentro de cada grupo, as mais recentes primeiro.
      .sort(
        (a, b) =>
          Number(estaAtiva(b)) - Number(estaAtiva(a)) || b.dataEnvio.localeCompare(a.dataEnvio),
      )
  }, [todas, filtro, busca])

  return (
    <>
      {dados.modoDemo && (
        <p className="aviso-demo" role="note">
          Você está vendo uma demonstração com empresas fictícias. As candidaturas reais ficam só no
          computador do dono do painel.
        </p>
      )}

      <main>
        <header className="topo">
          <h1>Candidaturas</h1>
          <p className="topo-data">{dataPorExtenso}</p>
          <p className="topo-resumo">
            {ativas} em andamento
            {paraHoje.length > 0 && `, ${paraHoje.length} com prazo para hoje ou atrasado`}.
          </p>
        </header>

        <Rota contagem={contarPorEtapa(todas)} filtro={filtro} aoFiltrar={setFiltro} />
        <Pendentes lista={paraHoje} hoje={hoje} />
        <Lista
          lista={visiveis}
          hoje={hoje}
          busca={busca}
          aoBuscar={setBusca}
          filtroAtivo={filtro}
          aoLimparFiltro={() => setFiltro(null)}
        />
      </main>

      <footer>
        Feito por Luis Leal com React e TypeScript.{' '}
        <a href="https://github.com/Lealsx/painel-vagas">Ver o código no GitHub</a>
      </footer>
    </>
  )
}
