# Painel de Vagas

Painel web para acompanhar candidaturas de emprego: em que etapa cada processo está,
o que precisa ser cobrado hoje e o histórico de tudo que foi enviado.

Complementa o [vagas-br](https://github.com/Lealsx/vagas-br-plugin), um plugin para Claude Code
que busca vagas, adapta o currículo e registra as candidaturas.

> O site público roda em **modo demonstração**, com empresas e dados fictícios.

## Funcionalidades

- **Resumo por etapa**: cartões com a quantidade em cada etapa (Enviada, Entrevista, Proposta...).
  Clicar num cartão filtra a tabela.
- **O que fazer agora**: candidaturas ativas com o próximo passo vencido, da mais atrasada
  para a mais recente, com os dias de atraso.
- **Tabela com busca** por empresa ou cargo.
- Tema claro/escuro automático e layout que funciona no celular.

## Tecnologias

- **React 19 + TypeScript**, com **Vite**
- **Vitest** para testes automatizados
- **oxlint** para análise estática
- **GitHub Actions** (CI: testes, lint e build a cada push)
- Deploy na **Vercel**

## Estrutura

```
src/
├── tipos.ts                  # formato de uma candidatura e lista de etapas
├── dados/
│   ├── demo.ts               # dados fictícios do modo demonstração
│   └── fonte.ts              # decide de onde vêm os dados (demo ou arquivo local)
├── logica/
│   ├── candidaturas.ts       # regras: o que está pendente, contagem por etapa, datas
│   ├── texto.ts              # utilitários de texto
│   └── candidaturas.test.ts  # testes das regras
├── componentes/
│   ├── Resumo.tsx            # cartões por etapa
│   ├── Pendentes.tsx         # "o que fazer agora"
│   └── Tabela.tsx            # tabela com busca
└── App.tsx                   # junta tudo e guarda o estado da tela
```

As regras ficam em `logica/`, separadas da interface. Assim elas podem ser testadas
sem abrir o navegador.

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm test         # roda os testes
npm run build    # gera o site final em dist/
```

### Usando com dados reais (só no seu computador)

Crie o arquivo `src/dados/minhas-candidaturas.local.json` com uma lista no formato de
`src/tipos.ts` e rode `npm run dev`. O painel passa a mostrar esses dados.

## Segurança

O projeto foi pensado para que **não exista nada sensível para vazar**:

- **Dados reais nunca saem do computador.** O site público usa apenas dados fictícios.
  O arquivo de dados reais (`*.local.json`) está no `.gitignore`, então não vai para o
  GitHub nem para a Vercel. Além disso, o código que lê esse arquivo só existe em modo de
  desenvolvimento (`import.meta.env.DEV`) e é removido do build de produção. Isso foi
  verificado gerando um build com um arquivo local de teste e conferindo que o conteúdo
  dele não aparece em `dist/`.
- **Sem segredos no repositório.** `.env` e variações estão no `.gitignore`.
- **Cabeçalhos de segurança** (`vercel.json`): Content-Security-Policy restrita (só
  scripts e estilos do próprio site, sem scripts inline), proteção contra clickjacking
  (`X-Frame-Options: DENY`, `frame-ancestors 'none'`), `nosniff`, `Referrer-Policy`
  e `Permissions-Policy` bloqueando câmera, microfone e localização.
- **Proteção contra XSS**: todo texto é exibido pelo React, que escapa o conteúdo
  automaticamente. O projeto não usa `dangerouslySetInnerHTML`.
- **Dependências monitoradas**: Dependabot semanal e `npm audit` sem vulnerabilidades.
- **CI com permissão mínima**: o workflow do GitHub Actions só tem permissão de leitura.

## Próximos passos

- [ ] Quadro Kanban (arrastar candidaturas entre etapas)
- [ ] Importar o `candidaturas.md` do vagas-br
- [ ] Gráfico de candidaturas por semana
- [ ] Testes de componentes com Testing Library

## Licença

MIT
