# Painel de Vagas

Painel web para acompanhar candidaturas de emprego: em que etapa cada processo está,
o que precisa ser cobrado hoje e o histórico de tudo que foi enviado.

Complementa o [vagas-br](https://github.com/Lealsx/vagas-br-plugin), um plugin para Claude Code
que busca vagas, adapta o currículo e registra as candidaturas.

> O site público roda em **modo demonstração**, com empresas e dados fictícios.

## Funcionalidades

- **A rota**: as etapas do processo (Enviada, Triagem, RH, Técnica, Final, Proposta, Aceita)
  como paradas numa linha, com quantas candidaturas estão em cada uma. Clicar numa parada
  filtra a lista. Processos encerrados aparecem à parte, em "Saíram da rota".
- **Para hoje**: candidaturas com o próximo passo vencendo hoje ou atrasado.
- **Lista com busca**: cada linha abre para mostrar notas, contato, currículo enviado e o
  link da vaga.
- **Atualização automática**: no computador do dono, o painel lê o `candidaturas.md` do
  vagas-br e recarrega sozinho quando o arquivo muda.
- Tema claro/escuro automático e layout que funciona no celular.

O visual parte do porto de Santos: a candidatura percorre uma rota, com as cores da água do
canal e o amarelo dos guindastes marcando o que pede atenção. Fontes: Bricolage Grotesque
(títulos) e Atkinson Hyperlegible (texto), hospedadas no próprio site.

## Tecnologias

- **React 19 + TypeScript**, com **Vite**
- **Vitest** para testes automatizados
- **oxlint** para análise estática
- **GitHub Actions** (CI: testes, lint e build a cada push)
- Deploy na **Vercel**

## Estrutura

```
src/
├── tipos.ts                  # formato de uma candidatura e etapas (iguais às do vagas-br)
├── dados/
│   ├── demo.ts               # dados fictícios do modo demonstração
│   └── fonte.ts              # decide de onde vêm os dados (demo ou candidaturas.md)
├── logica/
│   ├── candidaturas.ts       # regras: o que está pendente, contagem por etapa, datas
│   ├── importar.ts           # lê a tabela do candidaturas.md
│   ├── texto.ts              # utilitários de texto
│   └── *.test.ts             # testes das regras e do leitor
├── componentes/
│   ├── Rota.tsx              # a linha de etapas
│   ├── Pendentes.tsx         # "para hoje"
│   └── Lista.tsx             # lista com busca e detalhes
└── App.tsx                   # junta tudo e guarda o estado da tela
vite.config.ts                # plugin que entrega o candidaturas.md só no npm run dev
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

Com o [vagas-br](https://github.com/Lealsx/vagas-br-plugin) instalado, as candidaturas ficam em
`~/vagas/candidaturas.md`. Basta rodar `npm run dev`: o painel lê esse arquivo e recarrega
sozinho sempre que ele muda. Para usar outro arquivo:

```bash
VAGAS_CANDIDATURAS=/caminho/para/candidaturas.md npm run dev
```

Se o arquivo não existir, o painel mostra a demonstração.

## Segurança

O projeto foi pensado para que **não exista nada sensível para vazar**:

- **Dados reais nunca saem do computador.** O site público usa apenas dados fictícios.
  O `candidaturas.md` fica fora do repositório (em `~/vagas/`) e é lido por um plugin do
  Vite que só abre o arquivo no `npm run dev`. No build de produção, o plugin devolve
  `null` sem tocar no arquivo, e `fonte.ts` ainda confere `import.meta.env.DEV` como
  segunda trava. Verificado gerando o build e procurando nomes de empresas reais em `dist/`.
- **Links do arquivo são filtrados**: só entram links `http(s)`. Um link `javascript:` no
  arquivo poderia executar código ao ser clicado. Links abrem com `rel="noopener noreferrer"`.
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
- [ ] Gráfico de candidaturas por semana
- [ ] Testes de componentes com Testing Library

## Licença

MIT
