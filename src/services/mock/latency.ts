// Simula o tempo de resposta de uma API para as telas exibirem estados de carregamento.
export function simulateLatency(ms = 600) {
  const jitter = Math.random() * 300;
  return new Promise<void>((resolve) => setTimeout(resolve, ms + jitter));
}

/** Hash simples e determinístico: o mesmo texto sempre gera o mesmo número. */
export function hashString(text: string) {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  }
  return hash;
}
