// Usar um Map que pode armazenar qualquer tipo de valor para evitar problemas de serialização
export const cache = new Map<string, any>();

/**
 * Recupera um valor em cache, se existir. Caso contrário, executa a função
 * de fallback, armazena o resultado e o devolve.
 *
 * Obs.: O cache é mantido apenas em memória durante a sessão do navegador.
 */
export async function withCache<T>(key: string, fn: () => Promise<T>): Promise<T> {
  if (cache.has(key)) {
    console.log(`[Cache] HIT: ${key.substring(0, 50)}...`);
    return cache.get(key) as T;
  }

  console.log(`[Cache] MISS: ${key.substring(0, 50)}...`);
  const result = await fn();

  // Armazena o resultado diretamente, sem serialização desnecessária
  cache.set(key, result);

  return result;
}
