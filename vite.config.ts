import react from '@vitejs/plugin-react'
import { existsSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import { importarCandidaturas } from './src/logica/importar.ts'

// Arquivo mantido pelo plugin vagas-br. Dá para trocar com a variável VAGAS_CANDIDATURAS.
const ARQUIVO = process.env.VAGAS_CANDIDATURAS ?? join(homedir(), 'vagas', 'candidaturas.md')
const MODULO = 'virtual:candidaturas-locais'
const MODULO_RESOLVIDO = '\0' + MODULO

// Plugin do Vite que entrega os dados reais para o painel.
// - npm run dev: lê o candidaturas.md, vigia o arquivo e recarrega a página quando ele muda.
// - npm run build (site público): devolve null sem abrir o arquivo. Os dados reais
//   nunca entram no site publicado.
function candidaturasLocais(): Plugin {
  let ehDev = false
  return {
    name: 'candidaturas-locais',
    configResolved(config) {
      ehDev = config.command === 'serve'
    },
    resolveId(id) {
      if (id === MODULO) return MODULO_RESOLVIDO
    },
    load(id) {
      if (id !== MODULO_RESOLVIDO) return
      if (!ehDev || !existsSync(ARQUIVO)) return 'export default null'
      const lista = importarCandidaturas(readFileSync(ARQUIVO, 'utf8'))
      return `export default ${JSON.stringify(lista)}`
    },
    configureServer(server) {
      if (!existsSync(ARQUIVO)) return
      server.watcher.add(ARQUIVO)
      server.watcher.on('change', (caminho) => {
        if (caminho !== ARQUIVO) return
        const modulo = server.moduleGraph.getModuleById(MODULO_RESOLVIDO)
        if (modulo) server.moduleGraph.invalidateModule(modulo)
        server.ws.send({ type: 'full-reload' })
        server.config.logger.info('candidaturas.md mudou: painel atualizado.', { timestamp: true })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), candidaturasLocais()],
})
