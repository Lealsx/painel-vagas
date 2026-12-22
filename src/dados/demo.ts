// DADOS FICTÍCIOS para o modo demonstração (o que aparece no site público).
// Empresas e cargos são inventados. Nunca coloque dados reais neste arquivo:
// ele vai para o GitHub e para o site.
// As datas são calculadas a partir de hoje, para a demonstração nunca ficar "velha".

import { hojeISO } from '../logica/candidaturas'
import type { Candidatura } from '../tipos'

// diasAtras(3) = data de 3 dias atrás; diasAtras(-2) = daqui a 2 dias.
function diasAtras(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return hojeISO(d)
}

export const candidaturasDemo: Candidatura[] = [
  {
    id: 1,
    empresa: 'Nuvem Azul Software',
    cargo: 'Desenvolvedor Fullstack Júnior',
    local: 'Santos/SP',
    modalidade: 'Presencial',
    fonte: 'LinkedIn',
    dataEnvio: diasAtras(9),
    etapa: 'Enviada',
    proximoPasso: 'Cobrar retorno',
    dataProximoPasso: diasAtras(2),
    nota: 85,
  },
  {
    id: 2,
    empresa: 'Café & Código Ltda.',
    cargo: 'Estágio em Desenvolvimento Web',
    local: 'São Paulo/SP',
    modalidade: 'Híbrido',
    fonte: 'Gupy',
    dataEnvio: diasAtras(7),
    etapa: 'Entrevista',
    proximoPasso: 'Entrevista com o tech lead',
    dataProximoPasso: diasAtras(-1),
    nota: 78,
  },
  {
    id: 3,
    empresa: 'Porto Digital Labs',
    cargo: 'Desenvolvedor Back-end Júnior (Java)',
    local: 'Brasil',
    modalidade: 'Remoto',
    fonte: 'LinkedIn',
    dataEnvio: diasAtras(5),
    etapa: 'Teste técnico',
    proximoPasso: 'Entregar desafio técnico',
    dataProximoPasso: diasAtras(0),
    nota: 72,
  },
  {
    id: 4,
    empresa: 'Maré Alta Sistemas',
    cargo: 'Trainee de Tecnologia',
    local: 'Guarujá/SP',
    modalidade: 'Presencial',
    fonte: 'Catho',
    dataEnvio: diasAtras(30),
    etapa: 'Reprovado',
    nota: 60,
  },
  {
    id: 5,
    empresa: 'Exemplo Tech S.A.',
    cargo: 'Desenvolvedor PHP Júnior',
    local: 'Brasil',
    modalidade: 'Remoto',
    fonte: 'Indeed',
    dataEnvio: diasAtras(21),
    etapa: 'Vaga encerrada',
    nota: 70,
  },
  {
    id: 6,
    empresa: 'Onda Verde Apps',
    cargo: 'Desenvolvedor Node.js Júnior',
    local: 'Brasil',
    modalidade: 'Remoto',
    fonte: 'Gupy',
    dataEnvio: diasAtras(3),
    etapa: 'Em análise',
    proximoPasso: 'Cobrar retorno',
    dataProximoPasso: diasAtras(-4),
    nota: 80,
  },
]
