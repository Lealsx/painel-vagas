// Componente principal: carrega os dados e junta as partes da tela.

import { useEffect, useMemo, useState } from 'react'
import { Pendentes } from './componentes/Pendentes'
import { Resumo } from './componentes/Resumo'
import { Tabela } from './componentes/Tabela'
import { carregarDados, type Fonte } from './dados/fonte'
import { contarPorEtapa, hojeISO, pendentes } from './logica/candidaturas'
import type { Etapa } from './tipos'

export default function App() {
  // useState guarda valores que, quando mudam, fazem a tela se atualizar.
  const [dados, setDados] = useState<Fonte | null>(null)
  const [filtro, setFiltro] = useState<Etapa | null>(null)
  const [busca, setBusca] = useState('')

  // useEffect roda depois que a tela aparece: aqui, carrega os dados uma vez.
  useEffect(() => {
    carregarDados().then(setDados)
  }, [])

  const hoje = hojeISO()
  const todas = useMemo(() => dados?.candidaturas ?? [], [dados])

  // useMemo evita refazer o filtro a cada renderização se nada mudou.
  const visiveis = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return todas
      .filter((c) => !filtro || c.etapa === filtro)
      .filter((c) => !termo || `${c.empresa} ${c.cargo}`.toLowerCase().includes(termo))
      .sort((a, b) => b.dataEnvio.localeCompare(a.dataEnvio))
  }, [todas, filtro, busca])

  if (!dados) return <p className="carregando">Carregando…</p>

  return (
    <main>
      <header>
        <h1>Painel de Vagas</h1>
        <p>Acompanhamento de candidaturas: etapas, prazos e o que cobrar.</p>
      </header>

      {dados.modoDemo && (
        <p className="aviso-demo" role="note">
          <strong>Modo demonstração:</strong> empresas e dados fictícios. Os dados reais ficam só
          no computador do dono do painel.
        </p>
      )}

      <Resumo contagem={contarPorEtapa(todas)} filtro={filtro} aoFiltrar={setFiltro} />
      <Pendentes lista={pendentes(todas, hoje)} hoje={hoje} />
      <Tabela lista={visiveis} busca={busca} aoBuscar={setBusca} />

      <footer>
        Feito por Luis Leal com React + TypeScript ·{' '}
        <a href="https://github.com/Lealsx/painel-vagas">código no GitHub</a>
      </footer>
    </main>
  )
}
