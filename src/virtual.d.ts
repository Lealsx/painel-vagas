// Diz ao TypeScript o formato do módulo criado pelo plugin em vite.config.ts.
declare module 'virtual:candidaturas-locais' {
  const candidaturas: import('./tipos').Candidatura[] | null
  export default candidaturas
}
