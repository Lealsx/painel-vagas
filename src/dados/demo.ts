// DADOS FICTÍCIOS para o modo demonstração (o que aparece no site público).
// Empresas, pessoas e cargos são inventados. Nunca coloque dados reais neste arquivo:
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
    modalidade: 'Presencial',
    fonte: 'LinkedIn',
    dataEnvio: diasAtras(9),
    etapa: 'Enviada',
    proximoPasso: 'Cobrar retorno',
    dataProximoPasso: diasAtras(2),
    cvUsado: 'curriculo-nuvem-azul.pdf',
    notas: 'Escritório no centro de Santos. Pedem React, que ainda estou estudando.',
    nota: 85,
  },
  {
    id: 2,
    empresa: 'Café & Código',
    cargo: 'Estágio em Desenvolvimento Web',
    modalidade: 'Híbrido',
    fonte: 'Gupy',
    dataEnvio: diasAtras(12),
    etapa: 'Entrevista técnica',
    proximoPasso: 'Entrevista com o tech lead',
    dataProximoPasso: diasAtras(-1),
    contato: 'Marina Costa (recrutadora fictícia)',
    notas: 'Passei na entrevista de RH. Revisar SQL e APIs REST antes da técnica.',
    nota: 78,
  },
  {
    id: 3,
    empresa: 'Porto Digital Labs',
    cargo: 'Desenvolvedor Back-end Júnior (Java)',
    modalidade: 'Remoto',
    fonte: 'LinkedIn',
    dataEnvio: diasAtras(6),
    etapa: 'Triagem/teste',
    proximoPasso: 'Entregar desafio técnico',
    dataProximoPasso: diasAtras(0),
    notas: 'Desafio: API de pedidos com Spring Boot e testes.',
    nota: 72,
  },
  {
    id: 4,
    empresa: 'Onda Verde Apps',
    cargo: 'Desenvolvedor Node.js Júnior',
    modalidade: 'Remoto',
    fonte: 'Gupy',
    dataEnvio: diasAtras(3),
    etapa: 'Enviada',
    proximoPasso: 'Cobrar retorno',
    dataProximoPasso: diasAtras(-4),
    nota: 80,
  },
  {
    id: 5,
    empresa: 'Farol Pagamentos',
    cargo: 'Trainee de Tecnologia',
    modalidade: 'Híbrido',
    fonte: 'Site da empresa',
    dataEnvio: diasAtras(20),
    etapa: 'Entrevista RH',
    proximoPasso: 'Aguardar resultado da dinâmica',
    dataProximoPasso: diasAtras(-3),
    nota: 74,
  },
  {
    id: 6,
    empresa: 'Maré Alta Sistemas',
    cargo: 'Desenvolvedor PHP Júnior',
    modalidade: 'Presencial',
    fonte: 'Catho',
    dataEnvio: diasAtras(30),
    etapa: 'Reprovado',
    notas: 'Feedback: buscavam alguém com Laravel.',
    nota: 60,
  },
  {
    id: 7,
    empresa: 'Exemplo Tech',
    cargo: 'Estágio em Back-end',
    modalidade: 'Remoto',
    fonte: 'Indeed',
    dataEnvio: diasAtras(25),
    etapa: 'Vaga encerrada',
    nota: 70,
  },
  {
    id: 8,
    empresa: 'Cais Logística',
    cargo: 'Desenvolvedor Web Júnior',
    modalidade: 'Presencial',
    fonte: 'LinkedIn',
    dataEnvio: diasAtras(40),
    etapa: 'Sem resposta',
    nota: 66,
  },
]
