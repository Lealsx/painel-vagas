// Funções de texto usadas pela tela.

// "Teste técnico" -> "teste-tecnico" (para usar no nome da classe CSS).
export function slug(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-')
}
